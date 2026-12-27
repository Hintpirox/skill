# one-word-captions.py — ONE word at a time, centre frame, pop-in.
# Phone-trap style: bold white word, thick black outline, ~55% height,
# word changes exactly on the spoken word. Never two lines, never bottom bar.
# Usage: python one-word-captions.py in.mp4 out.mp4 words.txt
# words.txt: one "word start end" per line (seconds), e.g. from whisper word timings
import subprocess, sys

inp, out, words_file = sys.argv[1], sys.argv[2], sys.argv[3]
draws = []
for line in open(words_file, encoding="utf-8"):
    parts = line.strip().rsplit(" ", 2)
    if len(parts) != 3:
        continue
    word, a, b = parts
    word = word.replace("'", "").replace(":", "").replace("\\", "")
    if not word:
        continue
    # pop: fontsize eases 118 -> 104 in first 0.08s of the word
    size = f"if(lt(t-{a}\\,0.08)\\,118-14*((t-{a})/0.08)\\,104)"
    draws.append(
        f"drawtext=text='{word}':fontsize='{size}':fontcolor=white:"
        f"borderw=7:bordercolor=black:"
        f"x=(w-text_w)/2:y=h*0.55-text_h/2:enable='between(t,{a},{b})'"
    )
if not draws:
    raise SystemExit("no words parsed")
subprocess.run(
    ["ffmpeg", "-y", "-i", inp, "-vf", ",".join(draws),
     "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "copy", out],
    check=True,
)
# Rules: lowercase words read faster; keep numbers as digits (9000);
# emphasised words (gone / screen / tomorrow) can be yellow #FFD83D, max 3/video.
