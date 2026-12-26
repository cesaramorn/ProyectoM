import supabase from "../../services/supabaseClient";

/**
 * Inicia sesión con email y contraseña.
 *
 * @param {string} email Email del usuario.
 * @param {string} password Contraseña.
 * @throws {Error} Si las credenciales no son válidas o la petición falla.
 */
export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) throw error;
}

/**
 * Envía el email para restablecer la contraseña.
 *
 * El enlace vuelve a la raíz de la aplicación, donde `AuthEventHandler` redirige a
 * `/reset-password`. La ruta debe coincidir con `base` en `vite.config.js`.
 *
 * @param {string} email Email de la cuenta.
 * @throws {Error} Si la petición falla.
 */
export async function sendPasswordReset(email) {
  const redirectTo = window.location.origin + "/ProyectoM/";
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });

  if (error) throw error;
}

/**
 * Cambia la contraseña del usuario con sesión activa.
 *
 * @param {string} password Contraseña nueva.
 * @throws {Error} Si no hay sesión o Supabase rechaza la contraseña.
 */
export async function updatePassword(password) {
  const { error } = await supabase.auth.updateUser({ password });

  if (error) throw error;
}
