import { registerAs } from "@nestjs/config";

export default registerAs("app", () => ({
  environment: process.env.NODE_ENV || "development",
  uploadDir: process.env.UPLOAD_DIR || "./uploads",
  baseUrl: process.env.APP_BASE_URL || "http://localhost:3000",
}));
