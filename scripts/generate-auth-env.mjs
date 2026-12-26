import crypto from "node:crypto";
import readline from "node:readline";

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

function base32Encode(buffer) {
  let bits = 0;
  let value = 0;
  let output = "";
  for (let i = 0; i < buffer.length; i++) {
    value = (value << 8) | buffer[i];
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return output;
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt:${salt.toString("hex")}:${derived.toString("hex")}`;
}

function prompt(rl, query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

async function main() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    const email = (await prompt(rl, "Admin login ID or email [kavyathakur449@gmail.com]: ")).trim() || "kavyathakur449@gmail.com";
    const password = (await prompt(rl, "Admin password (min 12 chars): ")).trim();
    if (password.length < 12) {
      console.error("Password must be at least 12 characters.");
      process.exitCode = 1;
      return;
    }
    const enableMfaInput = (await prompt(rl, "Enable TOTP MFA (recommended)? [Y/n]: ")).trim().toLowerCase();
    const enableMfa = enableMfaInput !== "n" && enableMfaInput !== "no";

    const passwordHash = hashPassword(password);
    const sessionSecret = crypto.randomBytes(32).toString("hex");
    const totpSecret = enableMfa ? base32Encode(crypto.randomBytes(20)) : "";

    console.log("\nAdd these variables to .env.local (never commit .env.local!):\n");
    console.log(`CONSOLE_ADMIN_EMAIL="${email}"`);
    console.log(`CONSOLE_ADMIN_PASSWORD_HASH="${passwordHash}"`);
    console.log(`CONSOLE_SESSION_SECRET="${sessionSecret}"`);
    if (enableMfa) {
      const label = encodeURIComponent(`KavyaPortfolioConsole:${email}`);
      const issuer = encodeURIComponent("KavyaPortfolioConsole");
      const uri = `otpauth://totp/${label}?secret=${totpSecret}&issuer=${issuer}&algorithm=SHA1&digits=6&period=30`;
      console.log(`CONSOLE_TOTP_SECRET="${totpSecret}"`);
      console.log("\nScan or add this MFA key in Google Authenticator / Authy / 1Password:");
      console.log(uri);
    }
    console.log("");
  } finally {
    rl.close();
  }
}

main();
