import { createContext, useContext } from "react";

export const AuthContext = createContext();

/**
 * Da acceso a la sesión actual. Solo funciona dentro de `AuthProvider`.
 *
 * @return {{user: object | null, loading: boolean, isAuthenticated: boolean,
 *   isRecoverySession: boolean, signOut: () => Promise<void>}} Estado de la sesión y
 *   función para cerrarla. `isRecoverySession` indica que se ha entrado con el enlace de
 *   recuperar contraseña.
 */
export function useAuth() {
  return useContext(AuthContext);
}
