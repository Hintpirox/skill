# assemble.py — join scene clips + voice + music, captions once, loudness normal
# Usage: python assemble.py out.mp4 voice.wav scene1.mp4 scene2.mp4 ...
import subprocess,sys
out,voice,scenes=sys.argv[1],sys.argv[2],sys.argv[3:]
open("/tmp/list.txt","w").write("\n".join(f"file '{s}'" for s in scenes))
subprocess.run(["ffmpeg","-y","-f","concat","-safe","0","-i","/tmp/list.txt","-i",voice,
 "-map","0:v","-map","1:a","-vf","scale=1080:1920","-af","loudnorm=I=-14",
 "-c:v","libx264","-crf","16","-c:a","aac","-shortest",out],check=True)
