import os,json,glob,time,re,mimetypes,urllib.request as r,urllib.error as ue
U=os.environ["U"].rstrip("/");K=os.environ["K"]
EX=("questions","quiz","mid","final","mock");FREE_Q=10
class Err(Exception):
    def __init__(s,code,body):super().__init__("%s %s"%(code,body));s.code=code;s.body=body
def call(m,path,body=None,prefer=None,raw=None,ct="application/json",base="/rest/v1/",extra=None):
    h={"apikey":K,"Content-Type":ct}
    if prefer:h["Prefer"]=prefer
    if extra:h.update(extra)
    data=raw if raw is not None else (json.dumps(body).encode() if body is not None else None)
    q=r.Request(U+base+path,method=m,headers=h,data=data)
    try:
        with r.urlopen(q) as x:
            t=x.read().decode();return json.loads(t) if t else None
    except ue.HTTPError as e:raise Err(e.code,e.read().decode())
def adaptive(m,path,rows,prefer=None):
    rows=[dict(x) for x in rows]
    for _ in range(10):
        try:return call(m,path,rows,prefer)
        except Err as e:
            mm=re.search(r"Could not find the '(\w+)' column",e.body)
            if e.code==400 and mm:
                c=mm.group(1);print("  note: column '%s' not in database, skipped"%c)
                for x in rows:x.pop(c,None)
            else:raise SystemExit("FAILED %s %s: %s"%(m,path,e))
    raise SystemExit("too many missing columns")
def fetch(table,cols,extra="&limit=10000"):
    try:return call("GET","%s?select=%s%s"%(table,cols,extra)) or [],True
    except Err:
        base=cols.replace(",edited_in_app","")
        try:return call("GET","%s?select=%s%s"%(table,base,extra)) or [],False
        except Err as e:raise SystemExit("FAILED read %s: %s"%(table,e))
for f in glob.glob("content/media/**/*",recursive=True):
    if os.path.isfile(f) and not f.endswith(".gitkeep"):
        rel=os.path.relpath(f,"content/media").replace(os.sep,"/")
        try:
            call("POST","content-media/"+rel,raw=open(f,"rb").read(),ct=mimetypes.guess_type(f)[0] or "application/octet-stream",base="/storage/v1/object/",extra={"x-upsert":"true"});print("media",rel)
        except Err as e:print("WARN media %s not uploaded: %s"%(rel,e))
files=[f for f in sorted(glob.glob("content/**/*.json",recursive=True)) if os.path.basename(f)!="settings.json"]
subjects={}
for f in files:
    c=json.load(open(f,encoding="utf-8"),strict=False)
    if "chapters" in c:
        subjects[(int(c.get("year",1)),int(c.get("semester",1)),c.get("name") or c.get("course"))]=c
    else:
        k=(int(c.get("year",1)),int(c.get("semester",1)),c.get("course","General"))
        s=subjects.setdefault(k,{"name":k[2],"year":k[0],"semester":k[1],"chapters":[]});s["chapters"].append(c)
ex_courses,hc=fetch("courses","id,year,semester,title,edited_in_app")
ex_chs,hh=fetch("chapters","id,course_id,no,edited_in_app")
ecourse={(c["year"],c["semester"],c["title"]):c for c in ex_courses}
ech={(c["course_id"],c["no"]):c for c in ex_chs}
keep_c=set();keep_ch=set()
for (y,s,name),sub in subjects.items():
    cur=ecourse.get((y,s,name))
    if cur and cur.get("edited_in_app"):
        cid=cur["id"];print("SKIP course (edited in app):",name)
    else:
        row={"year":y,"semester":s,"title":name,"name_am":sub.get("name_am"),"slug":sub.get("slug"),"price":sub.get("price"),"tracks":sub.get("tracks"),"sort":sub.get("sort")}
        row={k:v for k,v in row.items() if v is not None}
        cid=adaptive("POST","courses?on_conflict=year,semester,title",[row],"resolution=merge-duplicates,return=representation")[0]["id"]
    keep_c.add(cid)
    for c in sub["chapters"]:
        no=int(c["no"]);free=bool(c["is_free"]) if "is_free" in c else (bool(c["free"]) if "free" in c else no==1)
        cc=ech.get((cid,no));keep_ch.add((cid,no))
        if cc and cc.get("edited_in_app"):print("SKIP chapter (edited in app):",name,no);continue
        chid=adaptive("POST","chapters?on_conflict=course_id,no",[{k:v for k,v in {"course_id":cid,"no":no,"title":c["title"],"title_am":c.get("title_am"),"is_free":free}.items() if v is not None}],"resolution=merge-duplicates,return=representation")[0]["id"]
        flt="chapter_content?chapter_id=eq.%d"%chid
        if hh:flt+="&or=(edited_in_app.is.null,edited_in_app.eq.false)"
        call("DELETE",flt)
        rows=[]
        for it in c["items"]:
            d=it["data"];base={"chapter_id":chid,"kind":it["kind"],"title":it["title"]}
            if it.get("title_am"):base["title_am"]=it["title_am"]
            if it["kind"] in EX:
                qs=d.get("items",[]);tot=len(qs)
                if free:rows.append(dict(base,part=0,premium_part=False,data=dict(d,total=tot)))
                elif tot>FREE_Q:
                    rows.append(dict(base,part=0,premium_part=False,data=dict(d,items=qs[:FREE_Q],total=tot)))
                    rows.append(dict(base,part=1,premium_part=True,data=dict(d,items=qs[FREE_Q:])))
                else:rows.append(dict(base,part=0,premium_part=True,data=dict(d,total=tot)))
            else:rows.append(dict(base,part=0,premium_part=not free,data=d))
        if rows:adaptive("POST","chapter_content",rows)
        print("OK",name,"Y%d S%d"%(y,s),"chapter",no,"free" if free else "premium")
for ch in ex_chs:
    if (ch["course_id"],ch["no"]) not in keep_ch and not ch.get("edited_in_app"):
        call("DELETE","chapters?id=eq.%d"%ch["id"]);print("Removed chapter",ch["id"])
for co in ex_courses:
    if co["id"] not in keep_c and not co.get("edited_in_app"):
        call("DELETE","courses?id=eq.%d"%co["id"]);print("Removed course",co["id"])
if os.path.exists("content/settings.json"):
    st=json.load(open("content/settings.json",encoding="utf-8"))
    force=os.environ.get("FORCE_SETTINGS")=="1"
    call("POST","settings?on_conflict=key",[{"key":k,"value":str(v)} for k,v in st.items()],"resolution=merge-duplicates" if force else "resolution=ignore-duplicates")
    print("OK settings (%s)"%("overwritten" if force else "new keys only"))
call("PATCH","content_version?id=eq.1",{"version":int(time.time())})
print("Done. Users will see the update banner.")
