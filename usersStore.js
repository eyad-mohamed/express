import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// مسار ملف users.json المربوط بالمشروع
const usersFilePath = path.join(__dirname, "users.json");

// تصدير دالة قراءة المستخدمين من ملف JSON
export function readUsers() {
  const data = fs.readFileSync(usersFilePath, "utf-8");
  return JSON.parse(data);
}

// تصدير دالة كتابة المستخدمين داخل ملف JSON
export function writeUsers(users) {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), "utf-8");
}