const API_BASE = 'http://localhost:5000';

export const fetchSessions = async () => {
  const res = await fetch(`${API_BASE}/api/sessions`);
  if (!res.ok) throw new Error('Failed to load sessions');
  return res.json();
}

export const createNewChat = async () => {
  const res = await fetch(`${API_BASE}/api/new-chat`);
  if (!res.ok) throw new Error('Failed to create chat');
  return res.json();
}

export const fetchSession = async (sessionId) => {
  const res = await fetch(`${API_BASE}/api/session/${sessionId}`);
  if (!res.ok) throw new Error('Failed to load session');
  return res.json();
}

export const sendMessageToSession = async (sessionId, question) => {
  const res = await fetch(`${API_BASE}/api/chat/${sessionId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question })
  });
  if (!res.ok) throw new Error('Failed to send message');
  return res.json();
}

