import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

let contentStore = {};
let clients = [];

// webhook request endpoint
app.get("/events", (req, res) => {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    res.write("event: connected\ndata: connected\n\n");

    clients.push(res);

    // Remove client when disconnected
    req.on("close", () => {
        clients = clients.filter(c => c !== res);
    });
});

// Webhook to update the content
app.post("/webhook/update", (req, res) => {
    const { key, value } = req.body;

    if (!key || value === undefined) {
        return res.status(400).json({ message: "Key and value are required" });
    }

    // Update the store
    contentStore[key] = value;

    // Push to all SSE listeners
    const update = JSON.stringify({ [key]: value });

    clients.forEach(client => {
        client.write(`event: update\ndata: ${update}\n\n`);
    });

    console.log("Updated:", contentStore);

    res.json({ message: "Content updated successfully!", data: contentStore });
});

app.get("/content", (req, res) => {
    res.json(contentStore);
});

app.listen(5000, () => console.log("Webhook running on http://localhost:5000"));