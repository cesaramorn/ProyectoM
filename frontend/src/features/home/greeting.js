/**
 * Compone el saludo del inicio para quien tiene la sesión iniciada.
 *
 * El nombre está en los metadatos de la cuenta, que su dueño puede cambiar: sirve para saludar,
 * nunca para decidir permisos.
 *
 * @param {{user_metadata?: {nombre?: string}} | null} user Usuario de Supabase.
 * @return {string | null} Saludo, sin nombre si la cuenta no lo tiene, o `null` si no hay sesión.
 */
export function getGreeting(user) {
  if (!user) return null;
  const name = user.user_metadata?.nombre?.trim();

  return name ? `Hola, ${name}` : "Hola de nuevo";
}
