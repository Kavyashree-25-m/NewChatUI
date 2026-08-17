export default function Button({
  children,
  variant = "primary",
  fullWidth = false,
  ...props
}) {
  return (
    <button
      className={`button button-${variant} ${
        fullWidth ? "button-full" : ""
      }`}
      {...props}
    >
      {children}
    </button>
  );
}
