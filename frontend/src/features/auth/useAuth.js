import { createContext, useContext } from "react";

export const AuthContext = createContext();

/**
 * Da acceso a la sesión actual. Solo funciona dentro de `AuthProvider`.
 *
 * @return {{user: object | null, loading: boolean, isAuthenticated: boolean,
 *   recoveryPending: boolean}} Estado de la sesión. `recoveryPending` indica que se ha entrado con
 *   el enlace de recuperar contraseña y aún no se ha elegido la nueva.
 */
export function useAuth() {
  return useContext(AuthContext);
}
