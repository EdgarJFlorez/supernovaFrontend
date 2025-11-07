export default function Badge({ low=false }) {
  return <span className={low ? "badge badge--low" : "badge badge--ok"}>
    {low ? "Bajo stock" : "En stock"}
  </span>;
}
