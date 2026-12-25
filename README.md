# Soundpad Keys

A Stream Dock plugin by Crz4k (made for the Ajazz AKP03E) to play and stop [Soundpad](https://www.leppsoft.com/soundpad/en/) sounds from your keys. Windows only.

## What you need

- Soundpad, with your sounds added to it
- The Stream Dock software
- [Node.js](https://nodejs.org/)

## Install

1. On this page, click **Code → Download ZIP**, then unzip it.
2. Quit the Stream Dock app using Task Manager.
3. Press Win+R, enter `%APPDATA%\HotSpot\StreamDock\plugins` and copy the `com.custom.soundpad.sdPlugin` folder there.
4. Open the copied folder, click the address bar, type `cmd` and press Enter. Run `npm install`.
5. Start Soundpad, then start Stream Dock.

## Use

- **Play Sound:** drag it onto a key, then pick a sound from the list. Press **Reload list** if you added new sounds.
- **Stop Sound:** drag it onto another key to stop playback.

## Problems

| Problem | What to do |
| --- | --- |
| The actions don't appear | Check the folder is directly inside `plugins`, run `npm install` in it, and restart Stream Dock. |
| "Cannot reach Soundpad" | Start Soundpad and press **Reload list**. |
| "No sounds found" | Add sounds to Soundpad, then press **Reload list**. |
| Warning icon on a key | Pick a sound for that key and check Soundpad is running. |
| A key plays the wrong sound | Keys remember the sound's number. Pick it again after reordering or deleting sounds. |
