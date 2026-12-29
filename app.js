const $ = (id) => document.getElementById(id);
const stopWords = new Set(("a an the and or but if then than of to in on for with from by at as is are was were be been being this that these those it its your you we our their they them he she his her i me my us can could should would will may might must have has had do does did not no yes about into over under between during through up down out more most very also such including using use used role job work team company position responsibilities requirement requirements preferred experience years year").split(" "));
const aliases = new Map([
  ["js","javascript"],["ts","typescript"],["node","node.js"],["reactjs","react"],["nextjs","next.js"],
  ["ms excel","excel"],["powerbi","power bi"],["problem-solving","problem solving"],["communication skills","communication"]
]);
function normalize(text){return text.toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9.+#\s-]/g," ").replace(/\s+/g," ").trim()}
function terms(text){
  const clean=normalize(text), words=clean.split(" ").filter(w=>w.length>2&&!stopWords.has(w)&&!/^\d+$/.test(w));
  const unique=new Set(words);
  for(const [a,b] of aliases){if(clean.includes(a))unique.add(b)}
  return unique;
}
function renderChips(target,items,missing=false){
  const el=$(target);el.replaceChildren();
  if(!items.length){const p=document.createElement("p");p.className="empty";p.textContent="No keywords to show.";el.append(p);return}
  items.forEach(word=>{const span=document.createElement("span");span.className="chip"+(missing?" missing":"");span.textContent=word;el.append(span)});
}
function updateCount(id,countId){$(countId).textContent=$(id).value.length.toLocaleString()+" characters"}
["resume","job"].forEach(id=>$(id).addEventListener("input",()=>updateCount(id,id+"-count")));
$("clear-resume").addEventListener("click",()=>{$("resume").value="";updateCount("resume","resume-count")});
$("clear-job").addEventListener("click",()=>{$("job").value="";updateCount("job","job-count")});
$("reset").addEventListener("click",()=>{$("results").hidden=true;$("resume").focus()});
$("analyze").addEventListener("click",()=>{
  const resume=$("resume").value.trim(),job=$("job").value.trim();
  if(!resume||!job){alert("Please paste both your resume and the job description before analyzing.");return}
  const resumeTerms=terms(resume),jobTerms=terms(job);
  const matched=[...jobTerms].filter(w=>resumeTerms.has(w)).sort();
  const missing=[...jobTerms].filter(w=>!resumeTerms.has(w)).sort();
  const score=jobTerms.size?Math.round(matched.length/jobTerms.size*100):0;
  $("score").textContent=score+"%";
  $("score-ring").style.setProperty("--progress",score+"%");
  $("matched-count").textContent=matched.length;
  $("missing-count").textContent=missing.length;
  renderChips("matched",matched);
  renderChips("missing",missing,true);
  $("result-heading").textContent=score>=70?"Strong keyword overlap":score>=40?"A useful starting point":"Room to tailor your resume";
  $("result-summary").textContent=`We found ${matched.length} matching terms out of ${jobTerms.size} distinct job-description keywords. Review the gaps and update your resume with relevant, truthful examples.`;
  $("tip").textContent=missing.length?`Review these ${missing.length} potential gaps. Add a term only if it accurately reflects your experience, and support it with a concrete example or result.`:"Good coverage. Check that your resume demonstrates each relevant skill with specific examples and measurable outcomes.";
  $("results").hidden=false;
  $("results").scrollIntoView({behavior:"smooth",block:"start"});
});
