import axios from "axios";
import { env } from "@/shared/config/env";

export const http = axios.create({
  // Панель обращается только к закрытой части API
  baseURL: `${env.apiUrl}/secret`,
  // Сессия панели будет в httpOnly-cookie
  withCredentials: true,
});
