# captions.py — captions ONCE, inside safe zone (bottom 18%, side margins 8%)
# Usage: python captions.py in.mp4 out.mp4 "Line one|0|3" "Line two|3|6"
import subprocess,sys
inp,out=sys.argv[1],sys.argv[2];draws=[]
for spec in sys.argv[3:]:
 text,a,b=spec.rsplit("|",2);text=text.replace("'","").replace(":","")
 draws.append(f"drawtext=text='{text}':fontsize=54:fontcolor=white:borderw=3:bordercolor=black:"
  f"x=(w-text_w)/2:y=h*0.80:enable='between(t,{a},{b})'")  # centred, safe zone
subprocess.run(["ffmpeg","-y","-i",inp,"-vf",",".join(draws),"-c:a","copy",out],check=True)
