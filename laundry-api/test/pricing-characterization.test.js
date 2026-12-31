// Test bao quanh src/pricing.js: ghi lại hành vi đang có trước khi dọn, kể cả chỗ lạ (ghi lại, chưa sửa).
// Kết quả mong đợi đối chiếu từ đầu ra thật của mã cũ bằng node -e.
const test = require('node:test');
const assert = require('node:assert/strict');
const { calculatePrice, invoiceLine } = require('../src/pricing');

test('bao quanh: giặt sấy 3,5 kg và làm tròn cân lên 0,5 kg', () => {
  assert.equal(calculatePrice({ service: 'wash_dry', kg: 3.5 }), 53000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 3.5 }), 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ');

  assert.equal(calculatePrice({ service: 'wash_dry', kg: 3.1 }), 53000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 3.1 }), 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ');

  assert.equal(calculatePrice({ service: 'wash_dry', kg: 3.6 }), 60000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 3.6 }), 'Giặt sấy 4 kg x 15.000đ = 60.000đ');
});

test('bao quanh: mức tối thiểu cho giặt sấy, giặt ủi và ủi', () => {
  assert.equal(calculatePrice({ service: 'wash_dry', kg: 2 }), 45000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 2 }), 'Giặt sấy 3 kg x 15.000đ = 45.000đ');

  assert.equal(calculatePrice({ service: 'wash_iron', kg: 2.5 }), 75000);
  assert.equal(invoiceLine({ service: 'wash_iron', kg: 2.5 }), 'Giặt ủi 3 kg x 25.000đ = 75.000đ');

  assert.equal(calculatePrice({ service: 'iron', kg: 1 }), 24000);
  assert.equal(invoiceLine({ service: 'iron', kg: 1 }), 'Ủi 2 kg x 12.000đ = 24.000đ');
});

test('bao quanh: giặt ủi và giặt khô theo món', () => {
  assert.equal(calculatePrice({ service: 'wash_iron', kg: 4.2 }), 113000);
  assert.equal(invoiceLine({ service: 'wash_iron', kg: 4.2 }), 'Giặt ủi 4,5 kg x 25.000đ = 113.000đ');

  assert.equal(calculatePrice({ service: 'dry_clean', item_count: 2 }), 120000);
  assert.equal(invoiceLine({ service: 'dry_clean', item_count: 2 }), 'Giặt khô 2 món x 60.000đ = 120.000đ');

  assert.equal(calculatePrice({ service: 'dry_clean' }), 0);
  assert.equal(invoiceLine({ service: 'dry_clean' }), 'Giặt khô 0 món x 60.000đ = 0đ');
});

test('bao quanh: phụ phí gấp trong ngày (+50% và riêng ủi +30%)', () => {
  assert.equal(calculatePrice({ service: 'wash_dry', kg: 4, rush: true }), 90000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 4, rush: true }), 'Giặt sấy 4 kg x 15.000đ, gấp +50% = 90.000đ');

  assert.equal(calculatePrice({ service: 'wash_iron', kg: 3, rush: true }), 113000);
  assert.equal(invoiceLine({ service: 'wash_iron', kg: 3, rush: true }), 'Giặt ủi 3 kg x 25.000đ, gấp +50% = 113.000đ');

  assert.equal(calculatePrice({ service: 'iron', kg: 3, rush: true }), 47000);
  assert.equal(invoiceLine({ service: 'iron', kg: 3, rush: true }), 'Ủi 3 kg x 12.000đ, gấp +30% = 47.000đ');

  assert.equal(calculatePrice({ service: 'dry_clean', item_count: 2, rush: true }), 180000);
  assert.equal(invoiceLine({ service: 'dry_clean', item_count: 2, rush: true }), 'Giặt khô 2 món x 60.000đ, gấp +50% = 180.000đ');
});

test('bao quanh: thành viên trên 5 kg hoặc trên 5 món và kết hợp gấp', () => {
  assert.equal(calculatePrice({ service: 'wash_dry', kg: 6, member: true }), 81000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 6, member: true }), 'Giặt sấy 6 kg x 15.000đ, thành viên -10% = 81.000đ');

  assert.equal(calculatePrice({ service: 'wash_iron', kg: 6, member: true, rush: true }), 203000);
  assert.equal(invoiceLine({ service: 'wash_iron', kg: 6, member: true, rush: true }), 'Giặt ủi 6 kg x 25.000đ, thành viên -10%, gấp +50% = 203.000đ');

  assert.equal(calculatePrice({ service: 'iron', kg: 6, member: true, rush: true }), 84000);
  assert.equal(invoiceLine({ service: 'iron', kg: 6, member: true, rush: true }), 'Ủi 6 kg x 12.000đ, thành viên -10%, gấp +30% = 84.000đ');

  assert.equal(calculatePrice({ service: 'dry_clean', item_count: 6, member: true }), 324000);
  assert.equal(invoiceLine({ service: 'dry_clean', item_count: 6, member: true }), 'Giặt khô 6 món x 60.000đ, thành viên -10% = 324.000đ');
});

test('bao quanh: thành viên đúng 5 kg hoặc 5 món không được giảm (chỗ lạ, ghi lại, chưa sửa)', () => {
  assert.equal(calculatePrice({ service: 'wash_dry', kg: 5, member: true }), 75000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 5, member: true }), 'Giặt sấy 5 kg x 15.000đ = 75.000đ');

  assert.equal(calculatePrice({ service: 'wash_iron', kg: 5, member: true }), 125000);
  assert.equal(invoiceLine({ service: 'wash_iron', kg: 5, member: true }), 'Giặt ủi 5 kg x 25.000đ = 125.000đ');

  assert.equal(calculatePrice({ service: 'iron', kg: 5, member: true }), 60000);
  assert.equal(invoiceLine({ service: 'iron', kg: 5, member: true }), 'Ủi 5 kg x 12.000đ = 60.000đ');

  assert.equal(calculatePrice({ service: 'dry_clean', item_count: 5, member: true }), 300000);
  assert.equal(invoiceLine({ service: 'dry_clean', item_count: 5, member: true }), 'Giặt khô 5 món x 60.000đ = 300.000đ');
});

test('bao quanh: dịch vụ không có trong bảng giá (chỗ lạ, ghi lại, chưa sửa)', () => {
  assert.equal(calculatePrice({ service: 'unknown', kg: 3 }), -1);
  assert.equal(invoiceLine({ service: 'unknown', kg: 3 }), 'Dịch vụ không rõ: unknown');
});
