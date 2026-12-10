# Changelog

## [2.0.0] - 2024-04-24

### New events

New event to expose the user cam status:

- userCamStatus(string: status)

### Removed methods

The next methods are no longer available. Sending tips or toys now should be done throug api request.

- sendTip(int: amount)
- sendToy(int: amount)

## [2.0.3] - 2026-03-04

New event and methods for onDemand

### New methods:

- requestOnDemand
- cancelOnDemand

### New event to expose the onDemand request status:

- onOndemandStatusUpdate(string: status)

## [3.0.0] - 2026-12-09

See the upgrade guides in the README (from 1.x, follow both).

### Changed

- Works only with brokers player v3. Every action goes to the `video-frame`, chat actions included (`sendMessage`, `goToGroupChat`, `requestVIP`, `requestOnDemand`, `cancelOnDemand`): there is no `chat-frame` any more. To go back to player v2, go back to communicator 2.x.
- A missing `video-frame` no longer throws (`Cannot read properties of undefined`): the call is skipped with a console warning.
- Creating the communicator warns in the console when the page has brokers player v2 (3.x needs v3), or when it still has a `chat-frame`.

### Removed methods

They never had any effect:

- pauseVideo()
- stopVideo()

### Removed events

No player emits them any more:

- videoStop()
- videoError()

## [3.1.0] - 2026-12-10

### New methods

- destroy(): stops listening to the player (the `window` message listener) and removes every listener added with `on`. Call it when the room goes away without reloading the page, then create a new communicator for the next room.
