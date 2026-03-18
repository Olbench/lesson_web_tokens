import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const PORT = process.env.PORT || 3000;
const API_BASE = `http://localhost:${PORT}`;

// Создание нового пользователя
async function login(email, password) {
  try {
    const response = await axios.post(`${API_BASE}/auth/singin`, {
      email: "test222@gmail.com",
      password: "54321",
    });
    console.log("Пользователь прошел аутентификацию", response.data);

    const token = response.data.token;

    if (!token) {
      console.error("Сервер не прислал токен в поле response.data.token");
    }

    return token;
  } catch (error) {
    console.error(
      "Ошибка аутентификации пользователя:",
      error.response?.data || error.message,
    );
  }
}

// Получение пользователя
async function getProfile(token) {
  try {
    const response = await axios.get(`${API_BASE}/auth/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log("Данные профиля получены:", response.data);
  } catch (error) {
    console.error(
      "Ошибка отображения пользователя:",
      error.response?.data || error.message,
    );
  }
}

// Получение пользователя менеджера
async function getDashboardForManager(token) {
  try {
    const response = await axios.get(`${API_BASE}/auth/dashboard`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log("Данные профиля менеджера получены:", response.data);
  } catch (error) {
    console.error(
      "Ошибка отображения менеджера:",
      error.response?.data || error.message,
    );
  }
}

async function runTest() {
  const token = await login("test222@gmail.com", "54321");
  if (!token) {
    console.log("Токен отсутствует. Невозможно провести тест далее...");
    return;
  }
  await getProfile(token);
  await getDashboardForManager(token);
}
runTest();
