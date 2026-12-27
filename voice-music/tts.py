# tts.py — Piper emotional lines: hook high, suspense low/slow, whisper end
# Usage: python tts.py "line" out.wav slow|normal|whisper
import subprocess,sys
text,out,mode=sys.argv[1],sys.argv[2],(sys.argv[3] if len(sys.argv)>3 else "normal")
speed={"slow":"1.35","normal":"1.0","whisper":"1.5","hook":"0.85"}[mode]  # length-scale
subprocess.run(["piper","--model","en_US-lessac-medium.onnx","--length-scale",speed,"--output_file",out],
 input=text.encode(),check=True)
if mode=="whisper":  # quieter + softer
 subprocess.run(["ffmpeg","-y","-i",out,"-af","volume=0.45,lowpass=f=3200",out+".w.wav"],check=True)
