const express = require('express');
const cors = require('cors');
const { sessions, sessionHistory, generateNewSession, generateMockAnswer } = require('./server');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('Backend running'));

app.get('/api/sessions', (req, res) => res.json({ sessions }));

app.get('/api/new-chat', (req, res) => {
  try {
    const id = generateNewSession();
    res.json({ sessionId: id });

  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }

});

app.get('/api/session/:id', (req, res) => {
  try {
    const id = req.params.id;
    const history = sessionHistory[id];
    if (!history) return res.status(404).json({ error: 'Session not found' });
    res.json({ sessionId: id, history });

  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }

});

app.post('/api/chat/:id', (req, res) => {
  try {
    const id = req.params.id;
    const { question } = req.body;
    if (!sessionHistory[id]) return res.status(404).json({ error: 'Session not found' });
    const answer = generateMockAnswer(question);
    sessionHistory[id].push({ sender: 'user', text: question });
    sessionHistory[id].push({ sender: 'assistant', text: answer.description, answer });
    res.json({ text: answer.description, answer });

  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }

});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));
