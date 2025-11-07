export default function Table({ columns = [], data = [] }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th
                key={c.key}
                className={[
                  c.align === "right" ? "th--right" : c.align === "center" ? "th--center" : "",
                  c.className || ""
                ].join(" ").trim()}
                style={c.width ? { width: c.width } : undefined}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 && (
            <tr><td colSpan={columns.length} className="empty">Sin datos</td></tr>
          )}
          {data.map((row, i) => (
            <tr key={row.id ?? i}>
              {columns.map((c) => {
                const value = c.render ? c.render(row) : row[c.key];
                const cls =
                  (c.align === "right" ? "cell--right" : c.align === "center" ? "cell--center" : "") +
                  (c.className ? ` ${c.className}` : "");
                return (
                  <td key={c.key} className={cls} style={c.width ? { width: c.width } : undefined}>
                    {value ?? "—"}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
