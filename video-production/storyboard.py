# storyboard.py — extract stills first, check before full render
# Usage: python storyboard.py demo.mp4 stills/  (one frame every 2s + contact sheet)
import subprocess,sys,os
vid,out=sys.argv[1],sys.argv[2];os.makedirs(out,exist_ok=True)
subprocess.run(["ffmpeg","-y","-i",vid,"-vf","fps=1/2,scale=270:480",f"{out}/still-%03d.jpg"],check=True)
subprocess.run(["ffmpeg","-y","-i",vid,"-vf","fps=1/2,scale=270:480,tile=5x4",f"{out}/sheet.jpg"],check=True)
print("Check sheet.jpg: empty scenes? captions cut? faces clear? hero same?")
