// Se ejecuta en `predeploy`: detiene la publicación si el resultado sería incorrecto.
import { execFileSync } from "node:child_process";
import process from "node:process";
import { loadEnv } from "vite";

/**
 * Ejecuta un comando de git.
 *
 * @param {...string} args Argumentos del comando.
 * @return {string} Salida del comando, sin espacios en los extremos.
 */
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();

const problems = [];

const branch = git("branch", "--show-current");
if (branch !== "main") {
  problems.push(`La rama actual es "${branch}"; solo se publica desde "main".`);
}

if (git("status", "--porcelain", "--untracked-files=no")) {
  problems.push("Hay cambios sin commitear.");
}

const env = loadEnv("production", process.cwd());
for (const name of ["VITE_SUPABASE_URL", "VITE_SUPABASE_PUBLISHABLE_KEY"]) {
  if (!env[name]) problems.push(`Falta la variable ${name} (frontend/.env.production).`);
}

if (problems.length > 0) {
  console.error("Publicación detenida:");
  problems.forEach((problem) => console.error(`- ${problem}`));
  process.exit(1);
}

console.log("Comprobaciones de publicación correctas.");
