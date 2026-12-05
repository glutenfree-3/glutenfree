#!/bin/sh
set -eu

if [ "$#" -ne 1 ]; then
  printf 'Usage: %s /path/to/seacret1.zip\n' "$0" >&2
  exit 2
fi
archive=$1
root=$(CDPATH='' cd -- "$(dirname -- "$0")/.." && pwd)
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT

for pair in midori:seacret_midori dai:seacret_dai kotobuki:seacret_kotobuki sho:seacret_sho tsukumo:seacret_tukumo hiiro:seacret_hiiro gaku:secret_gaku; do
  name=${pair%%:*}
  entry=${pair#*:}
  unzip -p "$archive" "seacret1/$entry.png" >"$scratch/$name.png"
  magick "$scratch/$name.png" -strip -quality 88 "$scratch/$name.webp"
done

mkdir -p "$root/images/secret-art"
for image in "$scratch"/*.webp; do
  chmod 644 "$image"
  cp "$image" "$root/images/secret-art/"
done
