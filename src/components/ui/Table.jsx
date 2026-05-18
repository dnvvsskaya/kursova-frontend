export default function Table({ columns, data }) {
  if (!data || data.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state-title">Даних немає</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table>
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={i}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, ri) => (
            <tr key={row.id ?? ri}>
              {columns.map((col, ci) => (
                <td key={ci}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
