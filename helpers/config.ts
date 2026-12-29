import dotenv from "dotenv";

dotenv.config({ quiet: true });

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const config = {
  // Application
  baseURL: process.env.QX7_BASE_URL || "http://qx7.test/",

  // Authentication
  loginEmail: getRequiredEnv("QX7_EMAIL"),
  loginPassword: getRequiredEnv("QX7_PASSWORD"),

  // Test Data
  userId: getRequiredEnv("QX7_USER_ID"),

  // Browser
  browser: process.env.QX7_BROWSER || "chromium",
};
