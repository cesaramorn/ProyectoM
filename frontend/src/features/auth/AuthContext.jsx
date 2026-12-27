import { useEffect, useState } from "react";
import supabase from "../../services/supabaseClient";
import {
  classifyLink, isRecoveryPending, readRecoveryMark, saveRecoveryMark,
} from "./recovery";
import { AuthContext } from "./useAuth";

// Se lee al cargar el módulo porque Supabase borra el hash en cuanto procesa el enlace.
const initialLink = classifyLink(window.location.hash);

/**
 * Mantiene la sesión de Supabase y la comparte con toda la aplicación.
 *
 * @param {object} props Props del componente.
 * @param {React.ReactNode} props.children Componentes que tendrán acceso a la sesión.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recoveryPending, setRecoveryPending] = useState(readRecoveryMark);

  useEffect(() => {
    /**
     * Actualiza la recuperación pendiente en la aplicación y en el navegador.
     *
     * @param {boolean} pending Indica si hay un cambio de contraseña sin terminar.
     */
    const updateRecovery = (pending) => {
      saveRecoveryMark(pending);
      setRecoveryPending(pending);
    };

    /**
     * Recupera la sesión al abrir la aplicación, venga del navegador o de un enlace del email.
     */
    const loadSession = async () => {
      try {
        // `initialize` ya está en marcha: aquí solo se espera y se obtiene el error del enlace.
        const { error: linkError } = await supabase.auth.initialize();
        const { data, error } = await supabase.auth.getSession();

        if (error) console.error("Error al recuperar la sesión:", error);

        const session = data?.session ?? null;
        setUser(session?.user ?? null);
        updateRecovery(isRecoveryPending({
          hasSession: !!session,
          stored: readRecoveryMark(),
          link: initialLink,
          linkFailed: !!linkError,
        }));
      } catch (err) {
        console.error("Error al recuperar la sesión:", err);
      } finally {
        setLoading(false);
      }
    };

    loadSession();

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (event, session) => {
        // También llega a las demás pestañas abiertas.
        if (event === "PASSWORD_RECOVERY") updateRecovery(true);
        if (event === "SIGNED_OUT") updateRecovery(false);
        setUser(session?.user ?? null);
      }
    );

    return () => {
      subscription?.subscription.unsubscribe();
    };
  }, []);

  const value = { user, loading, isAuthenticated: !!user, recoveryPending };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
