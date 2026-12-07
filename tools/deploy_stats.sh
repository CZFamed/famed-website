#!/usr/bin/env bash
# 菲美得官网 —— 用 nginx 访问日志生成 GoAccess 报表（自建统计，无第三方）
# 用法：sudo bash deploy_stats.sh <统计页用户名> <统计页密码>
# 幂等：重复执行只会刷新配置与首份报表。
set -euo pipefail

STATS_USER="${1:-famed}"
STATS_PASS="${2:-}"
if [ -z "$STATS_PASS" ]; then
  STATS_PASS="$(head -c 18 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' | head -c 14)"
fi

OUT_DIR=/var/www/stats
DB_DIR=/var/lib/goaccess/famed
RUNNER=/usr/local/bin/famed-stats.sh
HTPASSWD=/etc/nginx/.htpasswd_stats
TITLE="菲美得官网 · 访问统计"

say() { printf '\033[1;34m[stats]\033[0m %s\n' "$*"; }
die() { printf '\033[1;31m[stats] %s\033[0m\n' "$*" >&2; exit 1; }

[ "$(id -u)" = "0" ] || die "请用 root 或 sudo 执行"

# ---------- 1. 找 nginx 站点根目录与日志 ----------
say "探测 nginx 配置"
nginx -T >/tmp/nginx-dump.txt 2>/dev/null || die "nginx -T 失败，nginx 是否安装？"

SITE_ROOT="$(awk '
  /server[[:space:]]*\{/ {inserver=1}
  inserver && /server_name/ && /czfamed\.com/ {found=1}
  found && /^[[:space:]]*root[[:space:]]/ {gsub(/;/,""); print $2; exit}
' /tmp/nginx-dump.txt)"

ACCESS_LOG="$(awk '
  /server[[:space:]]*\{/ {inserver=1}
  inserver && /server_name/ && /czfamed\.com/ {found=1}
  found && /access_log/ {gsub(/;/,""); print $2; exit}
' /tmp/nginx-dump.txt)"

if [ -z "${SITE_ROOT:-}" ]; then
  SITE_ROOT="$(awk '/^[[:space:]]*root[[:space:]]/ {gsub(/;/,""); print $2; exit}' /tmp/nginx-dump.txt)"
fi
if [ -z "${ACCESS_LOG:-}" ] || [ "$ACCESS_LOG" = "off" ]; then
  ACCESS_LOG=/var/log/nginx/access.log
fi
[ -n "${SITE_ROOT:-}" ] || die "没找到站点根目录，请手工确认后修改脚本"
say "站点根目录 = $SITE_ROOT"
say "访问日志   = $ACCESS_LOG"
[ -f "$ACCESS_LOG" ] || die "找不到访问日志 $ACCESS_LOG"

# ---------- 2. 装依赖 ----------
need=()
command -v goaccess >/dev/null 2>&1 || need+=(goaccess)
command -v htpasswd >/dev/null 2>&1 || need+=(apache2-utils)
if [ ${#need[@]} -gt 0 ]; then
  say "安装：${need[*]}"
  if command -v apt-get >/dev/null 2>&1; then
    export DEBIAN_FRONTEND=noninteractive
    apt-get update -qq
    apt-get install -y -qq "${need[@]}"
  elif command -v dnf >/dev/null 2>&1; then
    dnf install -y "${need[@]/apache2-utils/httpd-tools}"
  elif command -v yum >/dev/null 2>&1; then
    yum install -y "${need[@]/apache2-utils/httpd-tools}"
  else
    die "未知包管理器，请手动安装 ${need[*]}"
  fi
fi
say "goaccess $(goaccess --version | head -1 | awk '{print $2}')"

# ---------- 3. 目录与首份报表 ----------
mkdir -p "$OUT_DIR" "$DB_DIR"

cat > "$RUNNER" <<EOF
#!/usr/bin/env bash
# 由 deploy_stats.sh 生成：每次运行把 $ACCESS_LOG 增量归并进 $DB_DIR 并刷新 HTML
set -euo pipefail
exec goaccess "$ACCESS_LOG" \\
  --log-format=COMBINED \\
  --persist --restore --keep-db-files \\
  --db-path="$DB_DIR" \\
  --ignore-crawlers=false \\
  --anonymize-ip=false \\
  --html-report-title="$TITLE" \\
  --html-prefs='{"theme":"bright","showQueries":false}' \\
  --output="$OUT_DIR/index.html"
EOF
chmod +x "$RUNNER"
say "首次生成报表（日志大时可能要几十秒）"
"$RUNNER" || die "首份报表生成失败"

# ---------- 4. 定时任务 ----------
say "安装 cron（每 5 分钟）"
cat > /etc/cron.d/famed-stats <<EOF
SHELL=/bin/bash
PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
*/5 * * * * root $RUNNER >> /var/log/famed-stats.log 2>&1
EOF
chmod 644 /etc/cron.d/famed-stats

# ---------- 5. 密码保护 + nginx 挂载 ----------
say "生成访问口令"
htpasswd -cb "$HTPASSWD" "$STATS_USER" "$STATS_PASS" >/dev/null
chmod 640 "$HTPASSWD"
chown root:www-data "$HTPASSWD" 2>/dev/null || true

CONF=/etc/nginx/conf.d/famed-stats.conf
[ -d /etc/nginx/conf.d ] || CONF=/etc/nginx/sites-enabled/famed-stats.conf
cat > "$CONF" <<EOF
# 菲美得官网访问统计（GoAccess 静态报表，口令保护）
location = /stats {
    return 301 /stats/;
}
location /stats/ {
    auth_basic "FAMED Stats";
    auth_basic_user_file $HTPASSWD;
    alias $OUT_DIR/;
    index index.html;
    expires 5m;
}
EOF
say "校验并重载 nginx"
nginx -t || die "nginx 配置校验失败，已写入 $CONF，请检查"
systemctl reload nginx 2>/dev/null || nginx -s reload

echo
echo "================ 完成 ================"
echo "报表地址 : https://www.czfamed.com/stats/"
echo "用户名   : $STATS_USER"
echo "密码     : $STATS_PASS"
echo "定时任务 : /etc/cron.d/famed-stats（每 5 分钟）"
echo "数据库   : $DB_DIR（增量归并，不要删除）"
echo "日志     : /var/log/famed-stats.log"
echo "======================================"
