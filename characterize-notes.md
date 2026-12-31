# Bài 4: Ghi chú test bao quanh src/pricing.js

- Họ tên: Nguyễn Minh Hoàng
- Lớp: CNTT3

Mức AI: AI-0 (tự hỏi mã bằng `node -e`, tự viết test, không hỏi agent).

## Điều README nói và điều mã làm

Mỗi dòng một điều của bảng giá trong `README.md` em đã thử. Cột "Lệnh" ghi lệnh `node -e` đã chạy (trong dấu backtick). Cột cuối ghi `Khớp` hoặc `Chỗ lạ`.

| Điều trong README | Lệnh | Mã trả về | Khớp hay Chỗ lạ |
|---|---|---|---|
| Giặt sấy 15.000đ/kg và tổng làm tròn đến nghìn đồng (52.500đ → 53.000đ) | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:3.5}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `53000 Giặt sấy 3,5 kg x 15.000đ = 53.000đ` | Khớp |
| Giặt sấy tối thiểu 3 kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:2}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `45000 Giặt sấy 3 kg x 15.000đ = 45.000đ` | Khớp |
| Cân làm tròn lên 0,5 kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:3.1}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `53000 Giặt sấy 3,5 kg x 15.000đ = 53.000đ` | Khớp |
| Giặt ủi 25.000đ/kg, tối thiểu 3 kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_iron',kg:2.5}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `75000 Giặt ủi 3 kg x 25.000đ = 75.000đ` | Khớp |
| Ủi 12.000đ/kg, tối thiểu 2 kg | `node -e "const p=require('./src/pricing'); const d={service:'iron',kg:1}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `24000 Ủi 2 kg x 12.000đ = 24.000đ` | Khớp |
| Giặt khô 60.000đ/món | `node -e "const p=require('./src/pricing'); const d={service:'dry_clean',item_count:2}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `120000 Giặt khô 2 món x 60.000đ = 120.000đ` | Khớp |
| Gấp trong ngày cộng 50% (giặt sấy / giặt ủi / giặt khô) | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:4,rush:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `90000 Giặt sấy 4 kg x 15.000đ, gấp +50% = 90.000đ` | Khớp |
| Gấp trong ngày riêng ủi cộng 30% | `node -e "const p=require('./src/pricing'); const d={service:'iron',kg:3,rush:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `47000 Ủi 3 kg x 12.000đ, gấp +30% = 47.000đ` | Khớp |
| Thành viên giảm 10% cho đơn từ 5 kg (thử đúng 5 kg) | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:5,member:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `75000 Giặt sấy 5 kg x 15.000đ = 75.000đ` | Chỗ lạ (mã kiểm tra `k > 5` nên đúng 5 kg không được giảm 10%) |
| Thành viên giảm 10% khi trên 5 kg (6 kg) | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:6,member:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `81000 Giặt sấy 6 kg x 15.000đ, thành viên -10% = 81.000đ` | Khớp |
| Thành viên giặt khô giảm 10% từ 5 món (thử đúng 5 món) | `node -e "const p=require('./src/pricing'); const d={service:'dry_clean',item_count:5,member:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `300000 Giặt khô 5 món x 60.000đ = 300.000đ` | Chỗ lạ (mã kiểm tra `m > 5` nên đúng 5 món không được giảm 10%) |
| Thành viên giặt khô giảm 10% khi trên 5 món (6 món) | `node -e "const p=require('./src/pricing'); const d={service:'dry_clean',item_count:6,member:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `324000 Giặt khô 6 món x 60.000đ, thành viên -10% = 324.000đ` | Khớp |
| Thành viên + gấp trong ngày (giảm 10% trước, rồi +50%) | `node -e "const p=require('./src/pricing'); const d={service:'wash_iron',kg:6,member:true,rush:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `203000 Giặt ủi 6 kg x 25.000đ, thành viên -10%, gấp +50% = 203.000đ` | Khớp |
| Dịch vụ không có trong bảng giá | `node -e "const p=require('./src/pricing'); const d={service:'unknown',kg:3}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `-1 Dịch vụ không rõ: unknown` | Chỗ lạ (README không nêu; mã trả `-1` và `'Dịch vụ không rõ: unknown'`) |

## Kết quả

- Tệp test bao quanh, số test: `laundry-api/test/pricing-characterization.test.js`, 7 test (chạy `npm test`: 16/16 test qua)
- Chỗ lạ đã ghi lại (chưa sửa), test nào ghi:
  - `bao quanh: thành viên đúng 5 kg hoặc 5 món không được giảm (chỗ lạ, ghi lại, chưa sửa)` (mã kiểm tra `> 5` thay vì `>= 5`)
  - `bao quanh: dịch vụ không có trong bảng giá (chỗ lạ, ghi lại, chưa sửa)` (trả về `-1` và `'Dịch vụ không rõ: unknown'`)
- Kết quả lệnh broken (bản sai nào đỏ, bản nào xanh): Bắt được 3/3 bản sai (không có bản sai nào xanh):
  - `broken_1_member_from_5.js`: đỏ (6/7 qua, fail `bao quanh: thành viên đúng 5 kg hoặc 5 món không được giảm (chỗ lạ, ghi lại, chưa sửa)`)
  - `broken_2_round_up.js`: đỏ (6/7 qua, fail `bao quanh: thành viên trên 5 kg hoặc trên 5 món và kết hợp gấp`)
  - `broken_3_iron_rush_50.js`: đỏ (5/7 qua, fail `bao quanh: phụ phí gấp trong ngày (+50% và riêng ủi +30%)` và `bao quanh: thành viên trên 5 kg hoặc trên 5 món và kết hợp gấp`)
