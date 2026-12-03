(() => {
 const cfg=window.WEDDING_SUPABASE_CONFIG||{}; const valid=cfg.url&&!cfg.url.includes('YOUR-PROJECT')&&cfg.anonKey&&!cfg.anonKey.includes('YOUR-SUPABASE');
 const client=valid&&window.supabase?.createClient?window.supabase.createClient(cfg.url,cfg.anonKey):null;
 const $=id=>document.getElementById(id); let rows=[];
 if(!client){$('adminStatus').textContent='Supabase is not configured. Update supabase-config.js first.';return;}
 const status=(m)=>$('dashboardStatus').textContent=m;
 async function refresh(){status('Loading RSVP records…');const {data,error}=await client.from('wedding_rsvps').select('id,name,email,phone,attendance,event_choice,guest_count,created_at').order('created_at',{ascending:false});if(error){status('Could not load RSVPs. Check the admin account and database policies.');return;}rows=data||[];render();status(`${rows.length} RSVP responses loaded.`);}
 function render(){const q=$('rsvpSearch').value.toLowerCase();const filtered=rows.filter(r=>[r.name,r.email,r.phone||''].join(' ').toLowerCase().includes(q));$('rsvpRows').replaceChildren();filtered.forEach(r=>{const tr=document.createElement('tr');[r.name,r.email,r.phone||'—',r.attendance==='yes'?'Accepts':'Declines',r.event_choice||'—',String(r.guest_count),new Date(r.created_at).toLocaleString()].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.append(td);});$('rsvpRows').append(tr);});const yes=rows.filter(r=>r.attendance==='yes');$('rsvpStats').innerHTML='';[['Total responses',rows.length],['Accepting',yes.length],['Declining',rows.length-yes.length],['Guests expected',yes.reduce((n,r)=>n+Number(r.guest_count||0),0)]].forEach(([label,value])=>{const d=document.createElement('div');d.className='admin-stat';const b=document.createElement('strong');b.textContent=value;const span=document.createElement('span');span.textContent=label;d.append(b,span);$('rsvpStats').append(d);});}
 async function refreshPhotos(){
  const statusEl=$('photoAdminStatus'), grid=$('adminPhotoGrid');
  statusEl.textContent='Loading guest photos…'; grid.replaceChildren();
  const {data,error}=await client.storage.from('wedding-gallery').list('uploads',{limit:500,sortBy:{column:'created_at',order:'desc'}});
  if(error){statusEl.textContent='Could not load photos. Check the gallery bucket and Supabase permissions.';return;}
  const photos=(data||[]).filter(item=>item.name && !item.id?.endsWith('/'));
  statusEl.textContent=`${photos.length} guest photo${photos.length===1?'':'s'} available.`;
  if(!photos.length){const empty=document.createElement('p');empty.className='photo-admin-empty';empty.textContent='No guest photos have been uploaded yet.';grid.append(empty);return;}
  photos.forEach(item=>{
   const path=`uploads/${item.name}`; const {data:publicData}=client.storage.from('wedding-gallery').getPublicUrl(path);
   const card=document.createElement('article');card.className='admin-photo-card';
   const img=document.createElement('img');img.src=publicData.publicUrl;img.alt='Guest-uploaded wedding photo';img.loading='lazy';
   const name=document.createElement('p');name.className='admin-photo-name';name.textContent=item.name;
   const actions=document.createElement('div');actions.className='admin-photo-actions';
   const download=document.createElement('button');download.type='button';download.className='primary-button';download.textContent='DOWNLOAD';
   download.addEventListener('click',async()=>{download.disabled=true;download.textContent='DOWNLOADING…';try{const response=await fetch(publicData.publicUrl);if(!response.ok)throw new Error('Download failed');const blob=await response.blob();const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=item.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(e){window.open(publicData.publicUrl,'_blank','noopener');}finally{download.disabled=false;download.textContent='DOWNLOAD';}});
   const del=document.createElement('button');del.type='button';del.className='photo-delete-button';del.textContent='DELETE';
   del.addEventListener('click',async()=>{if(!confirm(`Permanently delete ${item.name}? This cannot be undone.`))return;del.disabled=true;del.textContent='DELETING…';const {error}=await client.storage.from('wedding-gallery').remove([path]);if(error){statusEl.textContent='Delete failed. Confirm the organiser delete policy has been added in Supabase.';del.disabled=false;del.textContent='DELETE';return;}card.remove();statusEl.textContent='Photo permanently deleted.';});
   actions.append(download,del);card.append(img,name,actions);grid.append(card);
  });
 }
 $('refreshPhotos').addEventListener('click',refreshPhotos);
 $('adminLoginForm').addEventListener('submit',async e=>{e.preventDefault();$('adminStatus').textContent='Signing in…';const {error}=await client.auth.signInWithPassword({email:$('adminEmail').value,password:$('adminPassword').value});if(error){$('adminStatus').textContent='Sign-in failed. Check your email and password.';return;}const {data:{user}}=await client.auth.getUser();if(user?.email?.toLowerCase()!=='khomdeza@gmail.com'){await client.auth.signOut();$('adminStatus').textContent='This account is not authorised for the RSVP dashboard.';return;}$('adminLogin').hidden=true;$('adminPanel').hidden=false;refresh();refreshPhotos();});
 $('refreshRsvps').onclick=refresh;$('rsvpSearch').addEventListener('input',render);$('adminLogout').onclick=async()=>{await client.auth.signOut();$('adminPanel').hidden=true;$('adminLogin').hidden=false;};$('exportRsvps').onclick=()=>{const headers=['Name','Email','Phone','Attendance','Event','Guest count','Received'];const esc=v=>'"'+String(v??'').replaceAll('"','""')+'"';const csv=[headers,...rows.map(r=>[r.name,r.email,r.phone,r.attendance,r.event_choice,r.guest_count,r.created_at])].map(line=>line.map(esc).join(',')).join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='louis-faith-rsvps.csv';a.click();URL.revokeObjectURL(a.href);};
 client.auth.getSession().then(async({data})=>{if(data.session){const {data:{user}}=await client.auth.getUser();if(user?.email?.toLowerCase()==='khomdeza@gmail.com'){$('adminLogin').hidden=true;$('adminPanel').hidden=false;refresh();}}});
})();