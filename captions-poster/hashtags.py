# hashtags.py — caption builder: hook, part, comment question, tags
def caption(title,part,question,tags):
 return (f"{title} 🤫\nPart {part} — Follow for Part {part+1} 👇\n"
  f"Comment: {question}\n\n"+" ".join("#"+t for t in tags))
TAGS=["roblox","robloxstories","inthisTown","animation","mystery","suspense","viral","fyp","reels","shorts","storytime","cliffhanger"]
if __name__=="__main__":print(caption("In this town, everybody lies",1,"What's the biggest lie you've told?",TAGS))
