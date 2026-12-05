#!/bin/sh
set -eu

if [ "$#" -ne 1 ]; then
  printf 'Usage: %s /path/to/secret-art.zip\n' "$0" >&2
  exit 2
fi
archive=$1
root=$(CDPATH='' cd -- "$(dirname -- "$0")/.." && pwd)
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT

if unzip -Z1 "$archive" '02_seacret art/*.png' >/dev/null 2>&1; then
  directory='02_seacret art'
  sho='065633fc-5bc5-49a0-9378-b765d1120d63'
  if ! unzip -Z1 "$archive" "$directory/$sho.png" >/dev/null 2>&1; then
    sho='f6335082-40b6-45ab-92b1-1c9324a6268d'
  fi
  entries="midori:12ba6fd7-86bd-4180-8ddf-98b883e04890
    dai:aed24d5e-a6ce-4fb0-b5a5-76255ade60a8
    kotobuki:cd6d01c1-2acc-4b14-a52b-fd26d198cd28
    sho:$sho
    tsukumo:563d7401-799c-4c2a-832c-c29bbedac3ea
    hiiro:fbcac211-43c4-46da-9d16-b40c9c266317
    gaku:f26ef5ee-1e45-4e66-b024-97cdfccc8c85"
else
  directory='seacret1'
  entries='midori:seacret_midori dai:seacret_dai kotobuki:seacret_kotobuki sho:seacret_sho tsukumo:seacret_tukumo hiiro:seacret_hiiro gaku:secret_gaku'
fi

for pair in $entries; do
  name=${pair%%:*}
  entry=${pair#*:}
  unzip -p "$archive" "$directory/$entry.png" >"$scratch/$name.png"
  magick "$scratch/$name.png" -strip -quality 88 "$scratch/$name.webp"
done

mkdir -p "$root/images/secret-art"
for image in "$scratch"/*.webp; do
  chmod 644 "$image"
  cp "$image" "$root/images/secret-art/"
done
