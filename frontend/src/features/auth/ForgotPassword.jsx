import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { sendPasswordReset } from "./authApi";
import AuthCard from "./AuthCard";
import { getAuthErrorMessage } from "./authErrors";
import EmailField from "./EmailField";
import { validateEmail } from "./validation";

/**
 * Página para pedir el enlace de recuperación.
 *
 * También se llega aquí desde un enlace que no sirve, con `invalidLink` en el estado de navegación.
 * La respuesta es la misma exista o no la cuenta, para no revelar qué emails la tienen.
 */
function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const { state } = useLocation();

  /**
   * Comprueba el email y pide el enlace, o muestra el error.
   *
   * @param {React.FormEvent<HTMLFormElement>} e Evento de envío.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const invalid = validateEmail(email);
    setError(invalid);
    if (invalid) return;

    setIsSending(true);
    try {
      await sendPasswordReset(email.trim());
      setIsSent(true);
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setIsSending(false);
    }
  };

  if (isSent) {
    return (
      <AuthCard title="Revisa tu correo">
        <div className="auth-card-form">
          <p className="auth-card-message auth-card-message--success" role="status">
            Si existe una cuenta con ese email, recibirás un enlace para elegir una contraseña nueva.
          </p>
          <p className="auth-card-text">Si no aparece en unos minutos, mira en el correo no deseado.</p>
          <Link className="auth-card-link" to="/login">Volver al inicio de sesión</Link>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Recuperar contraseña">
      <form className="auth-card-form" onSubmit={handleSubmit} noValidate>
        {state?.invalidLink && !error && (
          <p className="auth-card-message auth-card-message--error" role="alert">
            Ese enlace no es válido: puede haber caducado o haberse usado ya. Pide otro aquí.
          </p>
        )}

        <p className="auth-card-text">
          Escribe tu email y te enviaremos un enlace para elegir una contraseña nueva.
        </p>

        <EmailField value={email} onChange={setEmail} />

        {error && (
          <p className="auth-card-message auth-card-message--error" role="alert">{error}</p>
        )}

        <button type="submit" className="auth-card-submit" disabled={isSending}>
          {isSending ? "Enviando…" : "Enviar enlace"}
        </button>

        <Link className="auth-card-link" to="/login">Volver al inicio de sesión</Link>
      </form>
    </AuthCard>
  );
}

export default ForgotPassword;
