const sessions = [
  { id: "session-1", title: "Welcome Session" }
];


const sessionHistory = {
  "session-1": [
    { sender: "user", text: "What is React?" },
    {
      sender: "assistant",
      text: "React is a JavaScript library for building user interfaces.",
      answer: {
        description: "React is a JavaScript library for building user interfaces.",
        table: [
          { key: "Type", value: "Library" },
          { key: "Developed By", value: "Meta (Facebook)" }
        ]
      }
    }
  ]
};

const generateNewSession = ()=> {
  const id = "session-" + Date.now();
  sessions.push({ id, title: `Session ${sessions.length + 1}` });
  sessionHistory[id] = [];
  return id;
}

const  generateMockAnswer = (question)=> {
  return {
    description: "This is a mock response for your question",
    table: [
      { key: "Your Question", value: question || "" },
      { key: "Answer Type", value: "Mock Data" },
      { key: "Generated", value: "Static example table" }
    ]
  };
}

module.exports = { sessions, sessionHistory, generateNewSession, generateMockAnswer };
