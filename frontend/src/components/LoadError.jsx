import "./LoadError.css";

/**
 * Aviso de que no se han podido cargar los datos de una página, con la opción de reintentarlo.
 *
 * @param {object} props Props del componente.
 * @param {() => void} props.onRetry Vuelve a cargar los datos.
 * @param {React.ReactNode} props.children Mensaje.
 */
function LoadError({ onRetry, children }) {
  return (
    <div className="load-error" role="alert">
      <p className="load-error-text">{children}</p>
      <button type="button" className="load-error-retry" onClick={onRetry}>
        Reintentar
      </button>
    </div>
  );
}

export default LoadError;
