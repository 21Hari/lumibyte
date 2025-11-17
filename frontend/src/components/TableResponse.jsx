const TableResponse = ({ table = [] }) => {
  if (!table || table.length === 0) return null

  return (
    <div className="mt-3 border border-border rounded bg-surface overflow-auto">
      <table className="w-full text-sm border-collapse">
        <thead className="bg-surface text-foreground">
          <tr>
            <th className="p-3 text-left">Key</th>
            <th className="p-3 text-left">Value</th>
          </tr>
        </thead>
        <tbody>
          {table.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? '' : 'bg-bg'}>
              <td className="p-3 border-t border-border">{row.key}</td>
              <td className="p-3 border-t border-border">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TableResponse
