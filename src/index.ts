import dotenv from "dotenv"
import WebSocket, { WebSocketServer } from "ws"
import { wsClientInstance } from "./ws-hanlder/ws-client-manager.js";
import { connectRedis, listenQueue } from "./queue/queue-handler.js";
import type { ClientWsRequest } from "@bhargav16exdd/cex";
import { handleWsClientRequest } from "./utils/utils.js";

dotenv.config();

const PORT = process.env.PORT || ""

//WEB SOCKET SERVER INSTANCE DECLARTION
export const websocketServerInstance = new WebSocketServer({port:Number(PORT)});

/*
  WS CONNECTION LISTENER, BASED ON CONNECTION AND PAYLOAD PEFORMS DUE ACTION
*/
websocketServerInstance.on("connection", (ws:WebSocket)=>{
  ws.on("message", (RawData) => {
    const formatRequest = JSON.parse(RawData.toString()) as ClientWsRequest;
    handleWsClientRequest(formatRequest, ws);
  });
})

console.log("WS SERVER RUNNING ON PORT", PORT);
connectRedis();
listenQueue();




