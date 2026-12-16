#!/usr/bin/env node
/*
 * Đóng dấu phiên bản (?v=<hash nội dung>) cho các file css/js được index.html tham chiếu.
 *
 * Vì sao: vercel.json cho css/ và js/ cache 1 năm (immutable) để người dùng quay lại KHÔNG phải hỏi lại 12 file.
 * Điều đó chỉ an toàn khi URL đổi mỗi khi nội dung đổi -> chạy script này SAU MỖI LẦN sửa css/js (trước khi commit/deploy):
 *
 *     node scripts/stamp-assets.mjs
 *
 * Không cần cài thêm gói nào (chỉ dùng Node có sẵn). Chạy nhiều lần vẫn cho cùng kết quả (idempotent).
 * Thêm  --check  để chỉ kiểm tra (thoát mã 1 nếu có file chưa đóng dấu đúng): node scripts/stamp-assets.mjs --check
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = join(root, 'index.html');
const check = process.argv.includes('--check');
let html = readFileSync(htmlPath, 'utf8');
let stale = 0, changed = 0;

html = html.replace(/(href|src)="((?:css|js)\/[\w.-]+\.(?:css|js))(?:\?v=[0-9a-f]+)?"/g, (m, attr, file) => {
  const full = join(root, file);
  if (!existsSync(full)) { console.warn('! không thấy file:', file); return m; }
  const h = createHash('sha1').update(readFileSync(full)).digest('hex').slice(0, 10);
  const out = `${attr}="${file}?v=${h}"`;
  if (out !== m) { stale++; changed++; }
  return out;
});

if (check) {
  if (stale) { console.error(`✗ ${stale} tham chiếu chưa đóng dấu đúng. Chạy: node scripts/stamp-assets.mjs`); process.exit(1); }
  console.log('✓ tất cả css/js đã đóng dấu đúng'); process.exit(0);
}
writeFileSync(htmlPath, html);
console.log(changed ? `✓ đã cập nhật ${changed} tham chiếu trong index.html` : '✓ không có gì thay đổi (đã đúng)');
