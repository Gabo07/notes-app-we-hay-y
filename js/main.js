let notes=JSON.parse(localStorage.getItem('notes_v1')||'[]');let current=null;
const list=document.getElementById('list'),search=document.getElementById('search'),title=document.getElementById('title'),body=document.getElementById('body'),status=document.getElementById('status');
function saveAll(){localStorage.setItem('notes_v1',JSON.stringify(notes));}
function render(){const q=search.value.toLowerCase();list.innerHTML='';notes.filter(n=>!q||n.title.toLowerCase().includes(q)||n.body.toLowerCase().includes(q)).forEach(n=>{const d=document.createElement('div');d.className='item';d.textContent=n.title||'(untitled)';d.onclick=()=>openNote(n.id);list.appendChild(d);});}
function openNote(id){current=notes.find(n=>n.id===id);title.value=current.title;body.value=current.body;status.textContent=`Editing #${id}`;}
function newNote(){const n={id:Date.now(),title:'',body:''};notes.unshift(n);openNote(n.id);render();}
function saveNote(){if(!current)return;current.title=title.value.trim();current.body=body.value;saveAll();status.textContent='Saved';render();}
function delNote(){if(!current)return;notes=notes.filter(n=>n.id!==current.id);current=null;title.value='';body.value='';status.textContent='Deleted';saveAll();render();}
document.getElementById('new').onclick=newNote;document.getElementById('save').onclick=saveNote;document.getElementById('del').onclick=delNote;search.oninput=render;render();