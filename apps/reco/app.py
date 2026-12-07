from fastapi import FastAPI,HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
from pydantic import BaseModel,Field
from typing import Any
from collections import Counter,defaultdict
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np
app=FastAPI(title="Learning course recommender",version="1.0")
app.add_middleware(CORSMiddleware,allow_origins=os.getenv("WEB_ORIGINS","http://localhost:3000").split(","),allow_credentials=True,allow_methods=["*"],allow_headers=["*"])
courses=[];events=[];byid={};matrix=None;pop=Counter()
class Load(BaseModel): courses:list[dict[str,Any]];events:list[dict[str,Any]]
class Gap(BaseModel): user_skills:list[str]=[];target_skills:list[str];k:int=Field(12,ge=1,le=100)
def text(c):return " ".join([str(c.get("title","")),str(c.get("description",c.get("desc","")))," ".join(c.get("tags") or [])," ".join(c.get("skills") or [])])
@app.get("/health")
def health():return {"ok":True,"courses":len(courses),"events":len(events)}
@app.post("/_load")
def load(d:Load):
 global courses,events,byid,matrix,pop
 courses=d.courses;events=d.events;byid={str(c["id"]):c for c in courses};pop=Counter(str(e.get("courseId",e.get("course_id",""))) for e in events)
 matrix=TfidfVectorizer(max_features=20000,ngram_range=(1,2),stop_words="english").fit_transform([text(c) for c in courses]) if courses else None
 return {"ok":True,"courses":len(courses),"events":len(events)}
def similar(cid,k):
 if cid not in byid:raise HTTPException(404,"Course not found")
 scores=cosine_similarity(matrix[next(i for i,c in enumerate(courses) if str(c["id"])==cid)],matrix).ravel() if matrix is not None else []
 return [(str(courses[i]["id"]),float(scores[i])) for i in np.argsort(-scores) if str(courses[i]["id"])!=cid][:k]
def output(rows):return [{"id":i,"score":round(float(s),5),"course":byid.get(i)} for i,s in rows]
@app.get("/recommend/similar")
def rec_similar(course_id:str,k:int=12):return {"items":output(similar(course_id,min(100,max(1,k))))}
@app.get("/recommend/user")
def rec_user(user_id:str,k:int=12):
 k=min(100,max(1,k));hist=Counter();co=defaultdict(set);usercourses=defaultdict(set);weights={"view":1,"wishlist":3,"enroll":6,"start_lesson":2,"finish_lesson":4,"rate":3}
 for e in events:
  u=str(e.get("userId",e.get("user_id","")));c=str(e.get("courseId",e.get("course_id","")));co[c].add(u);usercourses[u].add(c)
  if u==user_id:hist[c]+=weights.get(e.get("event"),1)
 scores=defaultdict(float)
 if hist:
  for seed,w in hist.items():
   if seed in byid:
    for c,s in similar(seed,60):scores[c]+=w*s
   for c,users in co.items():
    if c!=seed:scores[c]+=w*sum(seed in usercourses[u] for u in users)*.15
  for c in hist:scores.pop(c,None)
 else:
  for c,n in pop.items():scores[c]=float(n)
 for c in byid:
  if c not in hist:scores[c]+=pop[c]*.03
 return {"strategy":"hybrid-content-collaborative" if hist else "popular-cold-start","items":output(sorted(scores.items(),key=lambda x:(-x[1],x[0]))[:k])}
@app.post("/recommend/skillgap")
def gap(d:Gap):
 missing={s.casefold() for s in d.target_skills}-{s.casefold() for s in d.user_skills};rows=[]
 for c in courses:
  matched={s.casefold() for s in c.get("skills",[])}&missing
  if matched:rows.append((str(c["id"]),len(matched)+pop[str(c["id"])]*.01))
 return {"missingSkills":sorted(missing),"items":output(sorted(rows,key=lambda x:-x[1])[:d.k])}
