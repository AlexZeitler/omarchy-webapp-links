# omarchy-webapp-links

A Chrome extension for [Omarchy](https://omarchy.org) web apps. Links that would
leave the web app window for a full browser window open in another web app window
instead.

## What it does

In a web app window, for links to the **same host** as the current page:

| Click | Result |
|---|---|
| `Ctrl` + click | new web app window |
| Click on a link with `target="_blank"` | new web app window |
| Any other click | unchanged |

The new window uses the same Chrome profile. Links to other hosts and ordinary
browser windows are not affected.

## Limitations

- Middle click still opens a full browser window.
- Only the exact host counts as the same. A link from `github.com` to
  `gist.github.com` opens in the browser.

## Requirements

- Omarchy with Hyprland
- Google Chrome
- `jq`

## Install

1. Clone this repository to a place where it can stay.
2. Register the native messaging host:

   ```bash
   ./install.sh
   ```

3. Open `chrome://extensions` and turn on "Developer mode".
4. Click "Load unpacked" and select the `extension` directory.
5. Repeat steps 3 and 4 in every Chrome profile you use for web apps.
6. Reload web app windows that are already open.

Run `./install.sh` again after moving the directory.

## How it works

The extension cannot open a web app window itself. It passes the URL to a small
native messaging host, which runs `omarchy-launch-webapp`. The host reads the
Chrome profile from the class of the focused window, for example
`chrome-github.com__-Profile_2`.

If the host does not answer, the link opens in a normal tab.

## Permissions

The extension runs on all sites, because any site can be a web app. It reads
only the link you click and sends nothing over the network. The host accepts
only `http` and `https` URLs and only messages from this extension.

## Uninstall

Remove the extension in `chrome://extensions`, then delete
`~/.config/google-chrome/NativeMessagingHosts/com.alexzeitler.omarchy_webapp_links.json`.
