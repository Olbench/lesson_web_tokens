import bcryptjs from "bcryptjs";

const users = [
  {
    id: 1,
    username: "Iryna",
    email: "test111@gmail.com",
    role: "user",
    password: await bcryptjs.hash("12345", 10),
  },
  {
    id: 2,
    username: "Ruslan",
    email: "test222@gmail.com",
    role: "manager",
    password: await bcryptjs.hash("54321", 10),
  },
];

export default users;
