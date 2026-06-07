import type { ClientWsRequest, ClientWsResponse } from "@bhargav16exdd/cex";
import { wsClientInstance } from "../ws-hanlder/ws-client-manager.js";
import type WebSocket from "ws";


export const handleWsClientRequest = (request:ClientWsRequest, ws:WebSocket) => {

  if(request.type === "PING"){     
    const payload :ClientWsResponse = {
      type:"PONG",
      payload:{}
    }  
    ws.send(JSON.stringify(payload));
  }
  console.log(request.type)
  if(request.type === "SUBSCRIBE"){
    wsClientInstance.addClient(ws, request.payload.topic);
  }
}