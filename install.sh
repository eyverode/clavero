#!/usr/bin/env bash
# Builds Clavero's Rust parts and registers the local file reader with Chrome (current user only).
set -euo pipefail
root="$(cd "$(dirname "$0")" && pwd)"
export PATH="$HOME/.cargo/bin:$PATH"
name=top.eyver.hush
bin="$HOME/.local/share/hush/hush-host"

if command -v cargo >/dev/null; then
  (cd "$root/rust" && cargo build --release -q -p hush-host && RUSTFLAGS="--remap-path-prefix=$HOME=/src" cargo build --release -q -p hush-core --target wasm32-unknown-unknown)
  cp "$root/rust/target/wasm32-unknown-unknown/release/hush_core.wasm" "$root/extension/lib/core.wasm"
else
  echo "Falta cargo (Rust): https://rustup.rs" >&2; exit 1
fi
install -Dm755 "$root/rust/target/release/hush-host" "$bin"

# The id comes from the public key in the manifest, so it is the same on every computer.
key=$(sed -n 's/.*"key": *"\([^"]*\)".*/\1/p' "$root/extension/manifest.json")
id=$(printf %s "$key" | base64 -d | sha256sum | cut -c1-32 | tr 0-9a-f a-p)
case "$(uname)" in Darwin) base="$HOME/Library/Application Support"; set -- "Google/Chrome" Chromium "BraveSoftware/Brave-Browser" "Microsoft Edge";;
  *) base="$HOME/.config"; set -- google-chrome chromium "BraveSoftware/Brave-Browser" microsoft-edge;; esac
for b in "$@"; do
  [ -d "$base/$b" ] || continue
  mkdir -p "$base/$b/NativeMessagingHosts"
  printf '{"name":"%s","description":"Clavero","path":"%s","type":"stdio","allowed_origins":["chrome-extension://%s/"]}\n' \
    "$name" "$bin" "$id" > "$base/$b/NativeMessagingHosts/$name.json"
  echo "Registrado en $b"
done
echo "Listo. En chrome://extensions activa el modo desarrollador y carga: $root/extension"
