#!/usr/bin/env python3
"""Apply selected English UI translations to a local TeamGo source snapshot."""
import argparse
import json
import re
from pathlib import Path

TRANSLATIONS = json.loads(r'''{
  "apps/web/index.html": {
    "lang=\"zh-CN\"": "lang=\"en\""
  },
  "apps/web/src/App.tsx": {
    "系统总览": "Overview",
    "开通订阅": "Subscriptions",
    "开通记录": "Subscription history",
    "令牌获取（ST）": "Session tokens (ST)",
    "令牌获取": "Session tokens",
    "代理设置": "Proxy settings",
    "Q交流群": "QQ community ",
    "群号已复制": "Group ID copied",
    "点击复制群号": "Copy group ID",
    "授权有效": "Authorized",
    "浅色模式": "Light mode",
    "深色模式": "Dark mode",
    "切换主题": "Toggle theme",
    "退出登录": "Sign out",
    "退出": "Sign out",
    "订阅开通工具": "Subscription toolkit",
    "本地运行": "Local instance",
    "导出 CSV": "Export CSV"
  },
  "apps/web/src/components/Overview.tsx": {
    "近 14 日开通": "Subscriptions in the last 14 days",
    "峰值": "Peak",
    "近14日开通折线": "Subscription trend over the last 14 days",
    "数据统计": "Statistics",
    "今日已开通": "Activated today",
    "合计开通": "Total activations",
    "开通成功": "Succeeded",
    "开通失败": "Failed",
    "ST 可用": "Valid sessions",
    "ST 失效": "Invalid sessions",
    "最近开通": "Recent subscriptions",
    "还没有开通记录。": "No subscription history yet.",
    "处理中": "Processing"
  },
  "apps/web/src/components/HistoryTable.tsx": {
    "还没有开通记录。": "No subscription history yet.",
    "邮箱": "Email",
    "状态": "Status",
    "套餐": "Plan",
    "地区": "Region",
    "金额": "Amount",
    "时间": "Time",
    "开通成功": "Succeeded",
    "开通失败": "Failed"
  },
  "apps/web/src/components/OutcomeCard.tsx": {
    "查看原始返回": "View raw response"
  },
  "apps/web/src/components/CopyLinkButton.tsx": {
    "已复制": "Copied",
    "复制失败，重试": "Copy failed. Retry",
    "复制链接": "Copy link"
  },
  "deploy/server/login.html": {
    "访问密码": "Access password",
    "输入访问密码，进入测试控制台。": "Enter the access password to open the console.",
    "密码不正确，请重新输入。": "Incorrect password. Please try again.",
    "进入控制台": "Open console",
    "lang=\"zh-CN\"": "lang=\"en\""
  }
}''')

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Path to the extracted source root")
    parser.add_argument("--apply", action="store_true", help="Write translations; default is a dry run")
    args = parser.parse_args()
    root = args.source.resolve()
    missing = [name for name in TRANSLATIONS if not (root / name).is_file()]
    if missing:
        parser.error("Missing expected source files: " + ", ".join(missing))
    changed = 0
    for name, translations in TRANSLATIONS.items():
        path = root / name
        raw = path.read_bytes()
        text = raw.decode("utf-8")
        pattern = re.compile("|".join(re.escape(key) for key in sorted(translations, key=len, reverse=True)))
        updated, count = pattern.subn(lambda match: translations[match.group(0)], text)
        if count:
            changed += 1
            if args.apply:
                path.write_bytes(updated.encode("utf-8"))
        print(f"{name}: {count} replacements")
    print(f"{'Updated' if args.apply else 'Would update'} {changed} files.")
    print("Partial UI localization only. Backend and transaction behavior are unchanged.")

if __name__ == "__main__":
    main()
