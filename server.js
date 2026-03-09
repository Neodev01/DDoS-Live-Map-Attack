const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.static("public"));

function randomCoord() {
    return {
        lat: (Math.random() * 180) - 90,
        lng: (Math.random() * 360) - 180
    }
}

function generateAttack() {

    const source = randomCoord();
    const target = randomCoord();

    return {
        source,
        target,
        type: ["DDoS", "Botnet", "Malware", "Port Scan"][Math.floor(Math.random() * 4)]
    }
}

setInterval(() => {

    const attack = generateAttack();

    wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(attack));
        }
    });
}, 1500);

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});