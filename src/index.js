import { EventEmitter } from "events";
import {
  sendMessageToVideo,
  warnAboutFrames,
} from "./shared/iframe-communicator";

class Communicator extends EventEmitter {
  constructor({ sessionToken }) {
    super();

    if (typeof window === "undefined") {
      return;
    }

    window.addEventListener("message", this.onMessageReceived);
    this.sessionToken = sessionToken;
    warnAboutFrames();
  }

  // Stops listening to the player and drops every listener added with `on`. For when the
  // room goes away without reloading the page (e.g. client-side navigation)
  destroy = () => {
    if (typeof window !== "undefined") {
      window.removeEventListener("message", this.onMessageReceived);
    }
    this.removeAllListeners();
  };

  onMessageReceived = (e) => {
    switch (e.data.type) {
      // Video events:
      case "onVideoPlay":
        this.emit("videoPlay");
        break;
      case "onVideoOffline":
        this.emit("videoOffline");
        break;
      // Chat events:
      case "onChatMessage":
        this.emit("chatMessage", e.data.data);
        break;
      case "onRoomModeUpdate":
        this.emit("roomModeUpdate", e.data.roomMode);
        break;
      case "onVIPRequestStatusUpdate":
        this.emit("VIPRequestStatusUpdate", e.data.status);
        break;
      // Common events:
      case "onDisconnected":
        this.emit("disconnected", e.data.reason);
        break;
      case "onUserCamStatus":
        this.emit("userCamStatus", e.data.status);
        break;
      case "onOndemandStatusUpdate":
        this.emit("onOndemandStatusUpdate", e.data.status);
        break;
    }
  };

  // Video actions:

  setVolume = (value) => {
    if (value >= 0 && value <= 1) {
      sendMessageToVideo({
        type: "setVolume",
        sessionToken: this.sessionToken,
        value: value,
      });
    }
  };

  setMuted = (value) => {
    if (typeof value === "boolean") {
      sendMessageToVideo({
        type: "setMuted",
        sessionToken: this.sessionToken,
        value: value,
      });
    }
  };

  activateUserCam = () =>
    sendMessageToVideo({
      type: "activateUserCam",
      sessionToken: this.sessionToken,
    });

  deactivateUserCam = () =>
    sendMessageToVideo({
      type: "deactivateUserCam",
      sessionToken: this.sessionToken,
    });

  destroyVideo = () =>
    sendMessageToVideo({
      type: "destroyVideo",
      sessionToken: this.sessionToken,
    });

  playVideo = () =>
    sendMessageToVideo({ type: "playVideo", sessionToken: this.sessionToken });

  // Chat actions:

  goToGroupChat = () =>
    sendMessageToVideo({
      type: "goToPrivate",
      sessionToken: this.sessionToken,
    });

  requestVIP = () =>
    sendMessageToVideo({ type: "requestVIP", sessionToken: this.sessionToken });

  requestOnDemand = () =>
    sendMessageToVideo({
      type: "requestOnDemand",
      sessionToken: this.sessionToken,
    });

  cancelOnDemand = () =>
    sendMessageToVideo({
      type: "cancelOnDemand",
      sessionToken: this.sessionToken,
    });

  sendMessage = (message) =>
    sendMessageToVideo({
      type: "externalMessage",
      value: message,
      sessionToken: this.sessionToken,
    });
}

export { Communicator };
