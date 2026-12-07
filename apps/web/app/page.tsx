"use client";import{useEffect,useState}from"react";import{GraduationCap,Search,ArrowRight,Play,Star,Target,BookOpen}from"lucide-react";
const API=process.env.NEXT_PUBLIC_API_URL||"http://localhost:3001",RECO="http://localhost:8000";type Course={id:string;title:string;description:string;level:string;tags:string[];skills:{name:string}[];lessons:any[];averageRating:{value:number,count:number};thumbUrl?:string|null};
const colors=["from-emerald-900 via-green-700 to-lime-300","from-indigo-950 via-violet-700 to-amber-300","from-orange-900 via-rose-600 to-yellow-200","from-sky-950 via-cyan-700 to-lime-200"];
export default function Home(){const[courses,S]=useState<Course[]>([]),[recs,R]=useState<any[]>([]),[q,Q]=useState(""),[level,L]=useState(""),[skill,K]=useState(""),[tag,G]=useState(""),[rating,V]=useState(""),[token,T]=useState(""),[user,U]=useState<any>(null),[tab,B]=useState("Discover"),[enrolled,E]=useState<any[]>([]),[detail,D]=useState<Course|null>(null),[msg,M]=useState("");useEffect(()=>{const timer=setTimeout(()=>{const params=new URLSearchParams();if(q)params.set("q",q);if(level)params.set("level",level);if(skill)params.set("skill",skill);if(tag)params.set("tag",tag);if(rating)params.set("minRating",rating);fetch(API+"/courses?"+params.toString()).then(r=>r.json()).then(S).catch(()=>{})},250);return()=>clearTimeout(timer)},[q,level,skill,tag,rating]);useEffect(()=>{T(localStorage.getItem("token")||"");U(JSON.parse(localStorage.getItem("user")||"null"));fetch(API+"/courses").then(r=>r.json()).then(S).catch(()=>{});fetch(RECO+"/recommend/user?user_id=guest").then(r=>r.json()).then(x=>R(x.items||[])).catch(()=>{})},[]);useEffect(()=>{if(token&&user?.id)fetch(RECO+"/recommend/user?user_id="+user.id).then(r=>r.json()).then(j=>R(j.items||[])).catch(()=>{})},[token,user]);useEffect(()=>{if(!token||!courses.length)return;const courseId=new URLSearchParams(window.location.search).get("enroll");if(!courseId)return;const course=courses.find(c=>c.id===courseId);if(!course)return;window.history.replaceState(null,"","/");D(course);fetch(API+"/enrollments/"+courseId,{method:"POST",headers:{Authorization:"Bearer "+token}}).then(async response=>{if(!response.ok)throw new Error("Enrollment failed");M("You are enrolled. Your learning journey starts now.");E(await fetch(API+"/enrollments/me",{headers:{Authorization:"Bearer "+token}}).then(r=>r.json()))}).catch(()=>M("Your account is ready, but enrollment did not complete. Please try again."))},[token,courses]);useEffect(()=>{if(token)fetch(API+"/enrollments/me",{headers:{Authorization:"Bearer "+token}}).then(r=>r.json()).then(E).catch(()=>{})},[token]);useEffect(()=>{if(token&&tab==="My learning")fetch(API+"/enrollments/me",{headers:{Authorization:"Bearer "+token}}).then(r=>r.json()).then(E).catch(()=>{})},[token,tab]);useEffect(()=>{if(token&&courses.length){for(const c of courses)fetch(API+"/interactions",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({courseId:c.id,event:"course_impression"})}).catch(()=>{})}},[token,courses]);useEffect(()=>{if(token&&recs.length){for(const item of recs)if(item.id)fetch(API+"/interactions",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({courseId:item.id,event:"recommendation_impression"})}).catch(()=>{})}},[token,recs]);function sign(){window.location.assign("/auth")}async function refreshEnrollments(){if(!token)return;const response=await fetch(API+"/enrollments/me",{headers:{Authorization:"Bearer "+token}});if(response.ok)E(await response.json())}async function enroll(c:Course){if(!token){window.location.assign("/auth?next="+encodeURIComponent("/?enroll="+c.id));return}await fetch(`${API}/enrollments/${c.id}`,{method:"POST",headers:{Authorization:"Bearer "+token}});M("You're enrolled. Your learning journey starts now.");E(await fetch(API+"/enrollments/me",{headers:{Authorization:"Bearer "+token}}).then(r=>r.json()))}const currentEnrollment=enrolled.find(e=>e.courseId===detail?.id);const completedLessons=currentEnrollment?.progress?.filter((p:any)=>p.completed).length||0;const totalLessons=detail?.lessons?.length||0;const visible=courses.filter(c=>`${c.title} ${c.description} ${c.skills?.map(x=>x.name).join(" ")}`.toLowerCase().includes(q.toLowerCase()));return <><header className="sticky top-0 z-10 border-b bg-paper/95 backdrop-blur"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4"><b className="flex items-center gap-2 text-xl"><span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-lime"><GraduationCap/></span>learnwell.</b><nav className="flex gap-6 text-sm">{["Discover","My learning","Profile","Skill goals",...(user?.role==="ADMIN"?["Admin"]:[])].map(x=><button key={x} onClick={()=>{B(x);D(null)}}>{x}</button>)}</nav><div className="flex gap-2"><Search/><input value={q} onChange={e=>Q(e.target.value)} placeholder="Search courses" className="w-32 bg-transparent outline-none"/>{user?<><span className="hidden self-center text-sm text-slate-600 sm:inline">{user.name}</span><button aria-label="Sign out" onClick={()=>{localStorage.removeItem("token");localStorage.removeItem("user");T("");U(null);E([]);D(null)}} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-slate-100">Sign out</button></>:<button onClick={sign} className="rounded-full bg-ink px-4 py-2 text-white">Sign in</button>}</div></div></header><main className="mx-auto max-w-7xl px-5 py-8">{msg&&<p className="mb-4 rounded-xl bg-lime/60 p-3">{msg}</p>}{detail?<><button onClick={()=>D(null)} className="mb-4 text-moss">← Back to courses</button><div className="grid gap-6 lg:grid-cols-[1.4fr_.8fr]"><section className="rounded-3xl bg-ink p-8 text-white"><span className="pill">{detail.level}</span><h1 className="mt-4 text-4xl font-bold">{detail.title}</h1><p className="mt-4 text-white/70">{detail.description}</p><button onClick={()=>enroll(detail)} className="mt-6 rounded-full bg-lime px-5 py-3 font-bold text-ink">Enroll in course</button><div className="mt-3 flex flex-wrap gap-2"><button onClick={async()=>{const t=localStorage.getItem("token");if(!t){alert("Sign in first.");return}await fetch(API+"/wishlists/"+detail.id,{method:"PUT",headers:{Authorization:"Bearer "+t}});alert("Saved to your wishlist.")}} className="rounded-full border border-white/30 px-4 py-2 text-sm">Save to wishlist</button><button onClick={async()=>{const t=localStorage.getItem("token");if(!t){alert("Sign in first.");return}const stars=Number(prompt("Rate this course from 1 to 5"));if(stars<1||stars>5)return;await fetch(API+"/ratings/"+detail.id,{method:"POST",headers:{Authorization:"Bearer "+t,"Content-Type":"application/json"},body:JSON.stringify({stars})});alert("Thanks for your rating.")}} className="rounded-full border border-white/30 px-4 py-2 text-sm">Rate this course</button></div><h2 className="mb-3 mt-8 text-xl font-bold">Lessons</h2>{detail.lessons?.map((l:any)=><details key={l.id} className="mb-2 rounded-xl bg-white/10 p-4"><summary className="cursor-pointer">{l.title} · {Math.ceil(l.durationS/60)} min</summary>{l.videoUrl?<><LessonVideo url={l.videoUrl} title={l.title} onWatch={async v=>{if(v.duration&&v.currentTime/v.duration>=.9){const t=localStorage.getItem("token");if(!t)return;const es=await fetch(API+"/enrollments/me",{headers:{Authorization:"Bearer "+t}}).then(r=>r.json());const en=es.find((z:any)=>z.courseId===detail.id);if(en)await fetch(API+"/progress/"+en.id,{method:"PUT",headers:{Authorization:"Bearer "+t,"Content-Type":"application/json"},body:JSON.stringify({lessonId:l.id,secondsWatched:Math.floor(v.currentTime),completed:true})});await refreshEnrollments()}}}/><p className="mt-3 whitespace-pre-wrap text-sm">{l.contentMd}</p></>:<p className="mt-3 whitespace-pre-wrap text-sm">{l.contentMd}</p>}<button onClick={async()=>{const t=localStorage.getItem("token");if(!t){alert("Sign in and enroll to track progress.");return}const es=await fetch(API+"/enrollments/me",{headers:{Authorization:"Bearer "+t}}).then(r=>r.json());const en=es.find((z:any)=>z.courseId===detail.id);if(!en){alert("Enroll in this course first.");return}await fetch(API+"/progress/"+en.id,{method:"PUT",headers:{Authorization:"Bearer "+t,"Content-Type":"application/json"},body:JSON.stringify({lessonId:l.id,secondsWatched:l.durationS,completed:true})});await refreshEnrollments();alert("Lesson progress saved.")}} className="mt-3 rounded-full bg-lime px-3 py-2 text-xs font-bold text-ink">Mark lesson complete</button></details>)}{!token?<p className="mt-6 rounded-xl bg-white/10 p-4 text-sm">Sign in and enroll to track lessons and unlock the quiz.</p>:!currentEnrollment?<p className="mt-6 rounded-xl bg-white/10 p-4 text-sm">Enroll in this course to begin lessons and unlock the quiz.</p>:completedLessons<totalLessons?<div className="mt-6 rounded-xl bg-white/10 p-4"><h2 className="font-bold">Quiz locked</h2><p className="mt-1 text-sm text-white/70">Complete all {totalLessons} lessons first. Progress: {completedLessons}/{totalLessons}.</p></div>:<CourseQuiz courseId={detail.id} courseTitle={detail.title} learner={user?.name||user?.email||"Learner"} token={token} onCompleted={refreshEnrollments}/> }</section><aside><h2 className="text-xl font-bold">Similar courses</h2><Similar id={detail.id} open={id=>D(courses.find(c=>c.id===id)||null)}/></aside></div></>:tab==="Profile"?<Profile user={user} token={token}/>:tab==="My learning"?<><h1 className="text-4xl font-bold">Your learning</h1><div className="mt-6 grid gap-4 md:grid-cols-3">{enrolled.map(e=><article key={e.id} className="card p-5"><b>{e.course.title}</b>{e.status==="COMPLETED"&&<p className="mt-2 rounded-full bg-lime/50 px-3 py-1 text-xs font-bold">Certificate earned · LW-{e.id}</p>}<p className="mt-2 text-sm text-slate-500">{e.progress.filter((p:any)=>p.completed).length} / {e.course.lessons.length} lessons complete</p></article>)}{!enrolled.length&&<p>Sign in and enroll in a course to track your progress.</p>}</div></>:tab==="Skill goals"?<SkillGoals token={token} open={course=>fetch(API+"/courses/"+course.id).then(r=>r.json()).then(D).catch(()=>D(course))}/>:tab==="Admin"?<AdminDashboard token={token}/>:<><section className="relative overflow-hidden rounded-[30px] bg-ink px-8 py-12 text-white md:px-12"><div className="max-w-2xl"><span className="text-xs font-bold tracking-widest text-lime">YOUR NEXT CHAPTER STARTS HERE</span><h1 className="mt-5 text-5xl font-bold leading-tight">Small steps.<br/><i className="font-serif text-lime">Big possibilities.</i></h1><p className="mt-4 text-white/70">Build skills that move you forward. Discover courses picked for your interests and goals.</p><button onClick={()=>document.getElementById("catalog")?.scrollIntoView({behavior:"smooth"})} className="mt-6 rounded-full bg-lime px-5 py-3 font-bold text-ink">Explore courses <ArrowRight className="ml-2 inline" size={16}/></button></div></section><section className="mt-10"><div className="mb-5 flex justify-between"><h2 className="text-2xl font-bold">Picked for your next step</h2><span className="text-sm text-slate-500">Personalized for you</span></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{recs.slice(0,4).map(r=>courses.find(c=>c.id===r.id)).filter(Boolean).map((c:any,i:number)=><Card key={c.id} c={c} i={i} open={()=>D(c)}/>)}</div></section><section id="catalog" className="mt-12"><h2 className="mb-5 text-2xl font-bold">Explore the course library</h2><div className="mb-4 flex gap-2">{[["","All levels"],["BEGINNER","Beginner"],["INTERMEDIATE","Intermediate"],["ADVANCED","Advanced"]].map(([value,label])=><button key={value} onClick={()=>L(value)} className="pill">{label}</button>)}</div><div className="my-4 flex flex-wrap gap-3"><input aria-label="Filter by skill" value={skill} onChange={e=>K(e.target.value)} placeholder="Filter by skill" className="rounded-xl border px-3 py-2 text-sm"/><input aria-label="Filter by tag" value={tag} onChange={e=>G(e.target.value)} placeholder="Filter by tag" className="rounded-xl border px-3 py-2 text-sm"/><label className="flex items-center gap-2 text-sm">Minimum rating<input aria-label="Minimum rating" type="number" min="0" max="5" step="0.5" value={rating} onChange={e=>V(e.target.value)} className="w-20 rounded-xl border px-3 py-2"/></label></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{visible.map((c,i)=><Card key={c.id} c={c} i={i} open={()=>{D(c);if(token)fetch(API+"/interactions",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({courseId:c.id,event:"course_click"})})}}/>)}</div></section><section className="mt-12 grid gap-4 md:grid-cols-3"><div className="card bg-[#eaf0e7] p-6"><Target/><h3 className="mt-3 font-bold">Close your skill gaps</h3><p className="mt-2 text-sm text-slate-600">Map courses to the skills you want to build.</p><button onClick={()=>B("Skill goals")} className="mt-3 font-bold text-moss">Set a learning goal →</button></div><div className="card p-6"><BookOpen/><h3 className="mt-3 font-bold">Progress that feels possible</h3><p className="mt-2 text-sm text-slate-600">Break goals into lessons and milestones.</p></div><div className="card p-6"><Star/><h3 className="mt-3 font-bold">Personalized discovery</h3><p className="mt-2 text-sm text-slate-600">Recommendations learn from your activity.</p></div></section></>}</main><footer className="mt-10 border-t bg-white p-7 text-center text-sm text-slate-500">© 2026 Learnwell · Curiosity, meet consistency.</footer></>}
function Card({c,i,open}:{c:Course;i:number;open:()=>void}){return <button onClick={open} className="card text-left transition hover:-translate-y-1 hover:shadow-lg"><div className="relative flex h-40 items-end overflow-hidden bg-ink p-4">{c.thumbUrl&&<img src={c.thumbUrl} alt="" className="absolute inset-0 h-full w-full object-cover"/>}<div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent"/><span className="pill relative bg-white/90">{c.level?.toLowerCase()}</span></div><div className="p-4"><h3 className="font-bold">{c.title}</h3><p className="mt-2 line-clamp-2 min-h-10 text-xs text-slate-500">{c.description}</p><div className="mt-3 flex gap-1">{c.skills?.slice(0,2).map(s=><span key={s.name} className="pill">{s.name}</span>)}</div><div className="mt-4 flex justify-between border-t pt-3 text-xs text-slate-500"><span>{c.lessons?.length||0} lessons</span><span><Star size={13} className="inline fill-amber-400 text-amber-400"/> {c.averageRating?.value?.toFixed(1)||"New"}</span></div></div></button>}
function Profile({user,token}:{user:any;token:string}){const[w,W]=useState<any[]>([]),[certs,C]=useState<any[]>([]);useEffect(()=>{if(token){const h={Authorization:"Bearer "+token};fetch(API+"/wishlists/me",{headers:h}).then(r=>r.json()).then(W).catch(()=>{});fetch(API+"/certificates/me",{headers:h}).then(r=>r.json()).then(C).catch(()=>{})}},[token]);if(!user)return <section><h1 className="text-4xl font-bold">Your profile</h1><p className="mt-3 text-slate-600">Sign in to see your profile, saved courses, and certificates.</p></section>;return <section><p className="text-xs font-bold uppercase tracking-widest text-moss">Your learning identity</p><h1 className="mt-2 text-4xl font-bold">{user.name||"Learner profile"}</h1><div className="card mt-5 max-w-xl p-6"><p>{user.email}</p><p className="mt-2 text-sm text-slate-500">Role: {user.role?.toLowerCase()}</p></div><h2 className="mb-3 mt-8 text-2xl font-bold">Saved courses</h2><div className="grid gap-3 sm:grid-cols-2">{w.map(x=><div className="card p-4" key={x.id}><b>{x.course.title}</b><p className="mt-1 text-sm text-slate-500">{x.course.level?.toLowerCase()}</p></div>)}</div>{!w.length&&<p className="text-sm text-slate-500">No saved courses yet.</p>}<h2 className="mb-3 mt-8 text-2xl font-bold">Certificates</h2><div className="space-y-2">{certs.map(x=><div className="card p-4" key={x.id}><b>{x.courseTitle}</b><p className="mt-1 text-sm text-slate-500">Certificate {x.certificateId} · {new Date(x.completedAt).toLocaleDateString()}</p></div>)}</div>{!certs.length&&<p className="text-sm text-slate-500">Complete a course to earn your first certificate.</p>}</section>}function AdminDashboard({token}:{token:string}){const[data,D]=useState<any>(null),[message,M]=useState("");useEffect(()=>{if(token)fetch(API+"/admin/analytics",{headers:{Authorization:"Bearer "+token}}).then(r=>r.json()).then(D).catch(()=>{})},[token]);async function action(path:string){const r=await fetch(API+path,{method:"POST",headers:{Authorization:"Bearer "+token}});const j=await r.json();M(JSON.stringify(j));if(path.includes("analytics"))D(j)}return <section><h1 className="text-4xl font-bold">Admin dashboard</h1><p className="mt-2 text-slate-600">Platform health and discovery operations.</p><div className="mt-6 grid gap-4 sm:grid-cols-3">{Object.entries(data||{}).map(([k,v])=><div className="card p-5" key={k}><p className="text-xs uppercase text-slate-500">{k}</p><b className="mt-2 block text-2xl">{typeof v==="number"&&v<=1?`${Math.round(v*100)}%`:String(v)}</b></div>)}</div><div className="mt-6 flex flex-wrap gap-3"><button onClick={()=>action("/admin/search/reindex")} className="rounded-full bg-ink px-5 py-3 text-white">Reindex courses</button><button onClick={()=>action("/admin/reco/refresh")} className="rounded-full bg-moss px-5 py-3 text-white">Refresh recommendations</button></div>{message&&<pre className="mt-4 overflow-auto rounded-xl bg-white p-4 text-xs">{message}</pre>}</section>}
function Similar({id,open}:{id:string;open:(id:string)=>void}){const[x,X]=useState<any[]>([]);useEffect(()=>{fetch(`${RECO}/recommend/similar?course_id=${id}`).then(r=>r.json()).then(j=>X(j.items||[])).catch(()=>{})},[id]);return <div className="mt-3 space-y-2">{x.map(a=><button key={a.id} onClick={()=>open(a.id)} className="card w-full p-4 text-left">{a.course?.title||a.id}</button>)}</div>}
function youtubeEmbedUrl(source:string):string|null {
  try {
    const parsed=new URL(source);
    const host=parsed.hostname.toLowerCase();
    if(host!=="youtu.be"&&!host.endsWith(".youtu.be")&&host!=="youtube.com"&&!host.endsWith(".youtube.com")) return null;
    const id=host==="youtu.be"?parsed.pathname.slice(1):parsed.pathname.startsWith("/embed/")?parsed.pathname.split("/")[2]:parsed.searchParams.get("v");
    if(!id) return null;
    const params=new URLSearchParams();
    const start=parsed.searchParams.get("start")||parsed.searchParams.get("t");
    const end=parsed.searchParams.get("end");
    if(start){const seconds=Number.parseInt(start.replace(/\D/g,""),10);if(Number.isFinite(seconds))params.set("start",String(seconds));}
    if(end){const seconds=Number.parseInt(end,10);if(Number.isFinite(seconds))params.set("end",String(seconds));}
    const query=params.toString();
    return "https://www.youtube-nocookie.com/embed/"+encodeURIComponent(id)+(query?"?"+query:"");
  } catch {
    return null;
  }
}

function LessonVideo({url,title,onWatch}:{url:string;title:string;onWatch:(video:HTMLVideoElement)=>void}) {
  const embed=youtubeEmbedUrl(url);
  if(embed) return <iframe src={embed} title={title+" video lesson"} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="mt-3 aspect-video w-full rounded-xl"/>;
  return <video controls src={url} className="mt-3 w-full rounded-xl" onTimeUpdate={event=>onWatch(event.currentTarget)}/>;
}
function printCertificate(certificate:any,courseTitle:string,learner:string){const w=window.open("","_blank","width=980,height=720");if(!w)return;const esc=(v:string)=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]||c));const date=new Date(certificate.completedAt).toLocaleDateString();w.document.write(`<!doctype html><html><head><title>Certificate - ${esc(courseTitle)}</title><style>*{box-sizing:border-box}body{margin:0;padding:40px;background:#eef2ec;font-family:Georgia,serif;color:#172a25}.certificate{min-height:620px;border:12px double #55755f;background:#fff;padding:76px 64px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center}.brand{font:700 15px Arial,sans-serif;letter-spacing:6px;color:#55755f}.eyebrow{margin-top:46px;font:12px Arial,sans-serif;letter-spacing:4px;color:#66776f}.title{font-size:44px;margin:16px 0}.name{font-size:38px;color:#345c48;border-bottom:1px solid #b5c4b7;padding:0 36px 12px}.course{font-size:24px;margin:26px 0 10px}.meta{font:13px Arial,sans-serif;color:#607068;margin-top:40px}@media print{body{background:white;padding:0}.certificate{min-height:94vh}}</style></head><body><main class="certificate"><div class="brand">LEARNWELL</div><div class="eyebrow">CERTIFICATE OF COMPLETION</div><h1 class="title">This is awarded to</h1><div class="name">${esc(learner)}</div><p>for successfully completing</p><div class="course">${esc(courseTitle)}</div><div class="meta">Awarded ${esc(date)} &nbsp; · &nbsp; Certificate ID ${esc(certificate.certificateId)}</div></main><script>window.onload=()=>window.print()</script></body></html>`);w.document.close();}function CourseQuiz({courseId,courseTitle,learner,token,onCompleted}:{courseId:string;courseTitle:string;learner:string;token:string;onCompleted:()=>void}) {
  const [quiz,setQuiz]=useState<any>(null);
  const [answers,setAnswers]=useState<number[]>([]);
  const [result,setResult]=useState<any>(null);
  const [certificate,setCertificate]=useState<any>(null);
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);

  useEffect(()=>{
    let active=true;
    fetch(API+"/courses/"+courseId).then(response=>response.json()).then(async course=>{
      const quizId=course.quizzes?.[0]?.id;
      if(!quizId) throw new Error("This course does not have a quiz yet.");
      const response=await fetch(API+"/quizzes/"+quizId);
      const data=await response.json();
      if(!response.ok) throw new Error(data.message||"The quiz could not be loaded.");
      if(active) setQuiz(data);
    }).catch(error=>{if(active)setMessage(error instanceof Error?error.message:"The quiz could not be loaded.");});
    return ()=>{active=false;};
  },[courseId]);

  async function submit() {
    if(!token){window.location.assign("/auth");return;}
    if(!quiz||answers.length!==quiz.items.length||answers.some(value=>value===undefined)){
      setMessage("Choose an answer for every question before submitting.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const response=await fetch(API+"/quizzes/"+quiz.id+"/attempts",{
        method:"POST",
        headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},
        body:JSON.stringify({answers}),
      });
      const data=await response.json();
      if(!response.ok) throw new Error(data.message||"Your answers could not be submitted.");
      setResult(data);
      if(data.passed){await onCompleted();const certResponse=await fetch(API+"/certificates/me",{headers:{Authorization:"Bearer "+token}});if(certResponse.ok){const certs=await certResponse.json();setCertificate(certs.find((item:any)=>item.courseId===courseId)||null);}}
      setMessage(data.passed?"You passed. Course completion and your certificate are now updated.":"You did not reach the pass mark. Review the lessons and try again.");
    } catch(error) {
      setMessage(error instanceof Error?error.message:"Your answers could not be submitted.");
    } finally {
      setBusy(false);
    }
  }

  if(message&&!quiz)return <p role="alert" className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">{message}</p>;
  if(!quiz)return <p className="mt-5 text-sm text-slate-500">Loading course quiz…</p>;
  return <section className="mt-6 rounded-2xl bg-white p-5 text-ink">
    <h2 className="text-xl font-bold">{quiz.title}</h2>
    <p className="mt-1 text-sm text-slate-600">Choose one answer for each question. Pass mark: {quiz.passPct}%.</p>
    <div className="mt-4 space-y-5">
      {quiz.items.map((item:any,index:number)=><fieldset key={index} className="rounded-xl border border-slate-200 p-4">
        <legend className="px-1 font-semibold">{index+1}. {item.q}</legend>
        <div className="mt-2 space-y-2">
          {item.options.map((option:string,optionIndex:number)=><label key={optionIndex} className="flex cursor-pointer items-start gap-2 rounded-lg p-2 text-sm hover:bg-slate-50">
            <input type="radio" name={"quiz-question-"+index} value={optionIndex}
              onChange={()=>{setAnswers(previous=>{const next=[...previous];next[index]=optionIndex;return next;});setResult(null);}}
              className="mt-0.5 accent-emerald-800"/>
            <span>{option}</span>
          </label>)}
        </div>
      </fieldset>)}
    </div>
    <button onClick={submit} disabled={busy||answers.filter(value=>value!==undefined).length!==quiz.items.length}
      className="mt-5 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white disabled:opacity-50">
      {busy?"Submitting…":"Submit answers"}
    </button>
    {result&&<div className={"mt-4 rounded-xl p-4 text-sm font-semibold "+(result.passed?"bg-emerald-50 text-emerald-900":"bg-amber-50 text-amber-900")}><p>Score: {result.scorePct}% · {result.passed?"Passed":"Not passed"}</p>{result.passed&&<div className="mt-3 border-t border-emerald-200 pt-3"><p className="text-lg font-bold">{certificate?"Certificate earned":"Course passed"}</p><p className="mt-1">{courseTitle} · Awarded to {learner}</p><p className="mt-1 font-mono text-xs">{certificate?`Certificate ID: ${certificate.certificateId}`:"Your certificate is being prepared. Open My learning in a moment."}</p>{certificate&&<button type="button" onClick={()=>printCertificate(certificate,courseTitle,learner)} className="mt-3 rounded-full bg-emerald-900 px-4 py-2 text-white print:hidden">Print / Save certificate</button>}</div>}</div>}
    {message&&<p role="status" className="mt-3 text-sm text-slate-700">{message}</p>}
  </section>;
}
function SkillGoals({token,open}:{token:string;open:(course:Course)=>void}) {
  const [have,setHave]=useState("");
  const [gain,setGain]=useState("");
  const [items,setItems]=useState<any[]>([]);
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);

  async function buildPath() {
    const userSkills=have.split(",").map(value=>value.trim()).filter(Boolean);
    const targetSkills=gain.split(",").map(value=>value.trim()).filter(Boolean);
    if (!userSkills.length || !targetSkills.length) {
      setItems([]);
      setMessage("Enter at least one skill you have and one skill you want to gain.");
      return;
    }
    setBusy(true);
    setMessage("");
    setItems([]);
    try {
      for (const [path,skills] of [["skills/me",userSkills],["skills/targets",targetSkills]] as [string,string[]][]) {
        const saved=await fetch(API+"/"+path,{
          method:"PUT",
          headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},
          body:JSON.stringify({skills}),
        });
        if (!saved.ok) throw new Error("Your skill goals could not be saved. Please sign in again and retry.");
      }
      const response=await fetch(RECO+"/recommend/skillgap",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({user_skills:userSkills,target_skills:targetSkills}),
      });
      const result=await response.json();
      if (!response.ok) throw new Error(result.detail||"The learning path service is unavailable. Please try again.");
      const recommendations=result.items||[];
      setItems(recommendations);
      setMessage(recommendations.length
        ? "Your learning path is ready. Start with a course that covers a skill you want to gain."
        : "No matching course is available for those skills yet. Try another skill or check back as the catalog grows.");
    } catch(error) {
      setMessage(error instanceof Error?error.message:"We could not build your learning path. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return <section className="max-w-2xl">
    <h1 className="text-4xl font-bold">Your skill goals</h1>
    <p className="mt-3 text-slate-600">Tell us what you know and what you want to learn. We will suggest courses that cover your missing skills.</p>
    <div className="card mt-6 space-y-4 p-6">
      <label className="block text-sm font-bold">Skills you have
        <input value={have} onChange={event=>setHave(event.target.value)} placeholder="Python, SQL" className="mt-2 w-full rounded-xl border p-3 font-normal"/>
      </label>
      <label className="block text-sm font-bold">Skills to gain
        <input value={gain} onChange={event=>setGain(event.target.value)} placeholder="Analytics, Machine Learning" className="mt-2 w-full rounded-xl border p-3 font-normal"/>
      </label>
      <button onClick={buildPath} disabled={busy||!token} className="rounded-full bg-ink px-5 py-3 text-white disabled:opacity-50">
        {busy?"Finding courses…":"Find my learning path"}
      </button>
      {!token&&<p className="text-sm text-slate-600">Sign in to save your skill goals and get a learning path.</p>}
      {message&&<p role="status" className="rounded-xl bg-lime/40 p-3 text-sm">{message}</p>}
    </div>
    {items.length>0&&<div className="mt-6 space-y-3">
      <h2 className="text-xl font-bold">Recommended courses for your goals</h2>
      {items.map(item=>item.course&&<button key={item.id} onClick={()=>open(item.course)} className="card block w-full p-5 text-left transition hover:shadow-md">
        <span className="font-bold">{item.course.title}</span>
        <p className="mt-2 text-sm text-slate-600">{item.course.description}</p>
        <p className="mt-3 text-xs font-semibold text-moss">Skills: {(item.course.skills||[]).join(", ")}</p>
        <span className="mt-3 inline-block text-sm font-bold text-moss">Open course →</span>
      </button>)}
    </div>}
  </section>;
}
