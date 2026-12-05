// Client script for "/". Renders API data with textContent only.
// Kept compact for homepage payload (T060); behaviour unchanged.
export const APP_JS = String.raw`(function(){
"use strict";
var F=document.getElementById("try-form"),I=document.getElementById("q"),B=document.getElementById("go"),
M=document.getElementById("message"),R=document.getElementById("results"),L=document.getElementById("results-list"),
V=document.getElementById("verdict");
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
  say("Searching Companies House...");R.hidden=true;V.classList.remove("show");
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
function flag(f){
  var box=el("div","flag s-"+f.severity),t=el("div","t");
  t.appendChild(el("span","pill p-"+f.severity,f.severity));
  t.appendChild(document.createTextNode(f.title||f.code));
  box.appendChild(t);if(f.detail)box.appendChild(el("div","d",f.detail));
  var ev=(f.evidence||[]).map(function(e){return[e.source,e.field,e.description,e.date].filter(Boolean).join(" · ")}).join(" | ");
  if(ev)box.appendChild(el("div","ev","Evidence: "+ev));
  return box;
}
function link(h,t){var a=el("a","",t);a.href=h;a.rel="noopener";return a}
async function check(n){
  B.disabled=true;R.hidden=true;say("Checking "+n+"...");
  try{
    var d=await j("/v1/company/risk?number="+encodeURIComponent(n)),
      c=d.company||{},v=d.verdict||{},k=d.compliance||{},cov=d.coverage||{};
    set("v-name",c.company_name);
    set("v-meta",[c.company_number,c.company_status+(c.company_status_detail?" ("+c.company_status_detail+")":""),
      c.date_of_creation?"incorporated "+c.date_of_creation:null].filter(Boolean).join(" · "));
    var badge=document.getElementById("v-badge");
    badge.textContent=(v.concern||"").replace("_"," ");badge.className="badge c-"+v.concern;
    set("v-headline",v.headline);set("v-action","Recommended action: "+(v.action||"").replace("_"," "));
    set("k-score",k.score===null?"not assessed":k.score);set("k-risk",k.risk);set("k-rec",k.recommendation);
    set("k-calls",(cov.upstream_calls||0)+" live, "+(cov.cache_hits||0)+" cached");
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
    var since=new Date();since.setFullYear(since.getFullYear()-1);
    var sinceStr=since.toISOString().slice(0,10);
    links.appendChild(link("/v1/company/changes?number="+encodeURIComponent(c.company_number)+"&since="+sinceStr,"Changes (1y)"));
    links.appendChild(link("/openapi.json","OpenAPI"));
    links.appendChild(link("/guides/uk-company-filing-changes-api","Monitor next"));
    links.appendChild(link("/guides/ai-agent-uk-company-check","Agent guide"));
    links.appendChild(link("/guides/free-uk-company-api","Free API guide"));
    links.appendChild(link("/guides/uk-company-insolvency-check","Insolvency guide"));
    links.appendChild(link("/guides/liquidation-never-low-risk","Never Low rule"));
    links.appendChild(link("/guides/uk-company-compare-api","Compare API"));
    links.appendChild(link("/guides/uk-company-watchlist-api","Watchlist API"));
    links.appendChild(link("/guides/uk-company-search-api","Search guide"));
    links.appendChild(link("/company/"+encodeURIComponent(c.company_number),"Company page"));
    if(d.sources&&/^https:\/\/find-and-update\.company-information\.service\.gov\.uk\//.test(d.sources.register_page))
      links.appendChild(link(d.sources.register_page,"Companies House register"));
    V.classList.add("show");say("Checked "+(c.company_name||n)+".");
    history.replaceState(null,"","?number="+encodeURIComponent(c.company_number)+"#try");
  }catch(e){V.classList.remove("show");say(e.message||"Something went wrong. Please try again.",true)}
  finally{B.disabled=false}
}
F.addEventListener("submit",function(ev){
  ev.preventDefault();var q=I.value.trim();
  if(q.length<2){say("Enter a company name or number.",true);return}
  if(isNum(q))check(q.toUpperCase());else search(q).catch(function(e){say(e.message,true)});
});
Array.prototype.forEach.call(document.querySelectorAll(".samples button"),function(b){
  b.addEventListener("click",function(){I.value=b.getAttribute("data-number");check(b.getAttribute("data-number"))});
});
var init=new URLSearchParams(location.search).get("number");
if(init){I.value=init;check(init)}
})();`;
