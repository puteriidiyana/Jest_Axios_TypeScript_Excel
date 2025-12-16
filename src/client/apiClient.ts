import axios from "axios";
import { config } from "../config/config";

export const api = axios.create({
  baseURL: config.baseURL,
  timeout: config.timeout,
  headers: { "Content-Type": "application/json" },
});
