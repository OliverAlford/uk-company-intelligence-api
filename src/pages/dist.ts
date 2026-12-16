// Shared concern-distribution widget for bulk, compare and watchlist tools.
// Text-first (counts and labels), colour second. Rows can be filtered by concern.

export const DIST_CSS = `
.dist{margin:0 0 14px}.dist[hidden]{display:none}
.dist-bar{display:flex;height:14px;border-radius:7px;overflow:hidden;background:#e2e8f0;gap:2px}
.dist-bar span{display:block;min-width:4px}
.dist-legend{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.dist-legend button{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:6px 12px;border:1px solid var(--line);border-radius:999px;background:#fff;color:var(--ink);font-weight:600;font-size:14px;cursor:pointer}
.dist-legend button[aria-pressed="true"]{border-color:var(--brand);box-shadow:0 0 0 2px #bfdbfe}
.dist-legend i{width:12px;height:12px;border-radius:3px;display:inline-block}
.dist-note{font-size:14px;color:var(--muted);margin:8px 0 0}
`;

export const DIST_FN = `
const DIST_ORDER=[["severe","Severe","#991b1b"],["high","High","#c2410c"],["elevated","Elevated","#a16207"],["low","Low","#15803d"],["not_trading","Not trading","#64748b"],["not_assessed","Not assessed","#64748b"],["unresolved","Unresolved","#94a3b8"]];
function renderDist(box, counts, tbody){
  box.replaceChildren();
  const total=Object.values(counts).reduce(function(a,b){return a+b},0);
  if(!total){box.hidden=true;return}
  const present=DIST_ORDER.filter(function(d){return counts[d[0]]>0});
  const bar=document.createElement("div");bar.className="dist-bar";bar.setAttribute("role","img");
  bar.setAttribute("aria-label",present.map(function(d){return counts[d[0]]+" "+d[1].toLowerCase()}).join(", "));
  present.forEach(function(d){const s=document.createElement("span");s.style.background=d[2];s.style.flex=String(counts[d[0]]);s.title=d[1]+": "+counts[d[0]];bar.appendChild(s)});
  const ul=document.createElement("ul");ul.className="dist-legend";
  present.forEach(function(d){
    const li=document.createElement("li"),b=document.createElement("button");b.type="button";b.setAttribute("aria-pressed","false");
    const sw=document.createElement("i");sw.style.background=d[2];b.appendChild(sw);b.appendChild(document.createTextNode(d[1]+" "+counts[d[0]]));
    b.addEventListener("click",function(){
      const on=b.getAttribute("aria-pressed")!=="true";
      ul.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed","false")});
      if(on)b.setAttribute("aria-pressed","true");
      tbody.querySelectorAll("tr").forEach(function(tr){tr.hidden=on&&tr.getAttribute("data-concern")!==d[0]});
    });
    li.appendChild(b);ul.appendChild(li);
  });
  const note=document.createElement("p");note.className="dist-note";note.textContent=total+" companies. Select a concern level to filter the table; select it again to show all.";
  box.append(bar,ul,note);box.hidden=false;
}
`;
