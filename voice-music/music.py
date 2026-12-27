# music.py — soft piano bed under voice, silence before twist
# Usage: python music.py voice.wav out.wav [twist_second]
import subprocess,sys
voice,out=sys.argv[1],sys.argv[2];twist=float(sys.argv[3]) if len(sys.argv)>3 else 999
# gentle sine-piano chord bed, low volume, ducked; mute 1s before twist
bed=f"aevalsrc='0.12*sin(2*PI*261*t)+0.10*sin(2*PI*329*t)+0.08*sin(2*PI*392*t)':d=120"
mute=f"volume=enable='between(t,{twist-1},{twist})':volume=0"
subprocess.run(["ffmpeg","-y","-i",voice,"-f","lavfi","-i",bed,"-filter_complex",
 f"[1:a]{mute},volume=0.35[bed];[0:a][bed]amix=inputs=2:duration=first",out],check=True)
