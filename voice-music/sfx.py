# sfx.py — rain / thunder / heartbeat / crackly radio help voice bed
# Usage: python sfx.py rain|thunder|heartbeat|crackle out.wav seconds
import subprocess,sys
kind,out,sec=sys.argv[1],sys.argv[2],sys.argv[3] if len(sys.argv)>3 else "5"
src={"rain":"anoisesrc=color=pink:amplitude=0.25",
 "thunder":"anoisesrc=color=brown:amplitude=0.9",
 "heartbeat":"sine=frequency=55",
 "crackle":"anoisesrc=color=white:amplitude=0.08"}[kind]
filt={"rain":"lowpass=f=1800","thunder":"lowpass=f=220,afade=t=out:st=1.5:d=2",
 "heartbeat":"tremolo=f=1.1:d=0.9,volume=0.8","crackle":"highpass=f=1500"}[kind]
subprocess.run(["ffmpeg","-y","-f","lavfi","-i",f"{src}:d={sec}","-af",filt,out],check=True)
