import { createTheme } from "@mantine/core";
// Màu xanh ở giao diện sáng; màu vàng ở giao diện tối.
const brand = ["#e7f1ff","#cfe0ff","#9ec1ff","#6ba0ff","#4385f6","#2f74ec","#1f6ae6","#1659c9","#0c4ba8","#003a86"] as const;
const rose = ["#FBF7F5","#F6EBE6","#EFD9D1","#E5C4BA","#D7A89C","#C48980","#B76E79","#A35D68","#8C4E58","#5C3A3A"] as const;
const gold = ["#fff7e0","#ffecc2","#ffdd94","#f3c860","#e3b23c","#d4a017","#b9870f","#966c0b","#7a5808","#5f4505"] as const;
export const theme = createTheme({
  primaryColor:"brand", primaryShade:{light:6,dark:4}, defaultRadius:4,
  colors:{brand,rose,gold}, autoContrast:true,
  fontFamily:'ui-sans-serif, system-ui, -apple-system, sans-serif',
  headings:{fontWeight:"500"}, cursorType:"pointer",
});
