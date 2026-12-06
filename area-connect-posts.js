/* AREA CONNECT — DATABASE POSTS + SMART FEED ROTATION
   Complete replacement for area-connect-posts.js
*/
(() => {
"use strict";
const BUCKET="area-connect-posts", ROTATE_MS=8500, VIDEO_MS=5500;
const S={rows:[],user:null,profile:null,timers:{},last:{explore:[],local:[]},interests:{}};
const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=v=>String(v||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
function areaParts(p={}){return [p.area_name,p.town_city||p.towns,p.district_lga||p.district,p.state_region||p.state,p.country].filter(Boolean).map(norm);}
function localMatch(area){
 const a=norm(area), selected=norm(document.getElementById("myAreaName")?.textContent||"");
 if(selected) return !!a&&(a.includes(selected)||selected.includes(a));
 const parts=areaParts(S.profile).filter(x=>x.length>2);
 const specific=parts.slice(0,Math.max(1,parts.length-1));
 return !!a&&specific.some(x=>a.includes(x)||x.includes(a));
}
function url(path){return path?window.areaConnectSupabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl:"";}
function post(r){return {id:String(r.id),userId:r.user_id,title:r.title||"Business update",description:r.description||"",owner:r.business_name||"Area Connect business",area:r.area||"",image:url(r.media_path),thumbnail:url(r.thumbnail_path),video:r.media_type==="video",createdAt:r.created_at||new Date().toISOString(),likes:Number(r.likes||0)};}
function age(p){return Math.max(0,(Date.now()-new Date(p.createdAt).getTime())/3600000)||9999;}
function loadInterest(){try{S.interests=JSON.parse(localStorage.getItem("acPostInterests")||"{}")||{};}catch{S.interests={};}}
function noteInterest(p){const k=norm(p.owner+" "+p.title).slice(0,100);S.interests[k]=Math.min(12,(S.interests[k]||0)+1);try{localStorage.setItem("acPostInterests",JSON.stringify(S.interests));}catch{}}
function score(p,mode){
 const text=norm(p.title+" "+p.description+" "+p.owner), profile=S.profile||{};
 const freshness=Math.max(0,20-Math.log2(age(p)+1)*3.2);
 const profileWords=norm((profile.profession||"")+" "+(profile.business_description||"")+" "+(profile.categories||[]).join(" ")).split(" ").filter(w=>w.length>3);
 const match=profileWords.filter(w=>text.includes(w)).length*2.2;
 const interest=Object.entries(S.interests).reduce((n,[k,v])=>n+(k&&text.includes(k)?v*1.7:0),0);
 const nearby=localMatch(p.area);
 const location=mode==="local"?(nearby?35:-30):(nearby?7:0);
 const engagement=Math.min(8,Math.log2(Math.max(0,p.likes)+1)*2);
 return freshness+match+interest+location+engagement-(p.userId===S.user?.id?1.5:0);
}
function ranked(mode){
 let list=S.rows.map(post).filter(p=>p.image);
 if(mode==="local")list=list.filter(p=>localMatch(p.area));
 list.sort((a,b)=>score(b,mode)-score(a,mode));
 const used=new Set(),recent=new Set(S.last[mode].slice(-5)),out=[];
 while(list.length){let best=0,bs=-1e9;list.forEach((p,i)=>{let n=score(p,mode)-(used.has(p.owner)?18:0)-(recent.has(p.id)?12:0);if(n>bs){bs=n;best=i;}});const p=list.splice(best,1)[0];out.push(p);used.add(p.owner);}
 S.last[mode]=out.map(p=>p.id).slice(-12);return out;
}
function card(p,mode){
 const local=mode==="local",cls=local?"local-post":"post-card",content=local?"local-post-content":"post-card-content",loc=local?"local-post-location":"post-location";
 const media=p.video?`<video src="${esc(p.image)}" ${p.thumbnail?`poster="${esc(p.thumbnail)}"`:""} muted playsinline preload="metadata" data-ac-feed-video></video>`:`<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">`;
 return `<article class="${cls}" data-ac-db-post="${esc(p.id)}" data-ac-feed-card="${mode}">${media}<div class="media-shade"></div><div class="${content}"><span class="${loc}">${esc(p.area)}</span><h3>${esc(p.title)}</h3><p>${esc(p.owner)}</p></div></article>`;
}
function stop(mode){if(S.timers[mode])clearInterval(S.timers[mode]);delete S.timers[mode];}
function dots(v,id){const d=$(id);if(!v||!d)return;const cards=[...v.querySelectorAll("[data-ac-feed-card]")];if(!cards.length){d.innerHTML="";return;}const n=cards.reduce((b,c,i)=>Math.abs(c.offsetLeft-v.scrollLeft)<b.dist?{i,dist:Math.abs(c.offsetLeft-v.scrollLeft)}:b,{i:0,dist:Infinity}).i;d.innerHTML=Array.from({length:Math.min(12,cards.length)},(_,i)=>`<span class="carousel-dot ${i===Math.min(n,11)?"active":""}"></span>`).join("");}
function preview(v){
 if(!v||document.hidden)return;
 document.querySelectorAll("video[data-ac-feed-video]").forEach(x=>{if(x!==v){x.pause();try{x.currentTime=0;}catch{}}});
 v.muted=true;v.playsInline=true;const p=v.play();if(p?.catch)p.catch(()=>{});
 setTimeout(()=>{if(v.isConnected){v.pause();try{v.currentTime=0;}catch{}}},VIDEO_MS);
}
function rotate(mode){
 stop(mode);const track=$(mode==="local"?"localTrack":"exploreTrack"),view=track?.parentElement;if(!track||!view)return;
 let manual=false,resume;
 const pause=()=>{manual=true;clearTimeout(resume);resume=setTimeout(()=>manual=false,4500);};
 view.addEventListener("touchstart",pause,{passive:true});view.addEventListener("pointerdown",pause,{passive:true});view.addEventListener("wheel",pause,{passive:true});
 view.addEventListener("scroll",()=>dots(view,mode==="local"?"localDots":"exploreDots"),{passive:true});
 const firstVideo=track.querySelector("video[data-ac-feed-video]");
 if(firstVideo)setTimeout(()=>preview(firstVideo),650);
 S.timers[mode]=setInterval(()=>{
  if(document.hidden||manual)return;const cards=[...track.querySelectorAll("[data-ac-feed-card]")];if(cards.length<2)return;
  const cur=cards.reduce((b,c,i)=>Math.abs(c.offsetLeft-view.scrollLeft)<b.dist?{i,dist:Math.abs(c.offsetLeft-view.scrollLeft)}:b,{i:0,dist:Infinity}).i;
  const next=(cur+1)%cards.length;view.scrollTo({left:next?cards[next].offsetLeft:0,behavior:"smooth"});
  setTimeout(()=>{const v=cards[next]?.querySelector("video[data-ac-feed-video]");if(v)preview(v);dots(view,mode==="local"?"localDots":"exploreDots");},450);
 },ROTATE_MS);
}
function render(mode){
 const track=$(mode==="local"?"localTrack":"exploreTrack");if(!track)return;
 const posts=ranked(mode);
 track.innerHTML=posts.length?posts.map(p=>card(p,mode)).join(""):`<div class="ac-feed-empty">${mode==="local"?"No posts from your selected area yet. Explore other areas while local businesses add updates.":"There are no published posts to explore yet. New business posts will appear here."}</div>`;
 track.parentElement?.scrollTo({left:0,behavior:"instant"});dots(track.parentElement,mode==="local"?"localDots":"exploreDots");rotate(mode);
}
function renderFeeds(){render("explore");render("local");}
async function thumbnail(file){
 if(!file?.type.startsWith("video/"))return null;
 const src=URL.createObjectURL(file);
 try{
  const v=document.createElement("video");v.muted=true;v.playsInline=true;v.preload="auto";v.src=src;
  await new Promise((ok,no)=>{const t=setTimeout(()=>no(Error("Video thumbnail timed out")),12000);v.addEventListener("loadeddata",()=>{clearTimeout(t);ok();},{once:true});v.addEventListener("error",()=>{clearTimeout(t);no(Error("Video cannot be read on this device"));},{once:true});});
  if(v.duration>0)await new Promise(ok=>{v.addEventListener("seeked",ok,{once:true});try{v.currentTime=Math.min(1,v.duration*.12);}catch{ok();}setTimeout(ok,2200);});
  const c=document.createElement("canvas");c.width=Math.min(720,v.videoWidth||720);c.height=Math.max(1,Math.round(c.width*(v.videoHeight||405)/(v.videoWidth||720)));const ctx=c.getContext("2d");if(!ctx)return null;ctx.drawImage(v,0,0,c.width,c.height);return await new Promise(ok=>c.toBlob(ok,"image/jpeg",.82));
 }finally{URL.revokeObjectURL(src);}
}
function viewer(p){return `<div class="media-frame">${p.video?`<video src="${esc(p.image)}" ${p.thumbnail?`poster="${esc(p.thumbnail)}"`:""} controls playsinline preload="metadata"></video>`:`<img src="${esc(p.image)}" alt="${esc(p.title)}">`}</div><div class="stage-caption"><strong>${esc(p.title)}</strong><small>${esc(p.area)} · ${esc(p.description)}</small></div>`;}
function ownPosts(){return S.rows.filter(r=>r.user_id===S.user?.id).map(post);}
function renderProfile(){
 const posts=ownPosts(),rail=$("galleryThumbnails"),stage=$("galleryViewer");
 ["profilePostCount","galleryCount"].forEach(id=>{if($(id))$(id).textContent=posts.length;});
 if(rail)rail.innerHTML=posts.length?posts.map((p,i)=>`<div class="gallery-thumbnail ${i===0?"active":""}" data-ac-profile-post="${i}">${p.video?`<video src="${esc(p.image)}" ${p.thumbnail?`poster="${esc(p.thumbnail)}"`:""} muted playsinline preload="metadata"></video><span class="ac-video-label">▶</span>`:`<img src="${esc(p.image)}" alt="${esc(p.title)}">`}<span>${esc(p.title)}</span></div>`).join(""):"<p>No posts available yet. Create your first post.</p>";
 if(stage)stage.innerHTML=posts.length?viewer(posts[0]):'<div class="gallery-empty">Your published posts will appear here.</div>';
}
function composer(){
 const body=$("modalBody"),overlay=$("modalOverlay");if(!body||!overlay)return;
 body.innerHTML=`<h2>Create a post</h2><p>Share a product, service, project picture or business video.</p><label>Post title</label><input id="acNewPostTitle" placeholder="What are you sharing?"><label>Description</label><textarea id="acNewPostDescription" placeholder="Tell visitors about this post..."></textarea><label>Choose a picture or video</label><input id="acNewPostFile" type="file" accept="image/*,video/*"><div id="acNewPostPreview" class="ac-preview" hidden></div><button class="primary-button" id="acPublishPost">Publish post</button><p id="acPublishStatus" role="status"></p>`;
 overlay.classList.remove("hidden");const input=$("acNewPostFile"),pv=$("acNewPostPreview");let obj="";
 input.addEventListener("change",()=>{if(obj)URL.revokeObjectURL(obj);const f=input.files?.[0];if(!f){pv.hidden=true;pv.innerHTML="";return;}obj=URL.createObjectURL(f);pv.hidden=false;pv.innerHTML=f.type.startsWith("video/")?`<video src="${obj}" controls playsinline preload="metadata" style="width:100%;max-height:240px;object-fit:contain"></video><p>Check that your video plays before publishing.</p>`:`<img src="${obj}" alt="Selected post preview" style="width:100%;max-height:240px;object-fit:contain">`;});
 $("acPublishPost").onclick=async()=>{
  const b=$("acPublishPost"),status=$("acPublishStatus"),title=$("acNewPostTitle").value.trim(),desc=$("acNewPostDescription").value.trim(),file=input.files?.[0];
  if(!title){status.textContent="Please enter a post title.";return;}if(!file){status.textContent="Please choose a picture or video.";return;}if(!S.user){status.textContent="Please sign in again before publishing.";return;}
  b.disabled=true;status.textContent="Preparing your post…";const sb=window.areaConnectSupabase,profile=window.areaConnectCurrentProfile||{},path=`${S.user.id}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g,"_")}`,isVideo=file.type.startsWith("video/");let thumbPath=null;
  try{
   let blob=null;if(isVideo){try{blob=await thumbnail(file);}catch(e){console.warn("Thumbnail capture unavailable:",e);}}
   status.textContent="Uploading your post…";let up=await sb.storage.from(BUCKET).upload(path,file,{contentType:file.type,upsert:false});if(up.error)throw up.error;
   if(blob){thumbPath=`${S.user.id}/thumbnails/${Date.now()}.jpg`;const t=await sb.storage.from(BUCKET).upload(thumbPath,blob,{contentType:"image/jpeg",upsert:false});if(t.error){console.warn(t.error);thumbPath=null;}}
   const area=[profile.area_name,profile.town_city||profile.towns,profile.district_lga||profile.district,profile.state_region||profile.state,profile.country].filter(Boolean).join(", ");
   const name=profile.business_name||profile.full_name||profile.username||S.user.email||"Area Connect business";
   status.textContent="Publishing your post…";const ins=await sb.from("posts").insert({user_id:S.user.id,business_name:name,title,description:desc,area,media_path:path,thumbnail_path:thumbPath,media_type:isVideo?"video":"image"}).select().single();if(ins.error)throw ins.error;
   S.rows.unshift(ins.data);renderProfile();renderFeeds();overlay.classList.add("hidden");if(window.toast)window.toast("Your post has been published successfully.");else alert("Your post has been published successfully.");
  }catch(e){console.error("Post publishing failed:",e);status.textContent="Publishing failed: "+(e.message||"Please try again.");b.disabled=false;}
 };
}
function openPost(id){
 const row=S.rows.find(r=>String(r.id)===String(id));if(!row)return;const p=post(row),body=$("modalBody"),overlay=$("modalOverlay");if(!body||!overlay)return;
 body.innerHTML=`<span class="section-kicker">${esc(p.area)}</span><h2>${esc(p.title)}</h2>${viewer(p)}<p>${esc(p.description)}</p><p><b>${esc(p.owner)}</b></p>`;overlay.classList.remove("hidden");noteInterest(p);
}
async function load(){
 const sb=window.areaConnectSupabase;if(!sb)return;const ses=await sb.auth.getSession();if(ses.error)throw ses.error;const user=ses.data.session?.user;if(!user)return;
 S.user=user;S.profile=window.areaConnectCurrentProfile||{};const res=await sb.from("posts").select("*").order("created_at",{ascending:false}).limit(300);if(res.error)throw res.error;S.rows=res.data||[];renderProfile();renderFeeds();
}
document.addEventListener("click",e=>{
 const create=e.target.closest("#createPostButton,[data-profile-action='post']");if(create){e.preventDefault();e.stopImmediatePropagation();composer();return;}
 const thumb=e.target.closest("[data-ac-profile-post]");if(thumb){const p=ownPosts()[Number(thumb.dataset.acProfilePost)];if(p&&$("galleryViewer")){thumb.parentElement.querySelectorAll(".gallery-thumbnail").forEach(x=>x.classList.remove("active"));thumb.classList.add("active");$("galleryViewer").innerHTML=viewer(p);}return;}
 const c=e.target.closest("[data-ac-db-post]");if(c){e.preventDefault();e.stopImmediatePropagation();openPost(c.dataset.acDbPost);}
},true);
document.addEventListener("visibilitychange",()=>{if(document.hidden)document.querySelectorAll("video[data-ac-feed-video]").forEach(v=>v.pause());});
window.addEventListener("areaConnectProfileReady",()=>load().catch(e=>{console.error("Post loading failed:",e);if(window.toast)window.toast("Could not load posts. Please refresh.");}));
loadInterest();window.areaConnectRefreshPosts=load;window.areaConnectRecordPostInterest=id=>{const r=S.rows.find(x=>String(x.id)===String(id));if(r)noteInterest(post(r));};
(async()=>{for(let i=0;i<40;i++){if(window.areaConnectCurrentUser&&window.areaConnectCurrentProfile){try{await load();}catch(e){console.error("Initial posts load failed:",e);}return;}await new Promise(r=>setTimeout(r,400));}})();
const styles=document.createElement("style");styles.textContent=`
.ac-feed-empty{width:min(86vw,570px);min-height:150px;display:flex;align-items:center;padding:22px;color:#c6d5e1;background:#102a42;border:1px solid #a0d6ff38;border-radius:16px;font-size:13px;line-height:1.55}
#exploreTrack video,#localTrack video{width:100%;height:100%;display:block;object-fit:cover}
.ac-preview{margin:12px 0;padding:8px;background:#102a42;border-radius:12px}
.ac-video-label{position:absolute;right:7px;top:7px;z-index:2;display:grid;place-items:center;width:25px;height:25px;border-radius:50%;color:white;background:#071a2bd9;font-size:12px;pointer-events:none}
#galleryThumbnails .gallery-thumbnail{position:relative}`;
document.head.appendChild(styles);
})();