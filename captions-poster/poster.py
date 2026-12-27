# poster.py — big title cover 1080x1920 from a frame
# Usage: python poster.py frame.jpg "I AM YOUR......." "PART 1" cover.jpg
import subprocess,sys
img,title,part,out=sys.argv[1:5]
vf=(f"scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,"
 f"drawtext=text='{title}':fontsize=110:fontcolor=white:borderw=6:bordercolor=black:x=(w-text_w)/2:y=h*0.10,"
 f"drawtext=text='{part}':fontsize=72:fontcolor=yellow:borderw=5:bordercolor=black:x=(w-text_w)/2:y=h*0.20")
subprocess.run(["ffmpeg","-y","-i",img,"-vf",vf,out],check=True)
