import { WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server } from "socket.io";

@WebSocketGateway({ cors: { origin: "*" } })
export class NotificationsGateway {
  @WebSocketServer()
  server!: Server;

  broadcastAlert(payload: { severity: string; title: string; message: string }) {
    this.server.emit("business-alert", payload);
  }
}

