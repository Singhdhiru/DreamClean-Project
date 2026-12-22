#!/usr/bin/env node

/**
 * Environment Configuration Validator
 *
 * This script validates that all required environment variables are properly set
 * and helps debug configuration issues.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Get current directory for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Required environment variables
const REQUIRED_VARS = [
  "VITE_API_BASE_URL",
  "VITE_COMPANY_NAME",
  "VITE_COMPANY_TAGLINE",
  "VITE_COMPANY_LOCATION",
  "VITE_COMPANY_DESCRIPTION",
];

// Optional environment variables with defaults
const OPTIONAL_VARS = [
  "VITE_CONTACT_PHONE_PRIMARY",
  "VITE_CONTACT_PHONE_SECONDARY",
  "VITE_CONTACT_EMAIL_INFO",
  "VITE_CONTACT_EMAIL_SUPPORT",
  "VITE_SERVICE_LOCALITIES",
  "VITE_AVAILABLE_SERVICES",
  "VITE_SERVICE_TIMINGS",
  "VITE_DEFAULT_THEME",
  "VITE_ENABLE_DARK_MODE",
  "VITE_ENABLE_BOOKING",
  "VITE_ENABLE_REGISTRATION",
  "VITE_WHATSAPP_NUMBER",
  "VITE_MAP_QUERY",
  "VITE_LEGAL_ENTITY_NAME",
  "VITE_GRIEVANCE_OFFICER_NAME",
  "VITE_LEGAL_EMAIL",
  "VITE_GSTIN",
  "VITE_UDYAM_NUMBER",
];

function loadEnvFile() {
  const envPath = path.join(__dirname, ".env");

  if (!fs.existsSync(envPath)) {
    console.error("❌ .env file not found!");
    console.log("💡 Copy .env.example to .env and configure your variables");
    return {};
  }

  const envContent = fs.readFileSync(envPath, "utf8");
  const envVars = {};

  envContent.split("\n").forEach((line) => {
    const trimmedLine = line.trim();
    if (trimmedLine && !trimmedLine.startsWith("#")) {
      const [key, ...valueParts] = trimmedLine.split("=");
      if (key && valueParts.length > 0) {
        envVars[key.trim()] = valueParts.join("=").trim();
      }
    }
  });

  return envVars;
}

function validateConfiguration() {
  console.log("🔍 Validating environment configuration...\n");

  const envVars = loadEnvFile();
  let hasErrors = false;
  let hasWarnings = false;

  // Check required variables
  console.log("📋 Required Variables:");
  REQUIRED_VARS.forEach((varName) => {
    if (envVars[varName]) {
      console.log(`✅ ${varName}: ${envVars[varName]}`);
    } else {
      console.log(`❌ ${varName}: MISSING`);
      hasErrors = true;
    }
  });

  console.log("\n📋 Optional Variables:");
  OPTIONAL_VARS.forEach((varName) => {
    if (envVars[varName]) {
      console.log(`✅ ${varName}: ${envVars[varName]}`);
    } else {
      console.log(`⚠️  ${varName}: Using default value`);
      hasWarnings = true;
    }
  });

  // Validate specific formats
  console.log("\n🔍 Format Validation:");

  // API URL validation
  if (envVars.VITE_API_BASE_URL) {
    try {
      new URL(envVars.VITE_API_BASE_URL);
      console.log("✅ VITE_API_BASE_URL: Valid URL format");
    } catch {
      console.log("❌ VITE_API_BASE_URL: Invalid URL format");
      hasErrors = true;
    }
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (envVars.VITE_CONTACT_EMAIL_INFO) {
    if (emailRegex.test(envVars.VITE_CONTACT_EMAIL_INFO)) {
      console.log("✅ VITE_CONTACT_EMAIL_INFO: Valid email format");
    } else {
      console.log("❌ VITE_CONTACT_EMAIL_INFO: Invalid email format");
      hasErrors = true;
    }
  }

  // List format validation
  if (envVars.VITE_SERVICE_LOCALITIES) {
    const localities = envVars.VITE_SERVICE_LOCALITIES.split(",");
    console.log(
      `✅ VITE_SERVICE_LOCALITIES: ${localities.length} localities configured`
    );
  }

  if (envVars.VITE_AVAILABLE_SERVICES) {
    const services = envVars.VITE_AVAILABLE_SERVICES.split(",");
    console.log(
      `✅ VITE_AVAILABLE_SERVICES: ${services.length} services configured`
    );
  }

  // Summary
  console.log("\n📊 Summary:");
  if (hasErrors) {
    console.log("❌ Configuration has errors that need to be fixed");
    process.exit(1);
  } else if (hasWarnings) {
    console.log(
      "⚠️  Configuration is valid but some optional variables are using defaults"
    );
    console.log("✅ Application should work correctly");
  } else {
    console.log("✅ All configuration is properly set!");
  }

  console.log("\n💡 Tips:");
  console.log(
    "• Restart your development server after changing environment variables"
  );
  console.log("• Use VITE_ prefix for all frontend environment variables");
  console.log("• Check ENV_CONFIGURATION.md for detailed documentation");
}

// Run validation
validateConfiguration();
