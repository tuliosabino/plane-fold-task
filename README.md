# Plane: fold task

A Chrome extension that folds the **description** and the **activity** of a Plane task by default, so a task opens short. It works on the full task page and on the side drawer. Click the "Description" or "Activity" bar to open a block.

The toolbar popup has three switches: Enabled, Fold description and Fold activity.

## Install

1. Download or clone this repo.
2. Copy `config.example.json` to `config.json` and set `planeUrl` to your Plane address (for example `https://plane.example.com`). This file stays out of git.
3. Run `python3 build.py`. It generates `manifest.json` (also out of git) with your address.
4. Open `chrome://extensions` and turn on **Developer mode**.
5. Click **Load unpacked** and pick the repo folder.
6. Reload any open Plane tab.

To change the address later, edit `config.json`, run `python3 build.py` again and reload the extension.

## License

Public domain ([Unlicense](LICENSE)): do whatever you want with it.
