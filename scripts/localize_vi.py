#!/usr/bin/env python3
"""Apply selected Vietnamese display translations to a local source snapshot."""
import argparse
import json
import re
from pathlib import Path

TRANSLATIONS = json.loads(r'''{
  "apps/web/index.html": {
    "lang=\"zh-CN\"": "lang=\"vi\""
  },
  "apps/web/src/App.tsx": {
    "系统总览": "Tổng quan",
    "开通订阅": "Đăng ký gói",
    "开通记录": "Lịch sử đăng ký",
    "令牌获取（ST）": "Phiên đăng nhập (ST)",
    "令牌获取": "Phiên đăng nhập",
    "代理设置": "Cài đặt proxy",
    "Q交流群": "Nhóm QQ ",
    "群号已复制": "Đã sao chép mã nhóm",
    "点击复制群号": "Sao chép mã nhóm",
    "授权有效": "Đã xác thực",
    "浅色模式": "Giao diện sáng",
    "深色模式": "Giao diện tối",
    "切换主题": "Đổi giao diện",
    "退出登录": "Đăng xuất",
    "退出": "Thoát",
    "订阅开通工具": "Công cụ quản lý đăng ký",
    "本地运行": "Chạy cục bộ",
    "导出 CSV": "Xuất CSV"
  },
  "apps/web/src/components/Overview.tsx": {
    "近 14 日开通": "Đăng ký trong 14 ngày qua",
    "峰值": "Cao nhất",
    "近14日开通折线": "Biểu đồ đăng ký trong 14 ngày qua",
    "数据统计": "Thống kê",
    "今日已开通": "Đã đăng ký hôm nay",
    "合计开通": "Tổng lượt đăng ký",
    "开通成功": "Thành công",
    "开通失败": "Thất bại",
    "ST 可用": "ST hợp lệ",
    "ST 失效": "ST hết hiệu lực",
    "最近开通": "Đăng ký gần đây",
    "还没有开通记录。": "Chưa có lịch sử đăng ký.",
    "处理中": "Đang xử lý"
  },
  "apps/web/src/components/HistoryTable.tsx": {
    "还没有开通记录。": "Chưa có lịch sử đăng ký.",
    "邮箱": "Email",
    "状态": "Trạng thái",
    "套餐": "Gói",
    "地区": "Khu vực",
    "金额": "Số tiền",
    "时间": "Thời gian",
    "开通成功": "Thành công",
    "开通失败": "Thất bại"
  },
  "apps/web/src/components/OrderSummary.tsx": {
    "已创建": "Đã tạo",
    "正在生成结账": "Đang tạo trang thanh toán",
    "等待支付": "Chờ thanh toán",
    "支付中": "Đang thanh toán",
    "需要支付验证": "Cần xác minh thanh toán",
    "状态待确认": "Chờ xác nhận trạng thái",
    "正在确认订阅": "Đang xác nhận đăng ký",
    "订阅已生效": "Gói đăng ký đã có hiệu lực",
    "已开通": "Đã kích hoạt",
    "已拒绝": "Bị từ chối",
    "失败": "Thất bại",
    "订单摘要": "Tóm tắt đơn hàng",
    "套餐": "Gói",
    "创建结账地区": "Khu vực thanh toán",
    "地区": "Khu vực",
    "按账号识别": "Theo tài khoản",
    "未选择": "Chưa chọn",
    "席位": "Số chỗ",
    " 人": " người",
    "应付金额": "Số tiền phải trả",
    "创建结账后显示": "Hiển thị sau khi tạo trang thanh toán",
    "尚未取得 Stripe 报价": "Chưa nhận được báo giá từ Stripe",
    "未从结账拿到金额": "Chưa nhận được số tiền",
    "Stripe 当前报价；确认前会按账单地址重算税费。": "Báo giá hiện tại của Stripe; thuế sẽ được tính lại theo địa chỉ thanh toán trước khi xác nhận.",
    "订单 ": "Đơn hàng "
  },
  "apps/web/src/components/OutcomeCard.tsx": {
    "查看原始返回": "Xem phản hồi gốc"
  },
  "apps/web/src/components/CopyLinkButton.tsx": {
    "已复制": "Đã sao chép",
    "复制失败，重试": "Sao chép thất bại, thử lại",
    "复制链接": "Sao chép liên kết"
  },
  "apps/web/src/components/CheckoutLinkCard.tsx": {
    "结账长链": "Liên kết thanh toán",
    "在新标签页打开": "Mở trong tab mới",
    "打开长链": "Mở liên kết",
    "已复制": "Đã sao chép",
    "复制到剪贴板": "Sao chép vào bộ nhớ tạm",
    "复制长链": "Sao chép liên kết",
    "已复制整条链接": "Đã sao chép toàn bộ liên kết",
    "复制整条链接": "Sao chép toàn bộ liên kết",
    "官方结账页付款后回本页查订阅": "Sau khi thanh toán trên trang chính thức, quay lại để kiểm tra đăng ký"
  },
  "apps/web/src/components/PlanPicker.tsx": {
    "套餐": "Gói",
    "Pro 三档是官方 Standard / More / Max。标的是美国价，其它地区以结账金额为准。": "Ba cấp Pro là Standard / More / Max. Giá hiển thị là giá tại Hoa Kỳ; các khu vực khác xem giá trên trang thanh toán.",
    "创建结账地区": "Khu vực thanh toán",
    "地区": "Khu vực",
    "埃及": "Ai Cập",
    "请选择": "Vui lòng chọn",
    "席位（最少 2 人）": "Số chỗ (tối thiểu 2 người)",
    " 人": " người",
    "优惠码": "Mã ưu đãi"
  },
  "apps/web/src/components/BillingForm.tsx": {
    "支付账单国家": "Quốc gia trên hóa đơn",
    "国家": "Quốc gia",
    "需和所选地区一致": "Phải khớp khu vực đã chọn",
    "持卡人姓名": "Tên chủ thẻ",
    "街道地址": "Địa chỉ",
    "城市": "Thành phố",
    "州 / 省": "Bang / Tỉnh",
    "label=\"州\"": "label=\"Bang\"",
    "邮编": "Mã bưu chính"
  },
  "apps/web/src/components/ResultPanel.tsx": {
    "开通成功": "Đăng ký thành công",
    "开通失败": "Đăng ký thất bại",
    "应付金额": "Số tiền phải trả",
    "订阅": "Đăng ký",
    "已生效": "Đã có hiệu lực",
    "到期时间": "Ngày hết hạn",
    "失败原因": "Nguyên nhân thất bại",
    "订单号": "Mã đơn hàng",
    "需要完成 hCaptcha 人机验证": "Cần hoàn thành xác minh hCaptcha",
    "支付验证与状态确认": "Xác minh thanh toán và trạng thái",
    "打开支付验证页面": "Mở trang xác minh thanh toán",
    "打开官方结账页完成验证": "Mở trang thanh toán chính thức để xác minh",
    "页面会自动查询支付结果，请勿重复提交付款。": "Trang sẽ tự động kiểm tra kết quả thanh toán. Không gửi thanh toán nhiều lần.",
    "发卡行拒绝（未说明原因）": "Ngân hàng phát hành từ chối (không rõ lý do)",
    "发卡行拒绝": "Ngân hàng phát hành từ chối",
    "余额不足": "Không đủ số dư",
    "卡已过期": "Thẻ đã hết hạn",
    "CVC 错误": "CVC không chính xác",
    "卡号错误": "Số thẻ không chính xác",
    "卡已挂失": "Thẻ đã được báo mất",
    "疑似欺诈，被风控拦截": "Giao dịch bị chặn do nghi ngờ gian lận",
    "不支持这张卡": "Không hỗ trợ thẻ này",
    "这张卡不允许此类交易": "Thẻ không cho phép loại giao dịch này",
    "短时间内尝试次数过多": "Quá nhiều lần thử trong thời gian ngắn",
    "处理出错": "Lỗi xử lý",
    "支付成功": "Thanh toán thành công",
    "正在等待订阅生效。": "Đang chờ gói đăng ký có hiệu lực.",
    "卡片被拒": "Thẻ bị từ chối",
    "人机验证未通过": "Xác minh không thành công",
    "被人机验证拦截": "Bị chặn bởi bước xác minh",
    "支付未完成": "Chưa hoàn tất thanh toán",
    "本次没有拿到明确结果。": "Chưa có kết quả rõ ràng.",
    "套餐": "Gói",
    "拒卡原因": "Lý do từ chối thẻ",
    "错误代码": "Mã lỗi",
    "说明": "Mô tả",
    "重新开始": "Bắt đầu lại"
  },
  "apps/web/src/components/OrderSteps.tsx": {
    "配置订单": "Cấu hình đơn hàng",
    "session、套餐、地区": "Phiên, gói, khu vực",
    "填卡支付": "Thanh toán",
    "金额、卡片与账单": "Số tiền, thẻ và hóa đơn",
    "开通结果": "Kết quả đăng ký",
    "成功或失败": "Thành công hoặc thất bại"
  },
  "deploy/server/login.html": {
    "lang=\"zh-CN\"": "lang=\"vi\"",
    "访问密码": "Mật khẩu truy cập",
    "输入访问密码，进入测试控制台。": "Nhập mật khẩu để mở bảng điều khiển.",
    "密码不正确，请重新输入。": "Mật khẩu không đúng. Vui lòng thử lại.",
    "进入控制台": "Mở bảng điều khiển"
  }
}''')

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    root = args.source.resolve()
    missing = [p for p in TRANSLATIONS if not (root / p).is_file()]
    if missing:
        parser.error("Missing source files: " + ", ".join(missing))
    total = 0
    for name, translations in TRANSLATIONS.items():
        path = root / name
        original = path.read_bytes().decode("utf-8")
        pattern = re.compile("|".join(re.escape(key) for key in sorted(translations, key=len, reverse=True)))
        updated, count = pattern.subn(lambda match: translations[match.group(0)], original)
        total += count
        if args.apply and count:
            path.write_bytes(updated.encode("utf-8"))
        print(f"{name}: {count} replacements")
    print(f"Total: {total} replacements. Partial display translation only.")

if __name__ == "__main__":
    main()
