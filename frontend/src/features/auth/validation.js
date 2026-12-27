export const MIN_PASSWORD_LENGTH = 8;

/**
 * Comprueba que un email está escrito y tiene una forma razonable.
 *
 * Solo detecta despistes: si la cuenta existe lo decide Supabase.
 *
 * @param {string} email Email escrito por el usuario.
 * @return {string | null} Mensaje de error, o `null` si es válido.
 */
export function validateEmail(email) {
  if (!email.trim()) return "Escribe tu email.";

  return /^\S+@\S+\.\S+$/.test(email.trim()) ? null : "Escribe un email válido.";
}

/**
 * Comprueba los datos de inicio de sesión.
 *
 * No exige longitud mínima: las contraseñas antiguas pueden ser más cortas que las nuevas.
 *
 * @param {string} email Email escrito por el usuario.
 * @param {string} password Contraseña escrita por el usuario.
 * @return {string | null} Mensaje de error, o `null` si se puede enviar.
 */
export function validateLogin(email, password) {
  return validateEmail(email) ?? (password ? null : "Escribe tu contraseña.");
}

/**
 * Comprueba la contraseña nueva y su confirmación.
 *
 * @param {string} password Contraseña nueva.
 * @param {string} confirm La misma contraseña, repetida.
 * @return {string | null} Mensaje de error, o `null` si es válida.
 */
export function validateNewPassword(password, confirm) {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`;
  }

  return password === confirm ? null : "Las contraseñas no coinciden.";
}
