const $ = (s, p=document) => p.querySelector(s);
const $$ = (s, p=document) => [...p.querySelectorAll(s)];
let catalog = {};
let activeCategory = "All";
const toast = (message) => { const el=$("#toast"); el.textContent=message; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2600); };
fetch("assets/catalog.json").then(r=>r.json()).then(data=>{catalog=data; renderResources();}).catch(()=>{$("#resourceGrid").innerHTML="<p>Resource catalogue could not be loaded.</p>";});
function renderResources(){
  const q=$("#resourceSearch").value.trim().toLowerCase();
  const rows=Object.entries(catalog).flatMap(([category,items])=>items.map(item=>({...item,category})))
    .filter(x=>(activeCategory==="All"||x.category===activeCategory) && (!q || [x.name,x.level,...x.topics].join(" ").toLowerCase().includes(q)));
  $("#resourceGrid").innerHTML=rows.length?rows.map(x=>`<article class="resource-card"><span class="resource-label">${x.category.toUpperCase()} · ${x.level.toUpperCase()}</span><h3>${escapeHTML(x.name)}</h3><p>${escapeHTML(x.format)}<br>${escapeHTML(x.topics.slice(0,3).join(" · "))}</p><button data-resource="${escapeHTML(x.name)}">View learning pathway ↗</button></article>`).join(""):"<p>No matching resources. Try another search.</p>";
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("#resourceTabs").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;$$("button",$("#resourceTabs")).forEach(x=>x.classList.toggle("active",x===b));renderResources();});
$("#resourceSearch").addEventListener("input",renderResources);
$("#resourceGrid").addEventListener("click",e=>{const b=e.target.closest("[data-resource]");if(b){const item=Object.values(catalog).flat().find(x=>x.name===b.dataset.resource);toast(item.name+": learning materials are being prepared for release.");}});
$$("[data-filter]").forEach(a=>a.addEventListener("click",()=>{activeCategory=a.dataset.filter;$$("button",$("#resourceTabs")).forEach(x=>x.classList.toggle("active",x.dataset.category===activeCategory));renderResources();}));
$("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav");const open=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open));$("#menuToggle").setAttribute("aria-label",open?"Close navigation":"Open navigation");});
$$('#mainNav a').forEach(a=>a.addEventListener("click",()=>{$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");$("#menuToggle").setAttribute("aria-label","Open navigation");}));
$$("[data-open-auth]").forEach(b=>b.addEventListener("click",()=>$("#authModal").hidden=false));
$$("[data-close-modal]").forEach(b=>b.addEventListener("click",()=>$("#authModal").hidden=true));
$("#authModal").addEventListener("click",e=>{if(e.target.id==="authModal")$("#authModal").hidden=true;});
$$("[data-plan]").forEach(b=>b.addEventListener("click",()=>toast(b.dataset.plan+" — enquiries are welcome; checkout is not active yet.")));
$("#enquiryForm").addEventListener("submit",async e=>{
 e.preventDefault();const d=new FormData(e.currentTarget);
 const body=`LEXASSIST ENQUIRY\nName: ${d.get("name")}\nEmail: ${d.get("email")}\nCategory: ${d.get("type")}\nDetails:\n${d.get("details")}`;
 try{await navigator.clipboard.writeText(body);$("#formStatus").textContent="Enquiry summary copied. Send it through your preferred contact channel.";toast("Enquiry summary copied.");}
 catch{const blob=new Blob([body],{type:"text/plain"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="LexAssist-enquiry.txt";a.click();URL.revokeObjectURL(a.href);$("#formStatus").textContent="Enquiry summary downloaded as a text file.";}
});
$("#year").textContent=new Date().getFullYear();
