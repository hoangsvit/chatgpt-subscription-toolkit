import { Button } from "@mantine/core";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useState } from "react";

async function writeClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Phương án dự phòng cho trình duyệt không hỗ trợ Clipboard API.
  }
  const area = document.createElement("textarea");
  try {
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    area.remove();
  }
}

export function CopyLinkButton({ url }: { url: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  return <Button type="button" size="xs" variant={state === "copied" ? "light" : "default"}
    color={state === "copied" ? "green" : state === "failed" ? "red" : undefined}
    leftSection={state === "copied" ? <IconCheck size={14} /> : <IconCopy size={14} />}
    onClick={async () => setState((await writeClipboard(url)) ? "copied" : "failed")}>
    {state === "copied" ? "Đã sao chép" : state === "failed" ? "Sao chép thất bại, thử lại" : "Sao chép liên kết"}
  </Button>;
}
