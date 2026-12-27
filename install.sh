#!/bin/bash

# Registers the native messaging host for Google Chrome. Run it again after
# moving this directory, because Chrome needs the absolute path.

set -euo pipefail

name=com.alexzeitler.omarchy_webapp_links
# Derived from "key" in extension/manifest.json, so it is the same everywhere.
extension_id=egjdapknikhbpdklbhjdiknficimbamn

root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
target_dir="${XDG_CONFIG_HOME:-$HOME/.config}/google-chrome/NativeMessagingHosts"

mkdir -p "$target_dir"
jq -n --arg name "$name" --arg path "$root/native-host/omarchy-webapp-links-host" \
  --arg origin "chrome-extension://$extension_id/" '{
    name: $name,
    description: "Opens links as Omarchy web apps",
    path: $path,
    type: "stdio",
    allowed_origins: [$origin]
  }' >"$target_dir/$name.json"

echo "Registered $target_dir/$name.json"
echo "Now load $root/extension in chrome://extensions, once per Chrome profile."
