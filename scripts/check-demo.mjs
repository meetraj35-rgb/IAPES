import assert from 'node:assert/strict';
import fs from 'node:fs';
const storage = new Map();
globalThis.localStorage = {getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
globalThis.window={location:{pathname:'/admin'}};
const source=fs.readFileSync(new URL('../src/config/demoClient.js',import.meta.url),'utf8');
const {default:client}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const {data:{user}}=await client.auth.getUser();
assert.equal((await client.from('profiles').select('*').eq('id',user.id).single()).data.role,'admin');
const methods=['get_admin_dashboard_stats','get_enterprise_dashboard_with_offers','get_my_candidate_applications','get_my_document_applications','get_my_candidate_interviews','get_my_candidate_offer_letters','get_admin_interviews','get_admin_offer_letters','get_admin_batches','admin_list_intern_directory','get_admin_project_teams','get_my_project_team','get_admin_attendance','get_admin_logbook','get_my_logbook','get_admin_tasks_evaluation','get_admin_completion_documents','get_manual_certificates','get_my_certificates'];
for(const method of methods){const r=await client.rpc(method,{p_date:'2026-12-01'});assert.equal(r.error,null,method);assert.ok(Array.isArray(r.data)?r.data.length:Object.keys(r.data).length,method);}
for(const table of ['candidate_applications','intern_tasks','intern_attendance','intern_performance','candidate_documents','contact_enquiries','gallery_images','task_submissions']){const r=await client.from(table).select('*');assert.ok(r.data.length,table);}
window.location.pathname='/intern-module/dashboard';
assert.equal((await client.from('profiles').select('*').eq('id',user.id).single()).data.role,'intern');
const added=await client.rpc('submit_candidate_application',{p_name:'Test Techstrota',p_email:'test@example.com',p_domain:'React'});assert.match(added.data,/^Techstrota-APP-/);
assert.ok((await client.rpc('get_my_candidate_applications')).data.some(r=>r.name==='Test Techstrota'));
await client.rpc('set_my_task_status',{p_task_id:'task-3',p_status:'Completed'});assert.equal((await client.from('intern_tasks').select('*').eq('id','task-3').single()).data.status,'Completed');
await client.rpc('add_my_logbook',{p_date:'2026-12-15',p_hours:3,p_activity:'Test',p_learning:'Techstrota'});assert.ok((await client.rpc('get_admin_logbook')).data.some(r=>r.activity==='Test'));
assert.ok(JSON.parse(storage.get('iapes-techstrota-v1')).candidate_applications.some(r=>r.name==='Test Techstrota'));
console.log('PASS: 19 seeded RPC reads, 8 tables, demo identity, application creation, task updates, logbook, local persistence.');
