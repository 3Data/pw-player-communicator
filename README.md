# pw-player-communicator

Tool to achieve the easiest way of communication with the video frame.

- [Upgrading](#upgrading)
- [Installation](#installation)
- [Events](#events)
- [Methods](#methods)
- [On Demand](#on-demand)
- [Known Issues](#known-issues)
- [Integration examples](#integration-examples)

## Upgrading

From 1.x, follow both guides: first to 2.x, then to 3.x.

### From 1.x to 2.x

2.0 removed the tips from the communicator. To upgrade:

1. Update the package: `npm install @pw2016/pw-player-communicator@2`.
2. Remove the calls to `sendTip()` and `sendToy()`. Send tips and toys from your server with a `POST /brokers/tip` to the API, with your partner token in the `partner-token` header (keep it out of the browser):
   - `sendTip(amount)` becomes `type: "credits"` and `amount`;
   - `sendToy(amount)` becomes `type: "toy"` and `amount` (at least 2);
   - both also need the performer `id`, your `app`, and the user's `userid` and `nick`.

2.0 also added the `userCamStatus` event; listening to it is optional.

### From 2.x to 3.x

3.0 works only with brokers player v3, which runs the whole room in the `video-frame`. To upgrade:

1. Update the package: `npm install @pw2016/pw-player-communicator@3`.
2. Remove the `chat-frame` iframe from your page: every action now goes to the `video-frame`. If it's still there, the communicator warns in the console, as it does if the page has player v2.
3. Remove the calls to `pauseVideo()` and `stopVideo()`: they never had any effect.
4. Remove the listeners for `videoStop` and `videoError`: they're no longer emitted.

Everything else (events, the other methods and their arguments) works as in 2.x.

## Installation

### 0. Pre-requisites

You should have the video iframe the API returns already created on the DOM, with the attribute `name="video-frame"`. It needs the attribute `allow="camera;microphone;autoplay;fullscreen"` in order to allow the user to activate his camera in private and his camera and microphone in VIP.

Since 3.0 there is no chat iframe: the `video-frame` runs the whole room, chat included.

### 1. Include the library:

You can do this inyecting directly to window:

    <script src="path/to/lib.js"></script>
    <script src="path/to/your.js"></script>

Or if you're working with NPM / ES6:

    npm install --save @pw2016/pw-player-communicator
    ...
    import { Communicator } from "@pw2016/pw-player-communicator";

Maybe you are interested in the [Integration examples](#integration-examples).

### 2. Instance the communicator with the sessionToken in options object:

If you are inyecting into window:

    var communicator = new PWPlayer.Communicator({
      sessionToken: sessionToken
    });

Or if you're working with NPM / ES6:

    const communicator = new Communicator({
        sessionToken: "sessionToken"
    });

### 3. Destroy it when the room goes away

If the room's iframe goes away without reloading the page (e.g. client-side navigation in a single-page app), call `destroy()`: it stops listening to the player and removes every listener added with `on`. Create a new communicator, with the new `sessionToken`, for the next room.

    communicator.destroy();

## Events

### How to listen

    communicator.on("videoPlay", function(){
      console.log("video play in tester");
    });

### Available events

#### Video events

- videoPlay()
- videoOffline()

#### Chat events

- chatMessage(object: { nick, message })
- roomModeUpdate(string: roomMode)
- VIPRequestStatusUpdate(string: status)
- onOndemandStatusUpdate(string: status) - find detailed status list in black label documentation (not available yet in brokers player v3)

### Common events

- disconnected(string: reason)
- userCamStatus(string: status)

## Methods

### Video

- setVolume(float 0 ... 1: volume)
- setMuted(boolean: muted)
- destroyVideo()
- activateUserCam()
- deactivateUserCam()
- playVideo()

### Chat

- sendMessage(string: message)
- goToGroupChat()
- requestVIP()
- requestOnDemand() - not available yet in brokers player v3
- cancelOnDemand() - not available yet in brokers player v3

### Common

- destroy() - stops listening to the player and removes every listener (see [Installation](#3-destroy-it-when-the-room-goes-away)). Not to be confused with `destroyVideo()`, which asks the player to remove the video

- You have one example of the tester in the folder: examples/tester

## On Demand

Performers can active a feature that allows users to request their connection under user demand.

Performers with this feature enabled, have in their profile a flag `ondemand=1`.

If it is enabled, an end user can request the performer to start a room for them. These sessions will be VIP sessions (same price, same properties).

Complete flow is available in Black label documentation, the main flow is: ![](https://raw.githubusercontent.com/3Data/pw-player-communicator/c60238e503c61eb5c5b963572568a5cfbe983e2d/ondemand.png)

This flow is automatically executed by the player.

## Known issues

### Autoplay Audio not started

Some browser doesn't allow autoplay with sound. You can fix this with AudioContext and adding the permission autoplay in the iframe

You have one example in the folder: [examples/detectnoaudio](examples/detectnoaudio)

### Not video because Low Power Mode in iPhone

If you have the low power mode on in your iPhone, you can´t see the video because the phone is trying to keep the battery.

You can fix this with checking if you got the "videoPlay" event in the communicator after few seconds.

You have one example in the folder: [examples/lowpowermodeiphone](examples/lowpowermodeiphone)

## Integration examples

Currently we have an example of integration using [Next.js](https://nextjs.org/) using the _appRouter_.

Check out the [Next.js integration example](https://github.com/3Data/broker-nextjs).

For React, [`useCommunicator`](https://github.com/3Data/broker-nextjs/blob/main/src/shared/useCommunicator.js) creates the communicator with the room and destroys it when the room goes away.
