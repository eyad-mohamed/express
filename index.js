import express from "express";
import { readUsers, writeUsers } from "./usersStore.js";

const app = express();
const PORT = 3000;

// لقراءة JSON القادم في الـ body
app.use(express.json());

// 1. POST /user -> إضافة مستخدم جديد مع التأكد أن الإيميل غير مكرر
app.post("/user", (req, res) => {
  const { name, age, email } = req.body;
  const users = readUsers();

  const emailExists = users.some((user) => user.email === email);
  if (emailExists) {
    return res.json({ message: "Email already exists." });
  }

  const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;

  const newUser = {
    id: newId,
    name,
    age,
    email,
  };

  users.push(newUser);
  writeUsers(users);

  return res.json({ message: "User added successfully." });
});

// 2. PATCH /user/:id -> تعديل بيانات مستخدم (name, age, email) بالـ ID
app.patch("/user/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, age, email } = req.body;
  const users = readUsers();

  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.json({ message: "User ID not found." });
  }

  if (name !== undefined) user.name = name;
  if (age !== undefined) user.age = age;
  if (email !== undefined) user.email = email;

  writeUsers(users);

  if (age !== undefined && name === undefined && email === undefined) {
    return res.json({ message: "User age updated successfully." });
  }

  return res.json({ message: "User updated successfully." });
});

// 3. DELETE /user و DELETE /user/:id -> حذف مستخدم من params أو body
app.delete(["/user", "/user/:id"], (req, res) => {
  const id = Number(req.params.id || req.body.id);
  const users = readUsers();

  const userIndex = users.findIndex((u) => u.id === id);
  if (userIndex === -1) {
    return res.json({ message: "User ID not found." });
  }

  users.splice(userIndex, 1);
  writeUsers(users);

  return res.json({ message: "User deleted successfully." });
});

// 4. GET /user/getByName?name=... -> البحث عن مستخدم بالاسم عبر query
app.get("/user/getByName", (req, res) => {
  const { name } = req.query;
  const users = readUsers();

  const user = users.find(
    (u) => u.name.toLowerCase() === String(name).toLowerCase()
  );

  if (!user) {
    return res.json({ message: "User name not found." });
  }

  return res.json(user);
});

// 5. GET /user -> عرض كل المستخدمين من ملف JSON
app.get("/user", (req, res) => {
  const users = readUsers();
  return res.json(users);
});

// 6. GET /user/filter?minAge=... -> فلترة المستخدمين حسب أقل عمر
app.get("/user/filter", (req, res) => {
  const minAge = Number(req.query.minAge);
  const users = readUsers();

  const filteredUsers = users.filter((u) => u.age >= minAge);

  if (filteredUsers.length === 0) {
    return res.json({ message: "no user found" });
  }

  return res.json(filteredUsers);
});

// 7. GET /user/:id -> جلب مستخدم واحد بالـ ID
app.get("/user/:id", (req, res) => {
  const id = Number(req.params.id);
  const users = readUsers();

  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.json({ message: "User not found." });
  }

  return res.json(user);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});