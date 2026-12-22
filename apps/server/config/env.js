import dotenv from "dotenv";

const envFile = (() => {
  switch (process.env.NODE_ENV) {
    case "production":
      return ".env.production";
    case "docker":
      return ".env.docker";
    case "test":
      return ".env.test";
    default:
      return ".env.development";
  }
})();

dotenv.config({ path: envFile });

console.log(`🌍 Using env file: ${envFile}`);
