import "./Button.css";

export function Button({
  children,
  icon,
  variant = "primary",
  size = "standard",
  disabled = false,
  type = "button",
  onClick,
  ariaLabel,
}) {
  return (
    <button
      type={type}
      className={`button button--${variant} button--${size}`}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {icon && (
        <span className="button__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </button>
  );
}
