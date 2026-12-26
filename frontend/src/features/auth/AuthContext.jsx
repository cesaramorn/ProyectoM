import { useEffect, useState } from "react";
import supabase from "../../services/supabaseClient";
import { AuthContext } from "./useAuth";

/**
 * Mantiene la sesión de Supabase y la comparte con toda la aplicación.
 *
 * @param {object} props Props del componente.
 * @param {React.ReactNode} props.children Componentes que tendrán acceso a la sesión.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRecoverySession, setIsRecoverySession] = useState(false);

  useEffect(() => {
    /**
     * Recupera la sesión guardada en el navegador al abrir la aplicación.
     */
    const getSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Error getting session:", error);
      }

      setUser(data?.session?.user ?? null);
      setLoading(false);
    };

    getSession();

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === "PASSWORD_RECOVERY") {
          setIsRecoverySession(true);
        }
        setUser(session?.user ?? null);
      }
    );

    return () => {
      subscription?.subscription.unsubscribe();
    };
  }, []);

  /**
   * Cierra la sesión. El usuario se actualiza a través de `onAuthStateChange`.
   */
  const signOut = async () => {
    await supabase.auth.signOut();
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    isRecoverySession,
    signOut
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
