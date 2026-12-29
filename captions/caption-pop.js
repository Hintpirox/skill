// Original caption timing: split line into words, highlight by voice time.
export function captionWords(line){
  return line.trim().split(/\s+/).filter(Boolean); // preserves single spaces, no joined words
}
export function activeWordIndex(words, start, end, now){
  if(now<start) return -1;
  const p=Math.min(1,(now-start)/Math.max(0.01,end-start));
  return Math.min(words.length-1, Math.floor(p*words.length));
}
export function renderCaption(line, active){
  return captionWords(line).map((w,i)=> i===active ? `[${w}]` : w).join(' ');
}
