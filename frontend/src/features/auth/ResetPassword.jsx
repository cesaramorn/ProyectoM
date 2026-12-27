import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import { closeSession, updatePassword } from "./authApi";
import AuthCard from "./AuthCard";
import { getAuthErrorMessage } from "./authErrors";
import PasswordField from "./PasswordField";
import { useAuth } from "./useAuth";
import { MIN_PASSWORD_LENGTH, validateNewPassword } from "./validation";

/**
 * Página para elegir una contraseña nueva. Solo se muestra si se llega desde el enlace del email.
 *
 * Al terminar se cierran todas las sesiones: quien conociera la contraseña anterior queda fuera.
 */
function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const { loading, recoveryPending } = useAuth();
  const navigate = useNavigate();

  /**
   * Cierra la sesión y va al login. Si falla, permanece en la página para poder reintentarlo.
   *
   * @param {"local" | "global"} scope Solo este dispositivo o todos.
   * @param {object} [state] Estado de navegación para el login.
   */
  const leave = async (scope, state) => {
    setIsBusy(true);
    setError(null);

    try {
      await closeSession(scope);
      navigate("/login", { replace: true, state });
    } catch (err) {
      setError(getAuthErrorMessage(err));
      setIsBusy(false);
    }
  };

  /**
   * Comprueba y guarda la contraseña nueva, y después cierra todas las sesiones.
   *
   * @param {React.FormEvent<HTMLFormElement>} e Evento de envío.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const invalid = validateNewPassword(password, confirm);
    setError(invalid);
    if (invalid) return;

    setIsBusy(true);
    try {
      await updatePassword(password);
    } catch (err) {
      setError(getAuthErrorMessage(err));
      setIsBusy(false);
      return;
    }

    setIsSaved(true);
    await leave("global", { passwordUpdated: true });
  };

  if (loading) return null;
  // Con `isBusy`, la sesión se acaba de cerrar a propósito y falta un instante para ir al login.
  if (!recoveryPending && !isBusy) {
    return <Navigate to="/forgot-password" replace state={{ invalidLink: true }} />;
  }

  if (isSaved) {
    return (
      <AuthCard title="Contraseña actualizada" hasMenu={false}>
        <div className="auth-card-form">
          <p className="auth-card-message auth-card-message--success" role="status">
            Tu contraseña ya ha cambiado. Falta cerrar las sesiones abiertas.
          </p>
          {error && (
            <p className="auth-card-message auth-card-message--error" role="alert">{error}</p>
          )}
          <button
            type="button"
            className="auth-card-submit"
            disabled={isBusy}
            onClick={() => leave("global", { passwordUpdated: true })}
          >
            {isBusy ? "Cerrando sesiones…" : "Reintentar"}
          </button>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Nueva contraseña" hasMenu={false}>
      <form className="auth-card-form" onSubmit={handleSubmit} noValidate>
        <p className="auth-card-text">
          Usa al menos {MIN_PASSWORD_LENGTH} caracteres. Al guardarla se cerrará la sesión en todos
          tus dispositivos.
        </p>

        <PasswordField
          label="Nueva contraseña"
          name="new-password"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
        />
        <PasswordField
          label="Repite la contraseña"
          name="confirm-password"
          value={confirm}
          onChange={setConfirm}
          autoComplete="new-password"
        />

        {error && (
          <p className="auth-card-message auth-card-message--error" role="alert">{error}</p>
        )}

        <button type="submit" className="auth-card-submit" disabled={isBusy}>
          {isBusy ? "Un momento…" : "Guardar contraseña"}
        </button>
        <button
          type="button"
          className="auth-card-link"
          disabled={isBusy}
          onClick={() => leave("local")}
        >
          Cancelar
        </button>
      </form>
    </AuthCard>
  );
}

export default ResetPassword;
