const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 8080 });

console.log("WebSocket server running on ws:localhost:8080");

wss.on("connection", (ws, req) => {
  console.log("Client Connected");
  const token = req.headers["authorization"];
  console.log("Auth header:", token);
  ws.send(
    JSON.stringify({
      type: "WELCOME",
      message: "Connected to WebSocket server",
    }),
  );

  ws.on("message", (data) => {
    try {
      const message = JSON.parse(data.toString());
      console.log("Received:", message);

      ws.send(JSON.stringify(message)); // Updated to stringify the object
    } catch (e) {
      console.error("Error parsing message:", e.toString());
    }
  });

  ws.on("close", () => {
    console.log("Client Disconnected");
  });
});

setInterval(() => {
  wss.clients.forEach((ws) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.ping();
    }
  });
}, 30000);
