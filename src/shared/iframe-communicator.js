const isSSR = typeof window === "undefined";

// A frame of the partner's page by name, or null when it isn't there
const findFrame = (name) => {
  try {
    return window.top.frames[name] || null;
  } catch (e) {
    return null;
  }
};

// Read on the communicator's page when it's created: a communicator made before the
// iframes are on the DOM warns of nothing
const warnAboutFrames = () => {
  if (isSSR) return;
  const video = document.querySelector('iframe[name="video-frame"]');
  if (video && video.src.includes("/player/v2/")) {
    console.warn(
      "[pw-player-communicator] 3.x needs brokers player v3, and this page has v2: use 2.x",
    );
  } else if (document.querySelector('iframe[name="chat-frame"]')) {
    console.warn(
      '[pw-player-communicator] the player doesn\'t use "chat-frame" any more: remove it from the page',
    );
  }
};

const sendMessageToVideo = (message) => {
  if (isSSR) return;
  const frame = findFrame("video-frame");
  if (!frame) {
    console.warn('[pw-player-communicator] iframe "video-frame" not found');
    return;
  }
  frame.postMessage(message, "*");
};

export { sendMessageToVideo, warnAboutFrames };
