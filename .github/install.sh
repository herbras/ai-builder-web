#!/usr/bin/env bash
# Install dependensi di CI, dengan percobaan ulang.
#
# Kenapa tidak `bun install --frozen-lockfile` langsung: dua run pertama repo
# ini gagal dengan pesan yang sama persis,
#
#     error: Fail extracting tarball for "wrangler"
#
# sementara run lain dengan lockfile identik berhasil. Jadi bukan lockfile atau
# jaringan yang putus total, tapi ekstraksi tarball wrangler yang sesekali
# gagal di runner. Wrangler paket besar dengan binary per-platform, dan
# unduhan yang terpotong menghasilkan arsip rusak.
#
# Yang penting: sebelum mencoba lagi, buang node_modules DAN cache bun. Kalau
# arsip rusaknya tersimpan di cache, mengulang tanpa membersihkan cuma
# menghasilkan kegagalan yang sama berkali-kali.
#
# --frozen-lockfile tetap dipakai supaya CI gagal kalau bun.lock tidak cocok
# dengan package.json, bukan diam-diam menginstal versi lain dari lokal.

set -uo pipefail

PERCOBAAN=3

for i in $(seq 1 "$PERCOBAAN"); do
  if bun install --frozen-lockfile; then
    echo "[install] berhasil di percobaan ke-$i"
    exit 0
  fi

  if [ "$i" -lt "$PERCOBAAN" ]; then
    echo "[install] gagal di percobaan ke-$i, bersihkan lalu ulang"
    rm -rf node_modules
    bun pm cache rm || true
    sleep $((i * 10))
  fi
done

echo "[install] gagal setelah $PERCOBAAN percobaan"
exit 1
