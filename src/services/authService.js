import { mockUsers } from "../data/users";
import { STORAGE_KEYS } from "../utils/constants";

function wait(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function login(email, password) {
  await wait();

  const user = mockUsers.find(
    (item) =>
      item.email.toLowerCase() === String(email).trim().toLowerCase() &&
      item.password === password,
  );

  if (!user) throw new Error("Invalid email or password.");

  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    company: user.company,
    department: user.department,
    designation: user.designation,
  };

  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(safeUser));
  return safeUser;
}

export async function register(data) {
  await wait();
  localStorage.setItem(STORAGE_KEYS.REGISTRATION, JSON.stringify(data));
  return { success: true };
}

export async function verifyOTP(otp) {
  await wait();

  if (String(otp).trim() !== "123456") {
    throw new Error("Invalid OTP. Use 123456 for this prototype.");
  }

  const registration = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.REGISTRATION) || "{}",
  );

  const user = {
    id: Date.now(),
    name: registration.name || "User",
    email: registration.email || "",
    company: registration.company || "",
    department: registration.department || "",
    designation: registration.designation || "",
  };

  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  return user;
}

export function getCurrentUser() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || "null");
}

export function logout() {
  localStorage.removeItem(STORAGE_KEYS.USER);
}
