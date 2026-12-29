#!/usr/bin/env python3
"""Original frame-check helper: extract contact sheet frames for visual QA.
Usage: python3 frame-check.py input.mp4 output.jpg [fps_interval_seconds]
Requires ffmpeg on PATH. Does not download anything.
"""
import subprocess, sys
src, out = sys.argv[1], sys.argv[2]
interval = sys.argv[3] if len(sys.argv) > 3 else "3"
vf = f"fps=1/{interval},scale=270:480,tile=5x3:margin=4:padding=4"
subprocess.run(["ffmpeg","-y","-v","error","-i",src,"-vf",vf,"-frames:v","1",out], check=True)
print(out)
