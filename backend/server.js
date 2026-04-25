
const express = require('express');
const cors = require('cors');
const app = express();

const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Fixed: Removed Hebrew characters from code strings to prevent encoding errors on Linux environments
let messages = [
    { id: 1, user: 'System', text: 'Welcome to your OpenShift Chat! ISRAEL THE KING' }
];

app.get('/api/messages', (req, res) => {
    res.json(messages);
});

app.post('/api/messages', (req, res) => {
    const { user, text } = req.body;
    if (user && text) {
        const newMessage = { id: messages.length + 1, user, text };
        messages.push(newMessage);
        res.status(201).json(newMessage);
    } else {
        res.status(400).json({ error: 'Missing user or text' });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});
