#!/usr/bin/env bash
# Encode Ordinary Man Ep01: 12 fps frames -> 24 fps MP4, VO+music mix (loudness-normalised), Turkish subtitles.
# Usage: ./encode.sh [out_dir]   (frames in out/frames, audio from audio/make_audio.py)
set -euo pipefail
cd "$(dirname "$0")"
OUT=${1:-out/final}; mkdir -p "$OUT"
python3 audio/make_audio.py
STYLE="FontName=DejaVu Sans,FontSize=15,Bold=1,PrimaryColour=&H00DCEBF3,OutlineColour=&H00151A23,BorderStyle=1,Outline=2.2,Shadow=0,MarginV=34"
AUD="-af loudnorm=I=-16:TP=-1.5:LRA=11 -c:a aac -b:a 192k -ar 48000"
# 1) English audio, Turkish subtitles burned in (the main deliverable)
ffmpeg -v error -y -framerate 12 -i out/frames/f%05d.jpg -i audio/mix.wav \
  -vf "subtitles=subs/ep01_tr.srt:force_style='$STYLE'" -r 24 -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
  $AUD -shortest -movflags +faststart "$OUT/ordinary_man_ep01_truva_EN_TRsub.mp4"
# 2) Clean picture with both subtitle tracks as selectable soft subs (TR default)
ffmpeg -v error -y -framerate 12 -i out/frames/f%05d.jpg -i audio/mix.wav -i subs/ep01_tr.srt -i subs/ep01_en.srt \
  -map 0:v -map 1:a -map 2 -map 3 -r 24 -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p $AUD -c:s mov_text \
  -metadata:s:s:0 language=tur -metadata:s:s:1 language=eng -disposition:s:0 default -shortest -movflags +faststart \
  "$OUT/ordinary_man_ep01_truva_EN_softsubs.mp4"
ls -la "$OUT"
