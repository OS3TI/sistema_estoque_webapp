import ky from "ky";

const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error("VITE_API_URL não foi definida no arquivo .env");
}
console.log("API URL:", import.meta.env.VITE_API_URL);
export const api = ky.create({
  prefixUrl: apiUrl,
  headers: {
    "Content-Type": "application/json",
  },
  retry: 0,
});