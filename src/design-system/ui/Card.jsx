export default function Card({ title, children, className="" }) {
  return (
    <div className={`card ${className}`}>
      <div className="card__body">
        {title && <div className="card__title">{title}</div>}
        {children}
      </div>
    </div>
  );
}
