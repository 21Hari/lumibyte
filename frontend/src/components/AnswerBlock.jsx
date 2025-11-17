import TableResponse from './TableResponse.jsx'

const AnswerBlock = ({ answer }) => {
  if (!answer) return null

  return (
    <div className="p-4 rounded-lg border border-border bg-surface shadow-sm">
      <div className="text-sm text-muted mb-2">Assistant</div>
      <div className="mb-3 text-foreground">{answer.description}</div>
      <TableResponse table={answer.table} />
      <div className="mt-3 flex items-center gap-3">
        <button className="p-2 rounded border border-border">👍</button>
        <button className="p-2 rounded border border-border">👎</button>
      </div>
    </div>
  )
}

export default AnswerBlock
