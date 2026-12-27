import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";

import { getReturnPath } from "./access";
import { signIn } from "./authApi";
import AuthCard from "./AuthCard";
import { getAuthErrorMessage } from "./authErrors";
import EmailField from "./EmailField";
import PasswordField from "./PasswordField";
import { useAuth } from "./useAuth";
import { validateLogin } from "./validation";

/**
 * Página de inicio de sesión.
 *
 * Con sesión redirige a la página solicitada. Esa misma redirección sirve justo después de entrar,
 * cuando `AuthProvider` recibe la sesión nueva.
 */
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const { loading, isAuthenticated } = useAuth();
  const { state } = useLocation();

  /**
   * Comprueba los datos e inicia sesión, o muestra el error.
   *
   * @param {React.FormEvent<HTMLFormElement>} e Evento de envío.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const invalid = validateLogin(email, password);
    setError(invalid);
    if (invalid) return;

    setIsSending(true);
    try {
      await signIn(email.trim(), password);
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setIsSending(false);
    }
  };

  if (loading) return null;
  if (isAuthenticated) return <Navigate to={getReturnPath(state)} replace />;

  return (
    <AuthCard title="Iniciar sesión">
      <form className="auth-card-form" onSubmit={handleSubmit} noValidate>
        {state?.passwordUpdated && !error && (
          <p className="auth-card-message auth-card-message--success" role="status">
            Contraseña actualizada. Inicia sesión con la nueva.
          </p>
        )}

        <EmailField value={email} onChange={setEmail} />
        <PasswordField
          label="Contraseña"
          name="password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
        />

        {error && (
          <p className="auth-card-message auth-card-message--error" role="alert">{error}</p>
        )}

        <button type="submit" className="auth-card-submit" disabled={isSending}>
          {isSending ? "Entrando…" : "Entrar"}
        </button>

        <Link className="auth-card-link" to="/forgot-password">¿Olvidaste tu contraseña?</Link>
      </form>
    </AuthCard>
  );
}

export default Login;
