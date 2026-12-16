// Client script for "/". Renders API data with textContent only.
// Kept compact for homepage payload (T060); behaviour unchanged except explain panel.
export const APP_JS = String.raw`(function(){
"use strict";
var F=document.getElementById("try-form"),I=document.getElementById("q"),B=document.getElementById("go"),
M=document.getElementById("message"),R=document.getElementById("results"),L=document.getElementById("results-list"),
V=document.getElementById("demo-result"),EX=document.getElementById("explain"),EO=document.getElementById("explain-out"),
lastRisk=null,ACTIONS={standard_checks:"Standard checks",review:"Review",escalate:"Escalate"};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=String(x);return e}
function set(id,v){document.getElementById(id).textContent=v==null?"":String(v)}
function clr(n){while(n.firstChild)n.removeChild(n.firstChild)}
function say(t,err){M.textContent=t;M.className=err?"error":""}
function isNum(q){return /^[A-Za-z0-9]{8}$/.test(q)&&/[0-9]/.test(q)||/^[0-9]{1,7}$/.test(q)}
async function j(url){
  var r=await fetch(url,{headers:{Accept:"application/json"}}),d=null;
  try{d=await r.json()}catch(e){}
  if(!r.ok)throw new Error((d&&d.error)||("Request failed ("+r.status+")"));
  return d;
}
async function search(q){
  say("Searching Companies House...");R.hidden=true;V.classList.remove("show");if(EX)EX.hidden=true;
  var d=await j("/search?q="+encodeURIComponent(q));clr(L);
  (d.items||[]).slice(0,10).forEach(function(c){
    var li=el("li"),a=el("a","",c.company_name||"Unnamed company");
    a.href="#try";a.addEventListener("click",function(ev){ev.preventDefault();check(c.company_number)});
    li.appendChild(a);li.appendChild(el("div","meta",[c.company_number,c.company_status,c.address].filter(Boolean).join(" · ")));
    L.appendChild(li);
  });
  R.hidden=!(d.items&&d.items.length);
  say(d.items&&d.items.length?"Pick a company to check.":"No matches found.");
}
var SRC={"company-profile":"Company profile","filing-history":"Filing history",insolvency:"Insolvency record",charges:"Charges",officers:"Officers"};
function row(label,text){var r=el("div","fr"),l=el("span","fl",label);r.appendChild(l);r.appendChild(typeof text==="string"?document.createTextNode(text):text);return r}
function flag(f){
  var box=el("div","flag s-"+f.severity),t=el("div","t");
  t.appendChild(el("span","pill p-"+f.severity,f.severity));
  t.appendChild(document.createTextNode(f.title||f.code));
  box.appendChild(t);
  if(f.detail)box.appendChild(row("What happened",f.detail));
  if(f.why_it_matters)box.appendChild(row("Why it matters",f.why_it_matters));
  var evs=f.evidence||[],date=f.observed_on||(evs.filter(function(e){return e.date})[0]||{}).date;
  if(date)box.appendChild(row("Date",date));
  if(evs.length){
    var ul=el("ul","evl");
    evs.forEach(function(e){
      var bits=[SRC[e.source]||e.source];
      if(e.field)bits.push(e.field.replace(/_/g," ")+(e.value!=null&&typeof e.value!=="object"?": "+e.value:""));
      if(e.description)bits.push(String(e.description).replace(/-/g," "));
      if(e.date)bits.push(e.date);
      ul.appendChild(el("li","",bits.join(" · ")));
    });
    box.appendChild(row("Evidence",ul));
  }
  var srcs=(f.sources||[]).filter(function(x){return /^https:\/\/find-and-update\.company-information\.service\.gov\.uk\//.test(x.url)});
  if(srcs.length){
    var w=el("span","srcs");
    srcs.forEach(function(x){var a=link(x.url,x.label);a.rel="noopener noreferrer";a.target="_blank";w.appendChild(a)});
    box.appendChild(row("Source",w));
  }
  return box;
}
function link(h,t){var a=el("a","",t);a.href=h;a.rel="noopener";return a}
function explainWhy(d){
  var v=d.verdict||{},c=d.company||{},lines=[];
  lines.push((c.company_name||"This company")+" is concern level \""+(v.concern||"unknown").replace("_"," ")+"\".");
  if(v.headline)lines.push("Headline: "+v.headline);
  if(v.action)lines.push("Recommended action: "+String(v.action).replace(/_/g," ")+".");
  (v.reasons||[]).forEach(function(r){lines.push("• "+r)});
  if(!(v.reasons&&v.reasons.length)&&(d.flags||[]).length){
    lines.push("Top flags from the register/filings examined:");
    (d.flags||[]).slice(0,5).forEach(function(f){lines.push("• ["+f.severity+"] "+(f.title||f.code))});
  }
  lines.push("This explanation uses only the risk response fields — not a credit opinion.");
  return lines.join("\\n");
}
function explainEvidence(d){
  var flags=d.flags||[],lines=[];
  if(!flags.length){
    lines.push("No adverse flags triggered this verdict in the data examined.");
    if(d.verdict&&d.verdict.headline)lines.push("Headline: "+d.verdict.headline);
    return lines.join("\\n");
  }
  lines.push("Evidence that contributed to this verdict:");
  flags.slice(0,8).forEach(function(f){
    var evs=f.evidence||[];
    if(!evs.length){lines.push("• ["+f.severity+"] "+(f.title||f.code)+" — no evidence object attached");return}
    evs.slice(0,2).forEach(function(e){
      lines.push("• ["+f.severity+"] "+(f.title||f.code)+" ← "+[e.source,e.field,e.value!=null?String(e.value):null,e.date,e.description].filter(Boolean).join(" · "));
    });
  });
  return lines.join("\\n");
}
function explainInvestigate(d){
  var v=d.verdict||{},cov=d.coverage||{},lines=[];
  lines.push("Based on this risk result:");
  if(v.action==="escalate")lines.push("• Escalate before committing — concern is "+(v.concern||"elevated")+".");
  else if(v.action==="review")lines.push("• Review the medium findings before proceeding.");
  else lines.push("• Standard checks: no medium-or-worse flags in the data examined.");
  (d.flags||[]).filter(function(f){return f.severity==="critical"||f.severity==="high"||f.severity==="medium"}).slice(0,6).forEach(function(f){
    var ev=(f.evidence&&f.evidence[0])||{};
    lines.push("• Investigate "+(f.title||f.code)+(ev.source?" (evidence: "+ev.source+(ev.field?"."+ev.field:"")+")":""));
  });
  (cov.not_covered||[]).slice(0,3).forEach(function(x){lines.push("• Not covered by this API: "+x)});
  (cov.not_checked||[]).slice(0,3).forEach(function(x){lines.push("• Not checked: "+x.check.replace(/_/g," ")+" — "+x.reason)});
  if(lines.length===1)lines.push("• No adverse flags in the data examined.");
  return lines.join("\\n");
}
async function explainChanged(d){
  var c=d.company||{},num=c.company_number;
  if(!num)return "No company number on this result.";
  var since=new Date();since.setFullYear(since.getFullYear()-1);
  var sinceStr=since.toISOString().slice(0,10);
  var ch=await j("/v1/company/changes?number="+encodeURIComponent(num)+"&since="+sinceStr);
  var lines=["Material changes since "+sinceStr+" (from /v1/company/changes):"];
  var items=ch.changes||[];
  if(!items.length)lines.push("• No ranked material changes in that window.");
  items.slice(0,8).forEach(function(x){
    lines.push("• ["+(x.severity||"info")+"] "+(x.title||x.code)+(x.observed_on?" — "+x.observed_on:""));
  });
  if(items.length>8)lines.push("• …and "+(items.length-8)+" more (open Changes tool for the full list).");
  return lines.join("\\n");
}
async function runExplain(kind){
  if(!lastRisk||!EO){EO.textContent="Run a risk check first.";return}
  EO.textContent="Explaining…";
  try{
    if(kind==="why")EO.textContent=explainWhy(lastRisk);
    else if(kind==="evidence")EO.textContent=explainEvidence(lastRisk);
    else if(kind==="investigate")EO.textContent=explainInvestigate(lastRisk);
    else if(kind==="changed")EO.textContent=await explainChanged(lastRisk);
  }catch(e){EO.textContent=e.message||"Could not explain this result."}
}
var HK="ukci_history_v1",RANK={low:0,elevated:1,high:2,severe:3};
function hload(){try{var o=JSON.parse(localStorage.getItem(HK)||"{}");return o&&typeof o==="object"?o:{}}catch(e){return{}}}
function hsave(o){try{localStorage.setItem(HK,JSON.stringify(o))}catch(e){}}
function fmt(t){return new Date(t).toUTCString().replace("GMT","UTC").slice(5,22)}
function hrecord(d){
  var n=d.company&&d.company.company_number;if(!n)return null;
  var o=hload(),arr=o[n]&&o[n].h?o[n].h:[],prev=arr.length?arr[0]:null;
  var codes=(d.flags||[]).filter(function(f){return f.severity!=="info"}).map(function(f){return f.code});
  arr.unshift({t:d.generated_at||new Date().toISOString(),c:d.verdict.concern,a:d.verdict.action,f:codes,x:(d.summary&&d.summary.coverage&&d.summary.coverage.checks_run)||null});
  var keys=Object.keys(o);o[n]={name:d.company.company_name,h:arr.slice(0,10),u:Date.now()};
  if(keys.length>=50){keys.sort(function(a,b){return(o[a].u||0)-(o[b].u||0)});delete o[keys[0]]}
  hsave(o);return prev;
}
function hshow(d,prev){
  var box=document.getElementById("v-history"),tx=document.getElementById("hist-text"),ul=document.getElementById("hist-list");clr(ul);
  var o=hload(),n=d.company.company_number,arr=o[n]&&o[n].h?o[n].h:[];
  if(!prev){tx.textContent="First check of this company on this device. Future checks will be compared with this one.";box.hidden=false;return}
  var cur=d.verdict.concern,p=prev.c,txt="Last checked "+fmt(prev.t)+": "+p.replace(/_/g," ")+". Now: "+cur.replace(/_/g," ")+".";
  var dir=(p in RANK&&cur in RANK)?(RANK[cur]-RANK[p]):null,cls=dir>0?"worse":dir<0?"better":"";
  tx.textContent="";var sp=el("span",cls,dir>0?"Concern increased. ":dir<0?"Concern decreased. ":(p===cur?"Concern unchanged. ":"Concern changed. "));tx.appendChild(sp);tx.appendChild(document.createTextNode(txt));
  var now=(d.flags||[]).filter(function(f){return f.severity!=="info"}),nowc=now.map(function(f){return f.code});
  now.filter(function(f){return (prev.f||[]).indexOf(f.code)<0}).forEach(function(f){ul.appendChild(el("li","","New since last check: "+f.title))});
  (prev.f||[]).filter(function(c){return nowc.indexOf(c)<0}).forEach(function(c){ul.appendChild(el("li","","No longer present: "+c.replace(/_/g," ")))});
  if(arr.length>2)ul.appendChild(el("li","meta","Checks saved for this company: "+arr.length));
  box.hidden=false;
}
function recent(){
  var box=document.getElementById("recent");if(!box)return;clr(box);
  var o=hload(),ks=Object.keys(o).sort(function(a,b){return(o[b].u||0)-(o[a].u||0)}).slice(0,5);
  if(!ks.length){box.hidden=true;return}
  box.appendChild(el("span","meta","Recent on this device:"));
  ks.forEach(function(k){var b=el("button","",o[k].name||k);b.type="button";b.addEventListener("click",function(){I.value=k;check(k)});box.appendChild(b)});
  box.hidden=false;
}
document.getElementById("hist-clear").addEventListener("click",function(){try{localStorage.removeItem(HK)}catch(e){}document.getElementById("v-history").hidden=true;recent()});
function accountsInfo(d){
  var ul=document.getElementById("v-accounts"),note=document.getElementById("v-accounts-note");clr(ul);
  var a=d.accounts;if(!a){note.textContent="";return}
  (a.display||[]).forEach(function(r){
    var li=el("li","");li.appendChild(el("strong","",r.label+": "));
    if(r.tone==="unavailable"){li.appendChild(el("em","","Not available"));li.appendChild(document.createTextNode(" ("+r.value+")"))}
    else li.appendChild(document.createTextNode(r.value));
    ul.appendChild(li);
  });
  note.textContent=(a.statement||"")+" Not available means it could not be determined from public register data; it is not a negative finding.";
}
function timeline(d){
  var ol=document.getElementById("v-timeline"),note=document.getElementById("v-timeline-note");clr(ol);
  var ch=d.material_changes||[],sum=d.changes_summary||{};
  if(!ch.length){note.textContent="No material changes found in the last 12 months within the filings examined (the most recent 100). This is not proof that nothing changed.";return}
  ch.forEach(function(x){
    var li=el("li","s-"+x.severity);
    li.appendChild(el("div","when",(x.observed_on||"undated")+" · "+(x.category||"").replace(/_/g," ")));
    li.appendChild(el("div","what",x.title));
    if(x.why_material)li.appendChild(el("div","why",x.why_material));
    ol.appendChild(li);
  });
  note.textContent=sum.total>ch.length?("Showing "+ch.length+" of "+sum.total+" material changes. Use the Changes tool for the full list."):"";
}
async function check(n){
  B.disabled=true;R.hidden=true;say("Checking "+n+"...");if(EO)EO.textContent="";
  try{
    var since=new Date();since.setFullYear(since.getFullYear()-1);
    var d=await j("/v1/company/risk?number="+encodeURIComponent(n)+"&include_changes=1&since="+since.toISOString().slice(0,10)),
      c=d.company||{},v=d.verdict||{},cov=d.coverage||{};
    lastRisk=d;
    set("v-name",c.company_name);
    set("v-meta",[c.company_number,c.company_status+(c.company_status_detail?" ("+c.company_status_detail+")":""),
      c.date_of_creation?"incorporated "+c.date_of_creation:null].filter(Boolean).join(" · "));
    var badge=document.getElementById("v-badge");
    badge.textContent=(v.concern||"").replace("_"," ");badge.className="badge c-"+v.concern;
    var sm=d.summary||{},scov=sm.coverage||{},sf=sm.freshness||{};
    set("v-headline",sm.plain_verdict||v.headline);
    set("s-status",sm.company_status||c.company_status);
    set("s-concern",(v.concern||"").replace(/_/g," "));
    set("s-action",ACTIONS[v.action]||(v.action||"").replace(/_/g," "));
    var run=scov.checks_run!=null?scov.checks_run:(cov.checked||[]).length,tot=scov.checks_total!=null?scov.checks_total:run+(cov.not_checked||[]).length;
    var meter=document.getElementById("s-meter");clr(meter);
    (scov.checks||[]).forEach(function(x){var seg=el("span",x.status==="ran"?"":"off");seg.title=x.label+(x.status==="ran"?": ran":": did not run"+(x.reason?" ("+x.reason+")":""));meter.appendChild(seg)});
    meter.setAttribute("aria-label",run+" of "+tot+" register and filing checks ran");
    set("s-coverage",run+" of "+tot+" register and filing checks ran");
    set("s-fresh","Checked "+(sf.generated_at?new Date(sf.generated_at).toUTCString().replace("GMT","UTC"):"just now")+". "+(sf.statement||"Source: Companies House public register."));
    timeline(d);accountsInfo(d);
    hshow(d,hrecord(d));recent();
    var flags=document.getElementById("v-flags");clr(flags);
    if(!d.flags||!d.flags.length)flags.appendChild(el("p","meta","No flags in the data examined."));
    (d.flags||[]).forEach(function(f){flags.appendChild(flag(f))});
    var ch=document.getElementById("v-checked");clr(ch);
    (cov.checked||[]).forEach(function(x){ch.appendChild(el("li","",x.replace(/_/g," ")))});
    var nc=document.getElementById("v-notchecked");clr(nc);
    (cov.not_checked||[]).forEach(function(x){nc.appendChild(el("li","",x.check.replace(/_/g," ")+": "+x.reason))});
    (cov.not_covered||[]).forEach(function(x){nc.appendChild(el("li","",x))});
    var links=document.getElementById("v-links");clr(links);
    links.appendChild(link("/v1/company/risk?number="+encodeURIComponent(c.company_number),"Raw JSON"));
    var sinceStr=since.toISOString().slice(0,10);
    links.appendChild(link("/v1/company/changes?number="+encodeURIComponent(c.company_number)+"&since="+sinceStr,"Changes (1y)"));
    links.appendChild(link("/tools/changes","Changes tool"));
    links.appendChild(link("/use-cases/uk-company-monitoring-api","Monitor next"));
    links.appendChild(link("/openapi.json","OpenAPI"));
    links.appendChild(link("/guides/free-uk-company-api","Free API guide"));
    links.appendChild(link("/tools/agents","Agent tools"));
    links.appendChild(link("/guides/ai-agent-uk-company-check","Agent guide"));
    links.appendChild(link("/company/"+encodeURIComponent(c.company_number),"Printable assessment"));
    if(d.sources&&/^https:\/\/find-and-update\.company-information\.service\.gov\.uk\//.test(d.sources.register_page))
      links.appendChild(link(d.sources.register_page,"Companies House register"));
    if(EX)EX.hidden=false;
    V.classList.add("show");say("Checked "+(c.company_name||n)+".");
    history.replaceState(null,"","?number="+encodeURIComponent(c.company_number)+"#try");
  }catch(e){lastRisk=null;if(EX)EX.hidden=true;V.classList.remove("show");say(e.message||"Something went wrong. Please try again.",true)}
  finally{B.disabled=false}
}
F.addEventListener("submit",function(ev){
  ev.preventDefault();var q=I.value.trim();
  if(q.length<2){say("Enter a company name or number.",true);return}
  if(isNum(q))check(q.toUpperCase());else search(q).catch(function(e){say(e.message,true)});
});
Array.prototype.forEach.call(document.querySelectorAll(".samples button, .examples .ex"),function(b){
  b.addEventListener("click",function(){I.value=b.getAttribute("data-number");check(b.getAttribute("data-number"))});
});
Array.prototype.forEach.call(document.querySelectorAll("[data-explain]"),function(b){
  b.addEventListener("click",function(){runExplain(b.getAttribute("data-explain"))});
});
recent();
var init=new URLSearchParams(location.search).get("number");
if(init){I.value=init;check(init)}
})();`;
