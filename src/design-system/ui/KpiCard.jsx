import Card from "./Card";
export default function KpiCard({ icon="📦", title, value }) {
  return (
    <Card>
      <div className="kpi">
        <div className="kpi__icon">{icon}</div>
        <div>
          <div className="card__title">{title}</div>
          <div className="card__value">{value}</div>
        </div>
      </div>
    </Card>
  );
}
