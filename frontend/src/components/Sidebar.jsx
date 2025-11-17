import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { fetchSessions, createNewChat } from '../services/api.js'

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true)
  const [sessions, setSessions] = useState([])
  const navigate = useNavigate()

  useEffect(() => { load() }, [])

  async function load() {
    try {
      const data = await fetchSessions()
      setSessions(Array.isArray(data.sessions) ? data.sessions : [])
    } catch (err) {
      console.error(err)
      setSessions([])
    }
  }

  async function handleNew() {
    try {
      const data = await createNewChat()
      navigate(`/chat/${data.sessionId}`)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <aside className={`transition-all duration-200 border-r border-border bg-surface ${isOpen ? 'w-72' : 'w-16'} flex-shrink-0`}>
      <div className="p-4 h-full flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Sessions</h3>
          <button onClick={() => setIsOpen(v => !v)} className="text-sm text-muted">{isOpen ? 'Hide' : 'Show'}</button>
        </div>

        {isOpen && (
          <>
            <button onClick={handleNew} className="mb-4 w-full rounded-md btn-primary py-2">+ New Chat</button>

            <div className="space-y-2 max-h-sidebar">
              {sessions.length === 0 ? (
                <div className="text-muted">No sessions</div>
              ) : (
                sessions.map(s => (
                  <Link key={s.id} to={`/chat/${s.id}`} className="block p-3 rounded-md bg-surface hover:shadow-sm border border-border">
                    <div className="font-medium">{s.title || s.id}</div>
                    <div className="text-sm text-muted">{s.id}</div>
                  </Link>
                ))
              )}
            </div>

            <div className="mt-4 text-sm text-muted border-t border-border pt-4">User: Guest</div>
          </>
        )}
      </div>
    </aside>
  )
}

export default Sidebar