// IAPES standalone Techstrota sample edition. No network requests or real authentication.
const KEY = 'iapes-techstrota-v1';
const LEGACY_KEY = 'iapes-demo-v1';
const USER = 'Techstrota-INTERN-001';
const now = () => new Date().toISOString();
const today = () => new Date().toLocaleDateString('en-CA', {timeZone:'Asia/Kolkata'});
const uid = () => window.crypto?.randomUUID?.() || `Techstrota-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const clone = x => JSON.parse(JSON.stringify(x));
const ok = (data = null, count = null) => ({data, error:null, count});
const fail = message => ({data:null,error:{message}});
function seed() {
  const names = Array(4).fill('Techstrota');
  const profiles = names.map((name,i)=>({id:i===0?USER:`Techstrota-INTERN-${String(i+1).padStart(3,'0')}`,name,email:`intern${i+1}@techstrota.example`,mobile:'0000000000',college:'Techstrota College',course:'BCA',domain:['Web Development','Python Development','Cyber Security','Web Development'][i],batch:'Techstrota-B01',role:'intern',status:'active',email_verified:true}));
  const candidates = ['Selected','Shortlisted','Applied','Under Review'].map((status,i)=>({id:`candidate-${i+1}`,reference:`Techstrota-APP-00${i+1}`,name:names[i],email:profiles[i].email,phone:'0000000000',college:'Techstrota College',course:'BCA',domain:profiles[i].domain,status,preferred_start_date:'2026-12-01',created_at:`2026-11-${20+i}T10:00:00Z`,source:'Techstrota',owner_id:USER}));
  const doc = {recipient_name:names[0],domain:'Web Development',organization:'Techstrota',start_date:'2026-12-01',end_date:'2026-12-21',issue_date:'2026-12-12',authorized_by:'Techstrota Mentor',is_demo:true,description:'Techstrota sample document for testing only.'};
  const offer={...doc,id:'offer-1',candidate_id:candidates[0].id,intern_id:USER,document_type:'Offer Letter',document_number:'Techstrota-OFFER-001',position:'Web Development Intern',mode:'Offline',status:'Issued'};
  const members=profiles.slice(0,3).map((p,i)=>({id:p.id,intern_id:p.id,name:p.name,domain:p.domain,email:p.email,member_role:['Frontend Developer','Backend Developer','Tester'][i],role:['Frontend Developer','Backend Developer','Tester'][i]}));
  const dates=Array.from({length:8},(_,i)=>`2026-12-${String(i+1).padStart(2,'0')}`);
  return {profiles,candidate_applications:candidates,
    intern_tasks:['Build responsive navbar','Create dashboard','Test application','Write project report'].map((title,i)=>({id:`task-${i+1}`,intern_id:USER,title,description:`Techstrota assignment: ${title}.`,deadline:`2026-12-${12+i*2}`,priority:['High','Medium','High','Low'][i],status:['Completed','In Progress','Pending','Completed'][i],created_at:`2026-12-0${i+1}T09:00:00Z`})),
    intern_attendance:profiles.flatMap(p=>[...new Set([...dates,today()])].map((date,i)=>({id:uid(),intern_id:p.id,date,status:i===2?'Absent':i===5?'Leave':'Present',check_in:i===2||i===5?null:'09:00',check_out:i===2||i===5?null:'17:00'}))),
    intern_performance:[{id:'evaluation-1',intern_id:USER,technical_skills:90,communication:85,teamwork:92,problem_solving:88,time_management:86,mentor_name:'Techstrota Mentor',feedback:'Good progress and teamwork.',evaluated_at:now()}],
    logs:[{id:'log-1',intern_id:USER,date:'2026-12-01',hours:6,activity:'Set up React project',learning:'React components and routing',status:'Approved',feedback:'Good work.'},{id:'log-2',intern_id:USER,date:'2026-12-02',hours:7,activity:'Built dashboard interface',learning:'Responsive layouts and state',status:'Submitted',feedback:''}],
    batches:[{id:'batch-1',batch_code:'Techstrota-B01',batch_name:'December Techstrota Batch',domain:'Web Development',mentor_name:'Techstrota Mentor',start_date:'2026-12-01',end_date:'2026-12-21',mode:'Offline',capacity:10,status:'Active'}],
    interviews:[{id:'interview-1',batch_name:'Techstrota Interview Batch',interviewer:'Techstrota Mentor',interview_date:'2026-12-01',interview_time:'10:00',mode:'Offline',venue:'Techstrota Training Room',instructions:'Bring a resume for the Techstrota interview.',candidates:candidates.slice(0,2).map((c,i)=>({id:`interview-candidate-${i+1}`,candidate_id:c.id,name:c.name,email:c.email,domain:c.domain,reference:c.reference,result:i===0?'Selected':'Scheduled',feedback:i===0?'Good communication':''}))}],
    projects:[{id:'project-1',project_name:'IAPES Techstrota Portal',description:'Internship management system Techstrota project.',project_type:'Web Application',technologies:['React','Bootstrap','JavaScript'],mentor_name:'Techstrota Mentor',deadline:'2026-12-21',status:'In Progress',members}],
    offers:[offer],documents:[{...doc,id:'certificate-1',intern_id:USER,document_type:'Completion Certificate',document_number:'Techstrota-CERT-001',status:'Issued'},{...doc,id:'letter-1',intern_id:USER,document_type:'Completion Letter',document_number:'Techstrota-LETTER-001',status:'Draft'}],
    manual:[{...doc,id:'manual-1',college:'Techstrota College',project_title:'IAPES Techstrota Portal',document_type:'Internship Certificate',document_number:'Techstrota-MANUAL-001',status:'Issued'}],
    candidate_documents:['Resume','College ID','Marksheet'].map((document_type,i)=>({id:`document-${i+1}`,application_id:candidates[0].id,uploaded_by:USER,document_type,file_name:`Techstrota-${i+1}.txt`,file_path:`sample/${i+1}`,status:i===0?'Verified':'Pending',uploaded_at:now()})),
    contact_enquiries:[{id:'enquiry-1',name:'Techstrota',email:'visitor@techstrota.example',mobile:'0000000000',subject:'Techstrota internship enquiry',message:'How can I join the next Techstrota internship batch?',status:'New',created_at:now()}],
    gallery_images:['Team Collaboration','Software Development','Mentor Guidance','Project Discussion','Project Presentation','Coding Practice','Practical Workshop','Team Meeting','Project Documentation','Group Collaboration','IT Office Environment','Techstrota Website Project'].map((title,i)=>({id:i+1,title,category:['Teamwork','Development','Training','Discussion','Training','Development','Training','Discussion','Teamwork','Teamwork','Development','Training'][i],image_url:`/images/${i+1}.png`,is_published:true})),
    task_submissions:[{id:'submission-1',task_id:'task-1',file_path:null,file_name:null,submission_url:null,remarks:'Responsive navbar completed for Techstrota.',submitted_at:now()}]};
}
let db;
// Rebrand both earlier stores, including relational IDs and known fictional emails.
// Preserve user-entered email addresses, file paths, URLs and ordinary record IDs.
function rebrandSaved(value, field = '') {
  if (Array.isArray(value)) return value.map(item => rebrandSaved(item, field));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, rebrandSaved(item, key)]));
  if (typeof value !== 'string') return value;
  // Migrate previous generated names without resetting saved records.
  if (/^(?:name|.*_name|recipient_name|candidateName|internName)$/i.test(field) && /^(?:(?:Aarav|Diya|Rohan|Meera) (?:Demo|Techstrota)|(?:Demo|Techstrota) (?:Intern|Visitor))$/i.test(value.trim())) return 'Techstrota';
  const oldInternId = /^demo-intern-(\d+)$/i.exec(value);
  if (oldInternId) return `Techstrota-INTERN-${oldInternId[1].padStart(3, '0')}`;
  if (/^demo-\d{10,}-[a-z0-9]+$/i.test(value)) return value.replace(/^demo-/i, 'Techstrota-');
  if (/^email$/i.test(field) || /_email$/i.test(field)) {
    return /^(intern[1-4]?|visitor)@example\.com$/i.test(value) ? value.replace(/@example\.com$/i, '@techstrota.example') : value;
  }
  if (/(?:^id$|_id$|_ids$|^file_path$|url$)/i.test(field)) return value;
  return value.replace(/IAPES Demo Organization/gi, 'Techstrota').replace(/\bdemo\b/gi, 'Techstrota');
}
try {
  const saved = localStorage.getItem(KEY);
  const legacy = localStorage.getItem(LEGACY_KEY);
  if (saved || legacy) db = rebrandSaved(JSON.parse(saved || legacy));
} catch (_) { /* use fresh seed */ }
if (!db || !Array.isArray(db.profiles)) db=seed();
function persist(){try{localStorage.setItem(KEY,JSON.stringify(db));}catch(_){/* in-memory fallback */}}
persist();
const rows = name => db[name] || (db[name]=[]);
const profile = id => db.profiles.find(p=>p.id===id)||{};
const internRows = () => db.profiles.map(p=>({...p}));
const enrich = r => ({...profile(r.intern_id),...r,intern_name:profile(r.intern_id).name});
const mine = table => rows(table).filter(r=>r.intern_id===USER);
function put(table, id, fields){const list=rows(table); const found=list.find(r=>r.id===id); if(found){Object.assign(found,fields);return found;} const record={id:id||uid(),created_at:now(),...fields};list.push(record);return record;}
function remove(table,id){db[table]=rows(table).filter(r=>r.id!==id);}
const params = a => Object.fromEntries(Object.entries(a).filter(([k])=>k.startsWith('p_')).map(([k,v])=>[k.slice(2),v]));
const user = {id:USER,email:profile(USER).email || 'intern1@techstrota.example',user_metadata:{name:profile(USER).name || 'Techstrota'}};
function stats(){const t=db.intern_tasks,a=db.intern_attendance;return {total_candidates:db.candidate_applications.length,total_interview_batches:db.interviews.length,total_offer_letters:db.offers.length,total_batches:db.batches.length,total_interns:db.profiles.length,active_interns:db.profiles.filter(p=>p.status==='active').length,pending_interns:db.profiles.filter(p=>p.status==='pending').length,inactive_interns:db.profiles.filter(p=>p.status==='inactive').length,total_projects:db.projects.length,attendance_records:a.length,present_records:a.filter(r=>r.status==='Present').length,absent_records:a.filter(r=>r.status==='Absent').length,leave_records:a.filter(r=>r.status==='Leave').length,present_today:a.filter(r=>r.date===today()&&r.status==='Present').length,logbook_entries:db.logs.length,total_working_hours:db.logs.reduce((s,r)=>s+Number(r.hours),0),total_tasks:t.length,completed_tasks:t.filter(r=>r.status==='Completed').length,pending_tasks:t.filter(r=>r.status==='Pending').length,in_progress_tasks:t.filter(r=>r.status==='In Progress').length,evaluated_interns:db.intern_performance.length,completion_documents:db.documents.length,issued_certificates:db.documents.filter(r=>r.status==='Issued').length,total_manual_certificates:db.manual.length};}
class Query {
  constructor(table){this.table=table;this.filters=[];this.orders=[];this.mode='read';this.opts={};}
  select(_columns,opts={}){this.opts=opts;return this;}
  eq(k,v){this.filters.push(r=>r[k]===v);return this;}
  order(k,opts={}){this.orders.push([k,opts.ascending!==false]);return this;}
  limit(n){this.max=n;return this;}
  range(a,b){this.start=a;this.max=b-a+1;return this;}
  single(){this.one=true;return this;}
  maybeSingle(){this.one=true;return this;}
  insert(v){this.mode='insert';this.payload=v;return this;}
  update(v){this.mode='update';this.payload=v;return this;}
  delete(){this.mode='delete';return this;}
  upsert(v,opts={}){this.mode='upsert';this.payload=v;this.conflict=opts.onConflict;return this;}
  execute(){let list=rows(this.table), result=list.filter(r=>this.filters.every(f=>f(r)));
    if(this.mode==='insert'||this.mode==='upsert'){result=[].concat(this.payload).map(v=>{let existing=this.mode==='upsert'&&list.find(r=>r[this.conflict||'id']===v[this.conflict||'id']);return put(this.table,existing?.id||v.id,this.table==='candidate_applications'?{reference:`Techstrota-APP-${uid().slice(0,8)}`,owner_id:USER,...v}:v);});}
    if(this.mode==='update')result.forEach(r=>Object.assign(r,this.payload));
    if(this.mode==='delete')result.forEach(r=>remove(this.table,r.id));
    if(this.mode!=='read')persist();
    result=clone(result);
    if(this.table==='profiles' && this.mode==='read') result=result.map(r=>r.id===USER?{...r,status:'active',...(/^\/admin(?:\/|$)/.test(window.location.pathname)?{role:'admin',name:'Techstrota Administrator'}:{role:'intern'})}:r);
    for(const [k,asc] of [...this.orders].reverse())result.sort((a,b)=>String(a[k]??'').localeCompare(String(b[k]??''))*(asc?1:-1));
    const count=result.length;result=result.slice(this.start||0,this.max==null?undefined:(this.start||0)+this.max);
    return ok(this.opts.head?null:this.one?result[0]||null:result,this.opts.count?count:null);
  }
  then(resolve,reject){return Promise.resolve().then(()=>this.execute()).then(resolve,reject);}
}
async function rpc(name,a={}){const p=params(a);let out=true;const candidates=db.candidate_applications;const intern=internRows();switch(name){
 case 'get_admin_dashboard_stats':case 'get_enterprise_dashboard_with_offers':out=stats();break;
 case 'get_my_candidate_applications':case 'get_my_document_applications':out=candidates.filter(r=>r.owner_id===USER);break;
 case 'get_my_candidate_interviews':out=db.interviews.flatMap(b=>b.candidates.map(c=>({...b,...c,candidate_name:c.name,batch_name:b.batch_name}))).filter(c=>candidates.some(r=>r.id===c.candidate_id&&r.owner_id===USER));break;
 case 'get_my_candidate_offer_letters':out=db.offers.filter(o=>candidates.some(c=>c.id===o.candidate_id&&c.owner_id===USER));break;
 case 'get_admin_interviews':out={batches:db.interviews,candidates};break;
 case 'get_admin_offer_letters':out={offers:db.offers,candidates:candidates.map(c=>({...c,offer_id:db.offers.find(o=>o.candidate_id===c.id)?.id})),interns:intern};break;
 case 'get_admin_batches':out={batches:db.batches.map(b=>({...b,assigned_count:intern.filter(i=>i.batch===b.batch_code).length})),interns:intern};break;
 case 'admin_list_intern_directory':out=intern;break;
 case 'get_admin_project_teams':out={projects:db.projects,interns:intern};break;
 case 'get_my_project_team':{const project=db.projects.find(x=>x.members.some(m=>m.intern_id===USER));out={project:project||null,members:project?.members||[]};break;}
 case 'get_admin_attendance':out=intern.map(i=>{const rec=db.intern_attendance.find(r=>r.intern_id===i.id&&r.date===p.date);const all=db.intern_attendance.filter(r=>r.intern_id===i.id);return {...i,...rec,intern_id:i.id,status:rec?.status||'',total_days:all.length,present_days:all.filter(r=>r.status==='Present').length};});break;
 case 'get_admin_logbook':out=db.logs.map(enrich);break;
 case 'get_my_logbook':out=mine('logs');break;
 case 'get_admin_tasks_evaluation':out={interns:intern,tasks:db.intern_tasks.map(enrich),evaluations:db.intern_performance.map(enrich)};break;
 case 'get_admin_completion_documents':out={documents:db.documents,interns:intern};break;
 case 'get_manual_certificates':out=db.manual;break;
 case 'get_my_certificates':out=[...mine('offers'),...mine('documents')];break;
 case 'is_contact_admin':out=true;break;
 case 'submit_candidate_application':{const reference=`Techstrota-APP-${Date.now().toString().slice(-7)}`;put('candidate_applications',null,{...p,preferred_start_date:p.start_date,reference,owner_id:USER,source:'Website Techstrota',status:'Applied'});out=reference;break;}
 case 'submit_contact_enquiry':put('contact_enquiries',null,{...p,status:'New'});break;
 case 'register_candidate_document':put('candidate_documents',null,{...p,uploaded_by:USER,status:'Pending',uploaded_at:now()});break;
 case 'update_my_profile':put('profiles',USER,p);break;
 case 'add_my_logbook':put('logs',null,{...p,intern_id:USER,status:'Submitted',feedback:''});break;
 case 'delete_my_logbook':remove('logs',p.log_id);break;
 case 'save_admin_logbook_review':put('logs',p.log_id,{status:p.status,feedback:p.feedback});break;
 case 'set_my_task_status':put('intern_tasks',p.task_id,{status:p.status});break;
 case 'submit_my_task_work':put('task_submissions',p.submission_id,{task_id:p.task_id,file_path:p.file_path,file_name:p.file_name,submission_url:p.url,remarks:p.remarks,submitted_at:now()});break;
 case 'admin_set_directory_status':put('profiles',p.intern_id,{status:p.status});break;
 case 'save_admin_attendance':for(const r of p.records||[]){const existing=db.intern_attendance.find(x=>x.intern_id===r.intern_id&&x.date===p.date);put('intern_attendance',existing?.id,{...r,date:p.date});}out=(p.records||[]).length;break;
 case 'save_intern_batch':{const b=db.batches.find(x=>x.batch_code===p.batch_code);put('batches',b?.id,p);break;}
 case 'assign_batch_interns':for(const id of p.intern_ids||[])put('profiles',id,{batch:p.batch_code});break;
 case 'delete_intern_batch':db.batches=db.batches.filter(x=>x.batch_code!==p.batch_code);db.profiles.forEach(x=>{if(x.batch===p.batch_code)x.batch='';});break;
 case 'save_interview_batch':put('interviews',p.id,{...p.fields,candidates:(p.candidate_ids||[]).map(id=>{const c=candidates.find(x=>x.id===id)||{};return {...c,id:uid(),candidate_id:id,result:'Scheduled',feedback:''};})});break;
 case 'delete_interview_batch':remove('interviews',p.id);break;
 case 'update_interview_result':for(const b of db.interviews){const c=b.candidates.find(x=>x.id===p.id);if(c){Object.assign(c,{result:p.result,feedback:p.feedback});if(['Selected','Rejected'].includes(p.result))put('candidate_applications',c.candidate_id,{status:p.result});}}break;
 case 'save_admin_project_team':put('projects',p.project_id,{project_name:p.project_name,description:p.description,project_type:p.project_type,technologies:p.technologies,mentor_name:p.mentor_name,deadline:p.deadline,status:p.status,members:(p.members||[]).map(m=>({...profile(m.intern_id),...m,role:m.member_role}))});break;
 case 'delete_admin_project_team':remove('projects',p.project_id);break;
 case 'manage_offer_letter':{const f=p.fields||{};if(p.action==='delete'){remove('offers',p.id);break;}const existing=db.offers.find(r=>r.id===p.id);if(['issue','save_draft'].includes(p.action)){const c=candidates.find(r=>r.id===f.candidate_id)||{};put('offers',p.id,{...f,recipient_name:c.name,domain:c.domain,document_type:'Offer Letter',document_number:existing?.document_number||`Techstrota-OFFER-${Date.now()}`,issue_date:today(),is_demo:true,status:p.action==='issue'?'Issued':'Draft'});}else if(existing){Object.assign(existing,p.action==='link'?{intern_id:p.intern_id}:{status:({accept:'Accepted',decline:'Declined',revoke:'Revoked'})[p.action]||existing.status});}break;}
 case 'save_completion_document':{const existing=db.documents.find(r=>r.intern_id===p.intern_id&&r.document_type===p.document_type);put('documents',existing?.id,{...p,recipient_name:profile(p.intern_id).name,document_number:existing?.document_number||`Techstrota-CERT-${Date.now()}`,issue_date:today(),is_demo:true,status:p.issue?'Issued':'Draft'});break;}
 case 'revoke_completion_document':put('documents',p.document_id,{status:'Revoked'});break;
 case 'save_manual_certificate':{const existing=db.manual.find(r=>r.id===p.id);put('manual',p.id,{...p.fields,document_number:existing?.document_number||`Techstrota-MANUAL-${Date.now()}`,issue_date:today(),is_demo:true,status:p.issue?'Issued':'Draft'});break;}
 default:return fail(`Techstrota operation not implemented: ${name}`);
 }persist();return ok(clone(out));}
// Files are kept in memory only, never uploaded to an external service.
const files = new Map();
const fileFor = path => files.get(path) || (path?.startsWith('sample/')?new Blob(['IAPES Techstrota DOCUMENT — not an official record.'],{type:'text/plain'}):null);
const demoClient={from:table=>new Query(table),rpc,auth:{getUser:async()=>ok({user}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})},storage:{from:()=>({upload:async(path,file)=>{files.set(path,file);return ok({path});},download:async path=>{const file=fileFor(path);return file?ok(file):fail('Techstrota file is only available until the page reloads.');},createSignedUrl:async path=>{const file=fileFor(path);return file?ok({signedUrl:URL.createObjectURL(file)}):fail('Techstrota file is only available until the page reloads.');}})}};
export default demoClient;
