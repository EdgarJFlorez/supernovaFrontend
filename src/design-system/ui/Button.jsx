export default function Button({ children, variant="ghost", ...props }) {
  const cls = variant === "primary" ? "btn btn--primary" : "btn btn--ghost";
  return <button className={cls} {...props}>{children}</button>;
}
