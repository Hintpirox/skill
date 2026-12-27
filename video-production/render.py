# render.py — render frames+audio to 1080x1920 highest quality
# Usage: python render.py frames/%04d.png voice.wav out.mp4 [fps]
import subprocess,sys
frames,audio,out=sys.argv[1],sys.argv[2],sys.argv[3];fps=sys.argv[4] if len(sys.argv)>4 else "30"
subprocess.run(["ffmpeg","-y","-framerate",fps,"-i",frames,"-i",audio,
 "-vf","scale=1080:1920","-c:v","libx264","-crf","16","-pix_fmt","yuv420p",
 "-c:a","aac","-b:a","192k","-shortest",out],check=True)
