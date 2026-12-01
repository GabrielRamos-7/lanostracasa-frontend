/*
 * The two small controls pinned to the viewport corners in the menu prototype: a cookie-settings tab on
 * the left and a chat bubble on the right. They are part of the design but nothing sits behind them yet.
 */
export default function FloatingButtons() {
  return (
    <>
      <button className="st-cookie" type="button" aria-label="Configurações de cookies">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle
            cx="12"
            cy="12"
            r="7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.4"
            strokeDasharray="2.6 2.6"
          />
        </svg>
      </button>
      <button className="st-chat" type="button" aria-label="Abrir chat">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M4 5h16v11H11l-4 3.5V16H4z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </>
  );
}
