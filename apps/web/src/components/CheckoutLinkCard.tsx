import { Button, Group, Paper, Stack, Text } from "@mantine/core";
import { CopyLinkButton } from "./CopyLinkButton";
const OFFICIAL_URL="https://chatgpt.com/";
export function CheckoutLinkCard(){
 return <Paper withBorder p="md"><Stack gap="xs"><Text fw={500}>Quản lý gói trên trang chính thức</Text><Text size="sm" c="dimmed">Đăng nhập, kiểm tra điều kiện ưu đãi và hoàn tất thanh toán trực tiếp trên ChatGPT.</Text><Group><Button component="a" href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">Mở ChatGPT</Button><CopyLinkButton url={OFFICIAL_URL}/></Group></Stack></Paper>;
}
