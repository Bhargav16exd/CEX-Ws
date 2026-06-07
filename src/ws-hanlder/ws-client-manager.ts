import type { EngineWsMessage } from "@bhargav16exdd/cex";
import type WebSocket from "ws";

class WsClient {

  //init declarations
  private static instance: WsClient;
  private consumerGroup: Map<string,WebSocket[]>;

  constructor(){
    this.consumerGroup = new Map()
  }

  static GetWsClientInstance():WsClient{
    if (!WsClient.instance) WsClient.instance = new WsClient();
    return WsClient.instance
  }

  //methods
  addClient(client: WebSocket, topic:string){
    const clients = this.consumerGroup.get(topic)
    if(!clients){
      this.consumerGroup.set(topic, [client]);
      return
    }
    clients.push(client)
    this.consumerGroup.set(topic, clients);
  }
  
  broadcast(data:EngineWsMessage) {

    console.log("Data",data)

    const clients = this.consumerGroup.get(data.topic);

    if(!clients || clients?.length == 0) return

    clients.forEach((client)=>{
      client.send(JSON.stringify({
        type: "DEPTH",
        payload:data
      }))
    })
  }
}

export const wsClientInstance = WsClient.GetWsClientInstance();