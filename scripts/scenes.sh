#!/bin/zsh
# Makes the silent scene at the top of the hackers page (raw clip from Pexels: free for commercial use, no credit needed).
# It plays once and holds on the last frame. Run: scripts/scenes.sh <clip 8862328.mp4>
set -e
cd ${0:h}/../public/scenes
dusk="eq=contrast=1.1:brightness=-0.03:saturation=0.7,curves=all='0/0 0.10/0.03 0.5/0.47 1/0.92'"
ffmpeg -v error -y -ss 0.3 -i "$1" -vf "fps=24,scale=900:1600:force_original_aspect_ratio=increase,crop=900:1600,$dusk,noise=c0s=3:c0f=t" -crf 29 -an -c:v libx264 -pix_fmt yuv420p -preset slow -x264-params aq-mode=3 -movflags +faststart window.mp4
ffmpeg -v error -y -i window.mp4 -frames:v 1 window.png
node -e "require('sharp')('window.png').webp({quality:72}).toFile('window.webp').then(()=>require('fs').unlinkSync('window.png'))"
