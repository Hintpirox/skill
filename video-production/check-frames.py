# check-frames.py — probe video: size, duration, audio, black frames
# Usage: python check-frames.py video.mp4
import subprocess,sys,json
f=sys.argv[1]
r=subprocess.run(["ffprobe","-v","quiet","-print_format","json","-show_streams","-show_format",f],
 capture_output=True,text=True)
d=json.loads(r.stdout);v=[s for s in d["streams"] if s["codec_type"]=="video"][0]
print(f"{v['width']}x{v['height']} duration={float(d['format']['duration']):.1f}s audio={any(s['codec_type']=='audio' for s in d['streams'])}")
b=subprocess.run(["ffmpeg","-i",f,"-vf","blackdetect=d=0.4:pix_th=0.05","-f","null","-"],
 capture_output=True,text=True)
print("BLACK:",[l for l in b.stderr.splitlines() if "black_start" in l] or "none")
