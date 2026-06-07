import { createClient } from "redis";
import { wsClientInstance } from "../ws-hanlder/ws-client-manager.js";
import type { EngineWsMessage } from "@bhargav16exdd/cex";


const REDIS_URL = process.env.REDIS_URL || "";

const WS_BROADCAST_QUEUE = "ws-broadcast-queue";

const listnerClient = createClient({url:REDIS_URL}).on("err",(error)=>{
  console.log("ERROR WHILE CREATING LISTENER QUEUE");
})

export const connectRedis = async () => {
  await Promise.all([listnerClient.connect()]);
}

export const listenQueue = async () => {
  for(;;){
    const entity = await listnerClient.brPop(WS_BROADCAST_QUEUE, 5);
    if(!entity) continue;
    
    const parsedMessage = JSON.parse(entity.element) as EngineWsMessage;
  

    wsClientInstance.broadcast(parsedMessage);
  }
}
