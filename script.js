// Replace the empty image arrays with paths to your photographs.
const projects = [
  {title:'Selected photographs',category:'Personal work',images:[]},
  {title:'Street photography',category:'Personal work',images:[]},
  {title:'Commissioned work',category:'Photography',images:[]}
];
const films = []; // Example: {title:'Film title',url:'https://vimeo.com/...'}
const contact = {email:'',instagram:''}; // Add your actual email and profile URL.
const $ = s => document.querySelector(s);
let active=[], current=0;
function show(){const item=active[current]; $('#large-image').src=typeof item==='string'?item:item.src; $('#large-image').alt=typeof item==='string'?'Portfolio photograph':(item.alt||'Portfolio photograph'); $('#image-caption').textContent=`${current+1} / ${active.length}`; $('.controls').hidden=active.length<2;}
function move(n){current=(current+n+active.length)%active.length;show();}
for(const project of projects){const article=document.createElement('article');article.className='project';if(project.images.length){const button=document.createElement('button');button.className='photo';button.setAttribute('aria-label',`View ${project.title} gallery`);const img=document.createElement('img');const first=project.images[0];img.src=typeof first==='string'?first:first.src;img.alt=typeof first==='string'?project.title:(first.alt||project.title);button.append(img);button.onclick=()=>{active=project.images;current=0;show();$('#viewer').showModal();};article.append(button);}else{const placeholder=document.createElement('div');placeholder.className='placeholder';placeholder.textContent='Photograph to be added';article.append(placeholder);}const title=document.createElement('h2');title.textContent=project.title;const category=document.createElement('p');category.textContent=project.category;article.append(title,category);$('#projects').append(article);}
$('#close').onclick=()=>$('#viewer').close();$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);document.addEventListener('keydown',e=>{if(!$('#viewer').open)return;if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);});
for(const film of films){const a=document.createElement('a');a.href=film.url;a.textContent=film.title;const p=document.createElement('p');p.append(a);$('#film-list').append(p);}$('#film-empty').hidden=films.length>0;
for(const [label,url] of [['Email',contact.email?'mailto:'+contact.email:''],['Instagram',contact.instagram]]){if(!url)continue;const a=document.createElement('a');a.href=url;a.textContent=label;$('#contact-links').append(a);}
$('#year').textContent=new Date().getFullYear();
