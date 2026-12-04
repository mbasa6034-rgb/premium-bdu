import {readFileSync,readdirSync,statSync} from 'node:fs';
import {join,relative,basename,sep} from 'node:path';

const URL_=(process.env.SUPABASE_URL||'').replace(/\/$/,'');
const KEY=process.env.SUPABASE_SERVICE_KEY;
if(!URL_||!KEY)throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_KEY secret');
const root=process.argv[2]||'course-data';
const H={apikey:KEY,Authorization:`Bearer ${KEY}`,'Content-Type':'application/json'};

async function api(path,method='GET',body,prefer='return=representation'){
  const r=await fetch(`${URL_}/rest/v1/${path}`,{method,headers:{...H,Prefer:prefer},body:body===undefined?undefined:JSON.stringify(body)});
  const t=await r.text();
  if(!r.ok)throw new Error(`${method} ${path} ${r.status} ${t}`);
  return t?JSON.parse(t):[];
}
const files=d=>readdirSync(d).flatMap(f=>{const p=join(d,f);return statSync(p).isDirectory()?files(p):p.endsWith('.json')?[p]:[]});
const enc=encodeURIComponent;
const slugify=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const ok=x=>x&&x.q&&Array.isArray(x.o)&&x.o.length>=2&&x.o.length<=4&&Number.isInteger(x.a)&&x.a>=0&&x.a<x.o.length;
const clean=x=>({q:String(x.q),o:x.o.map(String),a:x.a,explain:String(x.explain||''),steps:Array.isArray(x.steps)?x.steps.map(String):undefined,level:x.level||undefined});

const groups={};
for(const f of files(root)){
  const j=JSON.parse(readFileSync(f,'utf8'));
  const parts=relative(root,f).split(sep);
  const course=String(j.course||(parts.length>1?parts[0]:'General')).trim();
  const chapter=String(j.chapter||basename(f,'.json')).trim();
  const g=(groups[course+'||'+chapter]??={course,chapter,notes:null,practice:null,questions:[]});
  if(j.notes?.html)g.notes=j.notes.html;
  if(Array.isArray(j.practice)&&j.practice.length)g.practice=j.practice;
  if(Array.isArray(j.questions))g.questions.push(...j.questions);
}

for(const g of Object.values(groups)){
  let [c]=await api(`courses?select=id&title=eq.${enc(g.course)}`);
  if(!c)[c]=await api('courses','POST',{title:g.course,name:g.course,slug:slugify(g.course),year:1,semester:1});
  const no=parseInt((g.chapter.match(/\d+/)||['0'])[0],10);
  let [ch]=await api(`chapters?select=id&course_id=eq.${c.id}&title=eq.${enc(g.chapter)}`);
  if(!ch)[ch]=await api('chapters','POST',{course_id:c.id,title:g.chapter,no});
  await api(`chapter_content?chapter_id=eq.${ch.id}&kind=in.(notes,practice,questions)`,'DELETE');
  const qs=[...new Map(g.questions.sort((a,b)=>(a.id||0)-(b.id||0)).filter(ok).map(x=>[x.q,clean(x)])).values()];
  const pr=(g.practice||[]).filter(ok).map(clean);
  const rows=[];
  if(g.notes)rows.push({chapter_id:ch.id,kind:'notes',title:'Premium notes',part:0,data:{html:g.notes}});
  if(pr.length)rows.push({chapter_id:ch.id,kind:'practice',title:'Practice exam',part:0,data:{items:pr}});
  if(qs.length)rows.push({chapter_id:ch.id,kind:'questions',title:'Practice questions',part:0,data:{items:qs}});
  if(rows.length)await api('chapter_content','POST',rows,'return=minimal');
  console.log(`OK ${g.course} > ${g.chapter}: notes ${g.notes?1:0}, practice ${pr.length}, questions ${qs.length}`);
}

const [cv]=await api('content_version?select=version&id=eq.1');
await api('content_version?on_conflict=id','POST',{id:1,version:(cv?.version||0)+1},'resolution=merge-duplicates,return=minimal').catch(e=>console.warn(e.message));
console.log('content_version bumped');
