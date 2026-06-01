const ADMIN_USER = 'Graham195';
const ADMIN_PASS = 'graham@2026';


let hasUnsavedChanges = false;
function markChanged() {
hasUnsavedChanges = true;
document.getElementById('download-bar').classList.remove('hidden');
}

const books = [
  
  {
    "id": "b1",
    "title": "The Pursuit of God",
    "author": "A.W. Tozer",
    "genre": "Devotional",
    "description": "A timeless call to go beyond religion into a deep, living experience of God Himself — one of the most important devotional books ever written.",
    "cover": "",
    "coverColor": "#3B2A1A",
    "downloadLink": "https://drive.google.com/file/d/16-Uwux6R1yjbOsurcky8JvNFvljoLlxN/view?usp=drive_link"
  },
  {
    "id": "b2",
    "title": "Prayer",
    "author": "Oswald Chambers",
    "genre": "Prayer",
    "description": "Chambers unpacks what it truly means to commune with God — moving beyond words into presence, beyond duty into delight.",
    "cover": "",
    "coverColor": "#1E3A2F",
    "downloadLink": "[archiveorg isbn_9781572931626 width=560 height=384 frameborder=0 webkitallowfullscreen=true mozallowfullscreen=true]"
  },
  {
    "id": "b3",
    "title": "Mere Christianity",
    "author": "C.S. Lewis",
    "genre": "Apologetics",
    "description": "A reasoned, warm-hearted defense of the Christian faith by one of history's great thinkers. Accessible to all and profound for any.",
    "cover": "",
    "coverColor": "#1F2D45",
    "downloadLink": "https://drive.google.com/file/d/16MInerHVnG2-v6cn04K7yUvls0Pi0TX-/view?usp=drive_link"
  },
  {
    "id": "b4",
    "title": "The Cost of Discipleship",
    "author": "Dietrich Bonhoeffer",
    "genre": "Discipleship",
    "description": "A powerful call to radical obedience, written by a man who paid the ultimate price for his faith under Nazi Germany.",
    "cover": "",
    "coverColor": "#3D1515",
    "downloadLink": "https://drive.google.com/file/d/1X8Kz4vY9J8Kz4vY9J8Kz4vY9J8Kz4vY/view?usp=drive_link"
  },
  {
    "id": "b5",
    "title": "Peace with God",
    "author": "Billy Graham",
    "genre": "Salvation",
    "description": "A foundational book explaining salvation, repentance, and how to have a personal relationship with God.",
    "cover": "",
    "coverColor": "#2E4A23",
    "downloadLink": "[archiveorg peacewithgod0000grah_x9d8 width=560 height=384 frameborder=0 webkitallowfullscreen=true mozallowfullscreen=true]"
  },
  {
    "id": "b6",
    "title": "The Believer's Authority",
    "author": "Kenneth E. Hagin",
    "genre": "Spiritual Authority",
    "description": "Teaches believers about their authority in Christ and how to exercise it in daily life.",
    "cover": "",
    "coverColor": "#472F1A",
    "downloadLink": "https://drive.google.com/file/d/10LSLrdV6ciFF2bao1KlUqXVZt4Jw0SEa/view?usp=drive_link"
  },
  {
    "id": "b7",
    "title": "The Name of Jesus",
    "author": "Kenneth E. Hagin",
    "genre": "Identity",
    "description": "Explores the power and significance of the name of Jesus in the life of a Christian.",
    "cover": "",
    "coverColor": "#2B3F5E",
    "downloadLink": "https://drive.google.com/file/d/13W66Qj-0nVrWFwWBa12S2AkKTTiGqjXD/view?usp=drive_link"
  },
  {
    "id": "b8",
    "title": "The Lifestyle of a Watchman",
    "author": "James W. Goll",
    "genre": "Prayer",
    "description": "A practical guide to biblical prayer and developing a deeper prayer life.",
    "cover": "",
    "coverColor": "#4A2F27",
    "downloadLink": "https://drive.google.com/file/d/1f7XNeAlE8A8FtCk9ZT8Kh6tdwxt6ETGo/view?usp=drive_link"
  },
  {
    "id": "b9",
    "title": "Deliverance By Fire",
    "author": "Dr. D.K. Olukoya",
    "genre": "Prayer & Deliverance",
    "description": "Explains the ministry of the Holy Spirit and His work in the believer's life.",
    "cover": "",
    "coverColor": "#253A23",
    "downloadLink": "https://drive.google.com/file/d/1f6atK6Abq3D7Mv24e1T4LPkAuG7pECus/view?usp=drive_link"
  },
  {
    "id": "b10",
    "title": "The Spiritual Warfare Battle Plan",
    "author": "Jennifer Leclaire",
    "genre": "Renewal",
    "description": "Unmasking 15 harassing Demons that want to destroy your life",
    "cover": "",
    "coverColor": "#3F2E4C",
    "downloadLink": "https://drive.google.com/file/d/11TJB6xUJhLEOmQWkFJmiRVPygickwsX_/view?usp=drive_link"
  },
  {
    "id": "b11",
    "title": "Following God's Plan for Your Life",
    "author": "Kenneth E. Hagin",
    "genre": "Purpose",
    "description": "Provides biblical principles for discovering and following God's purpose.",
    "cover": "",
    "coverColor": "#2A4B34",
    "downloadLink": "#"
  },
  {
    "id": "b12",
    "title": "Walking in the Newness of Life",
    "author": "David Oyedepo",
    "genre": "New Creation",
    "description": "Focuses on spiritual growth, holiness, and living as a new creation in Christ.",
    "cover": "",
    "coverColor": "#332E2D",
    "downloadLink": "#"
  },
  {
    "id": "b13",
    "title": "The Winning Wisdom",
    "author": "David Oyedepo",
    "genre": "Wisdom",
    "description": "Offers biblical wisdom for success, decision-making, and everyday living.",
    "cover": "",
    "coverColor": "#4B4239",
    "downloadLink": "#"
  },
  {
    "id": "b14",
    "title": "Success Systems",
    "author": "David Oyedepo",
    "genre": "Success",
    "description": "Presents principles of leadership, discipline, and personal effectiveness.",
    "cover": "",
    "coverColor": "#3D4A2F",
    "downloadLink": "#"
  },
  {
    "id": "b15",
    "title": "Meditations for Beginners",
    "author": "",
    "genre": "Philosophy / Self-Development",
    "description": "An introductory guide to meditation, mindfulness, and reflective thinking designed for beginners seeking mental clarity and personal growth.",
    "cover": "",
    "coverColor": "#5A5847",
    "downloadLink": "https://docs.google.com/document/d/1YN6YI9pWgofwo1jlVGWngL7DcoiLyoJjELzhUrbQW80/edit?usp=drive_link"
  },
  {
    "id": "b16",
    "title": "Meditations",
    "author": "Marcus Aurelius",
    "genre": "Stoic Philosophy",
    "description": "A collection of personal reflections by the Roman emperor Marcus Aurelius, offering timeless wisdom on discipline, virtue, resilience, and living a meaningful life.",
    "cover": "",
    "coverColor": "#4B3F2B",
    "downloadLink": "https://docs.google.com/document/d/1YN6YI9pWgofwo1jlVGWngL7DcoiLyoJjELzhUrbQW80/edit?usp=drive_link"
  },
  {
    "id": "b17",
    "title": "Prayer-Rain",
    "author": "Dr. D.K. Olukoya",
    "genre": "Prayer / Christian Living",
    "description": "A practical guide to developing a powerful prayer life, emphasizing persistence, spiritual warfare, and intimacy with God.",
    "cover": "",
    "coverColor": "#2F4B30",
    "downloadLink": "https://drive.google.com/file/d/1joDwAn1RcCb-lU83HKqMgyto8yq0_xoV/view?usp=drive_link"
  },
  {
    "id": "b18",
    "title": "Spiritual Authority",
    "author": "Kenneth E. Hagin",
    "genre": "Faith / Spiritual Growth",
    "description": "Explains the believer's authority in Christ and how Christians can exercise that authority through faith, prayer, and obedience to God's Word.",
    "cover": "",
    "coverColor": "#3C2F55",
    "downloadLink": "https://drive.google.com/file/d/1Q8JJd0dd5A0khPfET55pe1MTmOtu4la2/view?usp=drive_link"
  },
  {
    "id": "b19",
    "title": "The Art of Divine Meditation",
    "author": "",
    "genre": "Christian Spirituality",
    "description": "Explores biblical meditation and teaches believers how to reflect on Scripture in a way that deepens their relationship with God and strengthens their faith.",
    "cover": "",
    "coverColor": "#3A4A45",
    "downloadLink": "https://drive.google.com/file/d/1pnojCVRO9Fd85f5StJNG85R04oElaux5/view?usp=drive_link"
  },
  {
    "id": "b20",
    "title": "A Believer's Guide to Effective Fasting and Praying",
    "author": "",
    "genre": "Prayer & Fasting",
    "description": "Provides biblical principles and practical guidance for fasting and prayer, helping believers grow spiritually and seek God's direction.",
    "cover": "",
    "coverColor": "#4A2F2F",
    "downloadLink": "https://drive.google.com/file/d/15JarliX9nb8NZ0hvNqlUTMpG-ULtgsXo/view?usp=drive_link"
  },
  {
    "id": "b21",
    "title": "Understanding the Mysteries of Salvation",
    "author": "Sammy Samiwa",
    "genre": "Christian Doctrine",
    "description": "Examines the biblical meaning of salvation, grace, redemption, and the believer's new life in Christ.",
    "cover": "",
    "coverColor": "#243B2F",
    "downloadLink": "https://drive.google.com/file/d/1UW67gUSIXE6gGQvoHrSjTNCWj3H6efYa/view?usp=drive_link"
  },
  {
    "id": "b22",
    "title": "Destiny Clinic",
    "author": "Dr. D.K. Olukoya",
    "genre": "Christian Living / Purpose",
    "description": "Focuses on discovering God's purpose, overcoming spiritual obstacles, and fulfilling one's divine destiny through prayer and faith.",
    "cover": "",
    "coverColor": "#382E42",
    "downloadLink": "https://drive.google.com/file/d/12kuxi8HK94TgCY0Gsa_VdXK64wPhYhso/view?usp=drive_link"
  }
  
];



const audios = [
// DATA_START_AUDIOS
{
"id": "a1",
"title": "The Love of God",
"speaker": "David Pawson",
"duration": "45 min",
"description": "A deep exploration of the unconditional, pursuing love of God for humanity.",
"audioSrc": "#",
"downloadLink": "#"
},
{
"id": "a2",
"title": "Walking in the Spirit",
"speaker": "Local Pastor \u2013 Zambia",
"duration": "52 min",
"description": "Practical teaching on what it means to live and be led by the Holy Spirit daily.",
"audioSrc": "#",
"downloadLink": "#"
},
{
"id": "a3",
"title": "The Grace of God",
"speaker": "Charles Spurgeon",
"duration": "38 min",
"description": "A classic sermon on the free, unmerited favour of God toward sinners.",
"audioSrc": "#",
"downloadLink": "#"
}

];

const videos = [
  
  {
    "id": "v1",
    "title": "The Power of the Holy Spirit",
    "speaker": "T.D. Jakes",
    "category": "Teaching",
    "description": "A powerful message on the role of the Holy Spirit in the life of every believer.",
    "youtubeId": "tgbNymZ7vqY"
  },
  {
    "id": "v2",
    "title": "Grace Greater Than All Our Sin",
    "speaker": "John Piper",
    "category": "Sermon",
    "description": "An exploration of God's boundless grace that covers every sin and failure.",
    "youtubeId": "rYEDA3JcQqw"
  },
  {
    "id": "v3",
    "title": "Gaither - Just As I Am",
    "speaker": "Gaither Music",
    "category": "Worship",
    "description": "Music video by Bill & Gloria Gaither performing Just As I Am (Live). (P)(C) 2012 Spring House Music Group",
    "youtubeId": "2yG1OmRBlwY",
    "videoSrc": "https://www.youtube.com/embed/2yG1OmRBlwY"
  }
  
];



const posts = [

{
"id": "p1",
"name": "Sister Grace",
"title": "He Is Faithful",
"scripture": "Lamentations 3:22\u201323",
"body": "Every morning I wake up reminded that His mercies are new. No matter what yesterday looked like, God's faithfulness does not depend on my performance. It is rooted in who He is.\n\nLet us anchor our hope not in our own consistency, but in His unchanging character.",
"date": 1748736000000,
"likes": 14,
"likedByMe": false
},
{
"id": "p2",
"name": "Bro. Emmanuel",
"title": "The Peace That Passes Understanding",
"scripture": "Philippians 4:6\u20137",
"body": "I used to carry so much worry \u2014 about money, about my future, about what people thought of me. Then I truly surrendered those burdens in prayer, and something shifted. Not my circumstances. My heart.\n\nGod gave me a peace that logic could not explain. If you are anxious today, bring it to Him. He is listening.",
"date": 1748822400000,
"likes": 22,
"likedByMe": false
}

];

let isAdmin = false;

function downloadUpdatedFile() {
// Grab the original HTML source of this page
let src = document.documentElement.outerHTML;
// Helper: serialise an array with nice indentation
function serialise(arr) {
return arr.map(obj => {
const pairs = Object.entries(obj).map(([k,v]) => ` ${k}: ${JSON.stringify(v)}`).join(',\n');
return ` {\n${pairs}\n }`;
}).join(',\n');
}
// Replace each data block between its marker comments
function replaceBlock(html, varName, arr) {
const start = `// DATA_START_${varName}`;
const end = `// DATA_END_${varName}`;
const re = new RegExp(`${start}[\\s\\S]*?${end}`, 'g');
return html.replace(re, `${start}\n${serialise(arr)}\n ${end}`);
}
src = replaceBlock(src, 'BOOKS', books);
src = replaceBlock(src, 'AUDIOS', audios);
src = replaceBlock(src, 'VIDEOS', videos);
src = replaceBlock(src, 'POSTS', posts);
src = replaceBlock(src, 'TESTIMONIES', testimonies);
const blob = new Blob([src], { type: 'text/html' });
const a = document.createElement('a');
a.href = URL.createObjectURL(blob);
a.download = 'grace-resources.html';
a.click();
URL.revokeObjectURL(a.href);
hasUnsavedChanges = false;
document.getElementById('download-bar').classList.add('hidden');
showMsg('dl-done', 'success', 'File downloaded! Upload it to GitHub Pages to publish your changes.');
}


function init() {
renderAll();
if (window.location.hash === '#admin') openLogin();
}


function renderPosts() {
const el = document.getElementById('blog-posts');
updateStats();
if (!posts.length) { el.innerHTML=`<div class="no-posts">No messages yet — be the first to share.</div>`; return; }
el.innerHTML = posts.map((p,i) => {
const initials = p.name.trim().split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
const dateStr = new Date(p.date).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const long = p.body.length > 320;
const commentCount = (p.comments||[]).length;
return `
<div class="post-item" style="animation-delay:${i*.05}s">
${isAdmin?`<button class="post-admin-del" onclick="deletePost('${p.id}')">✕ Delete</button>`:''}
<div class="post-byline">
<div class="post-avatar">${initials}</div>
<div><div class="post-author-name">${p.name}</div><div class="post-date">${dateStr}</div></div>
</div>
<div class="post-title">${p.title}</div>
${p.scripture?`<div class="post-scripture">📖 ${p.scripture}</div>`:''}
<div class="post-body ${long?'clamped':''}" id="body-${p.id}">${p.body.replace(/\n/g,'<br>')}</div>
<div class="post-actions">
${long?`<button class="read-toggle" onclick="toggleRead('${p.id}',this)">Read more</button>`:''}
<button class="like-btn ${p.likedByMe?'liked':''}" onclick="likePost('${p.id}')">
<span class="like-heart">${p.likedByMe?'♥':'♡'}</span>
<span id="lc-${p.id}">${p.likes}</span>
</button>
<div class="share-btn" id="share-${p.id}" onclick="toggleShare('${p.id}')">↗ Share</div>
</div>
<div class="comments-section">
<button class="comments-toggle" id="ctoggle-${p.id}" onclick="toggleComments('${p.id}')">
💬 ${commentCount} comment${commentCount!==1?'s':''}
</button>
<div class="comments-body hidden" id="cbody-${p.id}">
<div id="comments-${p.id}"></div>
</div>
</div>
</div>`; }).join('');
}
function renderAll() {
renderBooks(); renderAudios(); renderVideos();
renderDevotions(); renderPlans(); renderTestimonies();
renderPosts(); updateStats();
}


function renderBooks(list) {
list = list ?? books;
const el = document.getElementById('books-grid');
document.getElementById('books-count').textContent = `${books.length} title${books.length!==1?'s':''}`;
if (!list.length) { el.innerHTML=`<p style="color:var(--ink-faint);font-style:italic;grid-column:1/-1">No books found.</p>`; return; }
el.innerHTML = list.map(b => `
<div class="book-item" onclick="openPreview('${b.id}')">
<div class="book-spine">
${b.cover
? `<img src="${b.cover}" alt="${b.title}" onerror="this.style.display='none'">`
: `<div class="book-spine-bg" style="background:${b.coverColor||'#2c2c2c'}">
<div class="book-spine-title">${b.title}</div>
<div class="book-spine-author">${b.author}</div>
</div>`}
${b.genre?`<span class="book-genre-tag">${b.genre}</span>`:''}
${isAdmin?`<button class="book-admin-del" onclick="event.stopPropagation();deleteBook('${b.id}')">✕ Remove</button>`:''}
</div>
<div class="book-info">
<h3>${b.title}</h3>
<div class="author">${b.author}</div>
<button class="btn-preview">Preview →</button>
</div>
</div>`).join('');
}


function openPreview(id) {
const b = books.find(x=>x.id===id); if(!b) return;
const modal = document.getElementById('preview-modal');
const disabled = !b.downloadLink || b.downloadLink==='#';
// Cover panel
document.getElementById('modal-cover').innerHTML = b.cover
? `<img class="modal-cover-img" src="${b.cover}" alt="${b.title}" onerror="this.parentElement.innerHTML='<div class=\"modal-cover-bg\" style=\"background:${b.coverColor||'#2c2c2c'}\"><div class=\"modal-cover-title\">${b.title}</div><div class=\"modal-cover-author\">${b.author}</div></div>'">`
: `<div class="modal-cover-bg" style="background:${b.coverColor||'#2c2c2c'}">
<div class="modal-cover-title">${b.title}</div>
<div class="modal-cover-author">${b.author}</div>
</div>`;
document.getElementById('modal-genre').textContent = b.genre || '';
document.getElementById('modal-title').textContent = b.title;
document.getElementById('modal-author').textContent = `by ${b.author}`;
document.getElementById('modal-desc').textContent = b.description || 'No description available.';
document.getElementById('modal-actions').innerHTML = disabled
? `<button class="btn-modal-soon">Not yet available</button>`
: `<a href="${b.downloadLink}" target="_blank"><button class="btn-modal-read">Open &amp; Read →</button></a>`;
modal.classList.remove('hidden');
document.body.style.overflow = 'hidden';
}
function closePreview(e) { if(e.target.id==='preview-modal') closePreviewBtn(); }
function closePreviewBtn() {
document.getElementById('preview-modal').classList.add('hidden');
document.body.style.overflow='';
}



function renderAudios(list) {
list = list ?? audios;
const el = document.getElementById('audio-grid');
document.getElementById('audio-count').textContent = `${audios.length} recording${audios.length!==1?'s':''}`;
if (!list.length) { el.innerHTML=`<p style="padding:24px;color:var(--ink-faint);font-style:italic">No audio found.</p>`; return; }
el.innerHTML = list.map((a,i) => {
const hasAudio = a.audioSrc && a.audioSrc!=='#';
const hasDl = a.downloadLink && a.downloadLink!=='#';
return `
<div class="audio-item">
${isAdmin?`<button class="audio-admin-del" onclick="deleteAudio('${a.id}')">✕ Remove</button>`:''}
<div class="audio-number">0${i+1}</div>
<h3>${a.title}</h3>
<div class="audio-meta"><strong>${a.speaker}</strong>${a.duration?` &nbsp;·&nbsp; ${a.duration}`:''}</div>
${a.description?`<div class="audio-desc">${a.description}</div>`:''}
${hasAudio?`<audio controls><source src="${a.audioSrc}" type="audio/mpeg"></audio>`:`<div class="audio-coming">Audio coming soon</div>`}
${hasDl?`<button class="audio-dl" onclick="window.open('${a.downloadLink}')">↓ Download MP3</button>`:`<span class="audio-dl" style="cursor:default">Not yet available</span>`}
</div>`; }).join('');
}


function renderVideos(list) {
list = list ?? videos;
const el = document.getElementById('video-grid');
document.getElementById('video-count').textContent = `${videos.length} video${videos.length!==1?'s':''}`;
if (!list.length) { el.innerHTML=`<p style="color:var(--ink-faint);font-style:italic;grid-column:1/-1">No videos found.</p>`; return; }
el.innerHTML = list.map(v => {
const hasVideo = v.youtubeId && v.youtubeId.trim();
return `
<div class="video-item">
${isAdmin?`<button class="video-admin-del" onclick="deleteVideo('${v.id}')">✕ Remove</button>`:''}
<div class="video-frame">
${hasVideo
?`<iframe src="https://www.youtube.com/embed/${v.youtubeId}?rel=0&modestbranding=1" allowfullscreen loading="lazy" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture"></iframe>`
:`<div class="video-placeholder"><div class="video-play-icon">▶</div><p>Video coming soon</p></div>`}
</div>
<div class="video-caption">
${v.category?`<div class="video-category">${v.category}</div>`:''}
<h3>${v.title}</h3>
<div class="speaker">${v.speaker}</div>
${v.description?`<div class="v-desc">${v.description}</div>`:''}
</div>
</div>`; }).join('');
}



function renderPosts() {
const el = document.getElementById('blog-posts');
updateStats();
if (!posts.length) { el.innerHTML=`<div class="no-posts">No messages yet — be the first to share.</div>`; return; }
el.innerHTML = posts.map((p,i) => {
const initials = p.name.trim().split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
const dateStr = new Date(p.date).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const long = p.body.length > 320;
return `
<div class="post-item" style="animation-delay:${i*.05}s">
${isAdmin?`<button class="post-admin-del" onclick="deletePost('${p.id}')">✕ Delete</button>`:''}
<div class="post-byline">
<div class="post-avatar">${initials}</div>
<div><div class="post-author-name">${p.name}</div><div class="post-date">${dateStr}</div></div>
</div>
<div class="post-title">${p.title}</div>
${p.scripture?`<div class="post-scripture">📖 ${p.scripture}</div>`:''}
<div class="post-body ${long?'clamped':''}" id="body-${p.id}">${p.body.replace(/\n/g,'<br>')}</div>
<div class="post-actions">
${long?`<button class="read-toggle" onclick="toggleRead('${p.id}',this)">Read more</button>`:''}
<button class="like-btn ${p.likedByMe?'liked':''}" onclick="likePost('${p.id}')">
<span class="like-heart">${p.likedByMe?'♥':'♡'}</span>
<span id="lc-${p.id}">${p.likes}</span>
</button>
</div>
</div>`; }).join('');
}
function toggleRead(id,btn) {
const el=document.getElementById('body-'+id);
btn.textContent=el.classList.toggle('clamped')?'Read more':'Show less';
}
async function likePost(id) {
const p=posts.find(x=>x.id===id); if(!p) return;
p.likedByMe=!p.likedByMe; p.likes+=p.likedByMe?1:-1;
const btn=document.querySelector(`[onclick="likePost('${id}')"]`);
const cnt=document.getElementById('lc-'+id);
if(btn){btn.classList.toggle('liked',p.likedByMe);btn.querySelector('.like-heart').textContent=p.likedByMe?'♥':'♡';}
if(cnt) cnt.textContent=p.likes;
}
async function submitPost() {
const name=document.getElementById('post-name').value.trim();
const title=document.getElementById('post-title').value.trim();
const body=document.getElementById('post-body').value.trim();
const scripture=document.getElementById('post-scripture').value.trim();
if(!name){alert('Please enter your name.');return;}
if(!title){alert('Please enter a title.');return;}
if(!body){alert('Please write your message.');return;}
const btn=document.getElementById('post-btn');
btn.disabled=true;btn.textContent='Posting…';
posts.unshift({id:'p'+Date.now(),name,title,scripture,body,date:Date.now(),likes:0,likedByMe:false});
markChanged();
renderPosts();
['post-name','post-title','post-scripture','post-body'].forEach(id=>document.getElementById(id).value='');
btn.disabled=false;btn.textContent='Post Message';
document.getElementById('blog-posts').scrollIntoView({behavior:'smooth',block:'start'});
}



function updateStats() {
const s=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
s('stat-books',books.length); s('stat-audio',audios.length);
s('stat-video',videos.length); s('stat-posts',posts.length);
}



function doSearch() {
const q=document.getElementById('search-input').value.toLowerCase().trim();
if(!q){renderBooks();renderAudios();renderVideos();return;}
renderBooks(books.filter(b=>`${b.title} ${b.author} ${b.genre} ${b.description}`.toLowerCase().includes(q)));
renderAudios(audios.filter(a=>`${a.title} ${a.speaker} ${a.description}`.toLowerCase().includes(q)));
renderVideos(videos.filter(v=>`${v.title} ${v.speaker} ${v.description} ${v.category}`.toLowerCase().includes(q)));
}
document.getElementById('search-input').addEventListener('keydown',e=>{if(e.key==='Enter')doSearch();});



function showTab(which,btn) {
document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
btn.classList.add('active');
['books','audio','video','devotions','plan','testimonies','blog'].forEach(s=>{
document.getElementById('sec-'+s).classList.toggle('hidden',which!=='all'&&which!==s);
});
}



function handleAdminClick() {
if(isAdmin){


document.getElementById('admin-panel').scrollIntoView({behavior:'smooth',block:'start'});
} else {
openLogin();
}
}
function openLogin() { document.getElementById('login-modal').classList.remove('hidden'); setTimeout(()=>document.getElementById('login-user').focus(),100); }
function closeLogin() { document.getElementById('login-modal').classList.add('hidden'); document.getElementById('login-error').style.display='none'; document.getElementById('login-user').value=''; document.getElementById('login-pass').value=''; }
function doLogin() {
const u=document.getElementById('login-user').value.trim();
const p=document.getElementById('login-pass').value;
if(u===ADMIN_USER && p===ADMIN_PASS) {
isAdmin=true; closeLogin();
document.getElementById('admin-panel').classList.remove('hidden');
document.getElementById('admin-bar').style.display='flex';
document.getElementById('nav-admin-btn').textContent='⚙ Dashboard';
renderAll(); // re-render to show delete buttons
document.getElementById('admin-panel').scrollIntoView({behavior:'smooth',block:'start'});
} else {
document.getElementById('login-error').style.display='block';
document.getElementById('login-pass').value='';
document.getElementById('login-pass').focus();
}
}
function logout() {
isAdmin=false;
document.getElementById('admin-panel').classList.add('hidden');
document.getElementById('admin-bar').style.display='none';
document.getElementById('nav-admin-btn').textContent='⚙ Admin';
renderAll();
}



function switchAdminTab(tab, btn) {
document.querySelectorAll('.admin-tab').forEach(b=>b.classList.remove('active'));
btn.classList.add('active');
['book','audio','video'].forEach(t=>document.getElementById('atab-'+t).classList.toggle('hidden',t!==tab));
}



function previewCover(url) {
const img=document.getElementById('ab-cover-preview');
if(url){img.src=url;img.style.display='block';}else{img.style.display='none';}
}



function showMsg(id, type, text) {
const el=document.getElementById(id);
el.className='upload-msg '+type; el.textContent=text; el.style.display='block';
setTimeout(()=>el.style.display='none',5000);
}
function uploadBook() {
const title=document.getElementById('ab-title').value.trim();
const author=document.getElementById('ab-author').value.trim();
if(!title||!author){showMsg('ab-msg','error','Title and Author are required.');return;}
books.push({
id:'b'+Date.now(), title, author,
genre: document.getElementById('ab-genre').value.trim(),
description: document.getElementById('ab-desc').value.trim(),
cover: document.getElementById('ab-cover').value.trim(),
coverColor: document.getElementById('ab-color').value,
downloadLink: document.getElementById('ab-link').value.trim()||'#'
});
markChanged(); renderBooks(); updateStats();
['ab-title','ab-author','ab-genre','ab-desc','ab-cover','ab-link'].forEach(id=>document.getElementById(id).value='');
document.getElementById('ab-cover-preview').style.display='none';
document.getElementById('ab-color').value='#3B2A1A';
showMsg('ab-msg','success',`"${title}" added! Download the updated file to publish it.`);
}




function uploadAudio() {
const title=document.getElementById('aa-title').value.trim();
const speaker=document.getElementById('aa-speaker').value.trim();
if(!title||!speaker){showMsg('aa-msg','error','Title and Speaker are required.');return;}
audios.push({
id:'a'+Date.now(), title, speaker,
duration: document.getElementById('aa-duration').value.trim(),
description: document.getElementById('aa-desc').value.trim(),
audioSrc: document.getElementById('aa-src').value.trim()||'#',
downloadLink: document.getElementById('aa-dl').value.trim()||'#'
});
markChanged(); renderAudios(); updateStats();
['aa-title','aa-speaker','aa-duration','aa-desc','aa-src','aa-dl'].forEach(id=>document.getElementById(id).value='');
showMsg('aa-msg','success',`"${title}" added! Download the updated file to publish it.`);
}



function uploadVideo() {
const title=document.getElementById('av-title').value.trim();
const speaker=document.getElementById('av-speaker').value.trim();
if(!title||!speaker){showMsg('av-msg','error','Title and Speaker are required.');return;}
videos.push({
id:'v'+Date.now(), title, speaker,
youtubeId: document.getElementById('av-ytid').value.trim(),
category: document.getElementById('av-cat').value.trim(),
description: document.getElementById('av-desc').value.trim()
});
markChanged(); renderVideos(); updateStats();
['av-title','av-speaker','av-ytid','av-cat','av-desc'].forEach(id=>document.getElementById(id).value='');
showMsg('av-msg','success',`"${title}" added! Download the updated file to publish it.`);
}



function deleteBook(id) {
if(!confirm('Remove this book from the library?')) return;
books=books.filter(b=>b.id!==id); markChanged(); renderBooks(); updateStats();
}
function deleteAudio(id) {
if(!confirm('Remove this audio?')) return;
audios=audios.filter(a=>a.id!==id); markChanged(); renderAudios(); updateStats();
}
function deleteVideo(id) {
if(!confirm('Remove this video?')) return;
videos=videos.filter(v=>v.id!==id); markChanged(); renderVideos(); updateStats();
}
function deletePost(id) {
if(!confirm('Delete this blog post?')) return;
posts=posts.filter(p=>p.id!==id); markChanged(); renderPosts();
}



const devotions = [
{
id:'d1', date:'Monday, 2 June 2025',
title:'He Knows Your Name',
scripture:'"I have called you by name; you are mine."',
ref:'Isaiah 43:1',
body:'In a world that often makes us feel like a number, God reminds us of something profound — He calls us by name. Not by title. Not by what we have done or failed to do. By name.\n\nThere is something deeply personal about being known by name. It signals intimacy, relationship, belonging. And that is exactly what God offers every one of us. Before you were formed, before you took your first breath, He knew you.\n\nToday, whatever you are carrying — let this truth anchor you. You are not lost in the crowd. You are seen. You are known. You are His.',
reflection:['How does it change your day to know God calls you by name?','Is there an area of your life where you feel unseen that you can surrender to Him today?','Write down one thing you are grateful He knows about you.']
},
{
id:'d2', date:'Sunday, 1 June 2025',
title:'The Still Small Voice',
scripture:'"After the fire came a gentle whisper."',
ref:'1 Kings 19:12',
body:'Elijah had just experienced great miracles — fire from heaven, rain after drought. And yet in his exhaustion and fear, God did not come to him in the dramatic. He came in a whisper.\n\nSometimes we look for God in the spectacular — the big sign, the loud confirmation. But God often speaks in the quiet moments. In the stillness before dawn. In the gentle nudge as you read His word. In the peace that settles over you when you pray.\n\nSlow down today. Create a moment of stillness. He may be speaking right now in a voice too quiet to hear over the noise.',
reflection:['When did you last intentionally create silence to hear from God?','What distractions are drowning out His voice in your life right now?','What is one step you can take to create more stillness this week?']
},
{
id:'d3', date:'Saturday, 31 May 2025',
title:'Strength for Today',
scripture:'"He gives power to the faint, and to him who has no might he increases strength."',
ref:'Isaiah 40:29',
body:'There are days when you wake up already tired. When the weight of responsibilities, worries, and the demands of life press down before the day has even begun. You wonder how you will make it through.\n\nThis verse is for those days. God does not only strengthen those who are strong — He specifically gives power to the faint. To the weary. To those who have nothing left.\n\nYou do not have to manufacture strength today. You simply have to come to Him, honest about your weakness, and receive what He freely gives.',
reflection:['Are you trying to operate in your own strength right now?','What would it look like practically to depend on God\'s strength today?','Memorise Isaiah 40:29 and speak it over yourself this morning.']
}
];



const readingPlans = [
{
id:'rp1', title:'30 Days Through the Psalms', days:30,
description:'A month-long journey through the Psalms — songs of lament, praise, trust and longing that mirror every human emotion.',
readings:[
{day:1, ref:'Psalm 1–2', note:'The blessed life'},
{day:2, ref:'Psalm 8–9', note:'God\'s glory'},
{day:3, ref:'Psalm 19–20', note:'Creation speaks'},
{day:4, ref:'Psalm 22–23', note:'Shepherd & Cross'},
{day:5, ref:'Psalm 27', note:'One thing I ask'},
]
},
{
id:'rp2', title:'The Life of Christ — 21 Days', days:21,
description:'Follow the life, teachings, death and resurrection of Jesus through the Gospel of Luke over three weeks.',
readings:[
{day:1, ref:'Luke 1:1–38', note:'The announcement'},
{day:2, ref:'Luke 2:1–52', note:'Birth & childhood'},
{day:3, ref:'Luke 3–4', note:'Baptism & temptation'},
{day:4, ref:'Luke 5:1–32', note:'First disciples'},
{day:5, ref:'Luke 6:1–49', note:'Sermon on the Plain'},
]
},
{
id:'rp3', title:'Paul\'s Letters — 14 Days', days:14,
description:'A two-week journey through Romans and Galatians, exploring grace, faith, and freedom in Christ.',
readings:[
{day:1, ref:'Romans 1:1–32', note:'The human condition'},
{day:2, ref:'Romans 3:21–4:25', note:'Righteousness by faith'},
{day:3, ref:'Romans 5–6', note:'Peace & new life'},
{day:4, ref:'Romans 8', note:'Life in the Spirit'},
{day:5, ref:'Romans 12', note:'Living sacrifice'},
]
}
];



let testimonies = [
{
id:'t1', name:'Miriam C.', category:'Healing',
title:'God Healed My Son',
body:'My son was diagnosed with a severe kidney condition at the age of seven. The doctors gave us very little hope. For months we prayed, fasted, and trusted God even when the reports were bad. Then one morning, the scan showed no trace of the disease. The doctors could not explain it. I can. God healed him completely. To this day, six years later, he is perfectly healthy. God is still a miracle-working God.',
date: 1748563200000, likes:31, likedByMe:false
},
{
id:'t2', name:'Joseph M.', category:'Provision',
title:'Fees Paid — I Don\'t Know How',
body:'I was in my second year at university with no money for fees and a deadline the next morning. I had exhausted every option — family, friends, loans. I knelt down at 10pm and told God I had nothing left. At 6am the next morning, I received a phone call from a church member I had not spoken to in two years. She said God told her to pay my fees in full. I wept. God is not early, He is not late. He is always on time.',
date: 1748649600000, likes:47, likedByMe:false
}
];



function renderDevotions() {
document.getElementById('devotions-count').textContent = `${devotions.length} devotion${devotions.length!==1?'s':''}`;
// Featured = first/today's
const today = devotions[0];
document.getElementById('devo-today').innerHTML = `
<div class="devo-date-badge">Today · ${today.date}</div>
<h3>${today.title}</h3>
<div class="devo-scripture-block">
${today.scripture}
<div class="devo-scripture-ref">${today.ref}</div>
</div>
<div class="devo-body">${today.body.replace(/\n/g,'<br><br>')}</div>
<div class="devo-reflection">
<h4>Reflection Questions</h4>
<ul>${today.reflection.map(r=>`<li>${r}</li>`).join('')}</ul>
</div>`;
// Archive = rest
const archive = devotions.slice(1);
document.getElementById('devo-grid').innerHTML = archive.map(d=>`
<div class="devo-card" onclick="openDevo('${d.id}')">
<div class="devo-card-date">${d.date}</div>
<h4>${d.title}</h4>
<div class="devo-card-ref">${d.ref}</div>
<div class="devo-card-preview">${d.body}</div>
</div>`).join('');
}
function openDevo(id) {
const d = devotions.find(x=>x.id===id); if(!d) return;
const overlay = document.createElement('div');
overlay.className='devo-modal-overlay';
overlay.innerHTML=`<div class="devo-modal-box">
<button style="float:right;background:none;border:none;font-size:1.4rem;color:var(--ink-faint);cursor:pointer;margin-bottom:16px" onclick="this.closest('.devo-modal-overlay').remove();document.body.style.overflow=''">✕</button>
<div class="devo-date-badge">${d.date}</div>
<h3 style="font-family:var(--serif);font-size:1.7rem;font-weight:600;color:var(--ink);margin-bottom:10px">${d.title}</h3>
<div class="devo-scripture-block">${d.scripture}<div class="devo-scripture-ref">${d.ref}</div></div>
<div class="devo-body">${d.body.replace(/\n/g,'<br><br>')}</div>
<div class="devo-reflection" style="margin-top:24px"><h4>Reflection Questions</h4><ul>${d.reflection.map(r=>`<li>${r}</li>`).join('')}</ul></div>
</div>`;
overlay.addEventListener('click', e=>{ if(e.target===overlay){overlay.remove();document.body.style.overflow='';}});
document.body.appendChild(overlay);
document.body.style.overflow='hidden';
}




function renderPlans() {
document.getElementById('plan-grid').innerHTML = readingPlans.map(p=>`
<div class="plan-card">
<div class="plan-card-head">
<h3>${p.title}</h3>
<span class="plan-days-badge">${p.days} days</span>
</div>
<div class="plan-card-body">
<p class="plan-desc">${p.description}</p>
<ul class="plan-readings">
${p.readings.map(r=>`
<li class="plan-reading-item">
<span class="plan-day-num">${r.day}</span>
<span class="plan-reading-ref">${r.ref}</span>
<span class="plan-reading-note">${r.note}</span>
</li>`).join('')}
<li class="plan-reading-item" style="color:var(--ink-faint);font-style:italic;font-size:.78rem">
<span style="width:28px"></span>… and ${p.days - p.readings.length} more days
</li>
</ul>
<button class="btn-start-plan">Begin This Plan →</button>
</div>
</div>`).join('');
}



function renderTestimonies() {
document.getElementById('testi-count').textContent = `${testimonies.length} testimonies`;
const el = document.getElementById('testi-grid');
if(!testimonies.length){el.innerHTML=`<div class="no-testi">No testimonies yet — be the first to share what God has done.</div>`;return;}
el.innerHTML = testimonies.map((t,i)=>{
const long = t.body.length > 280;
return `
<div class="testi-card" style="animation-delay:${i*.06}s">
${isAdmin?`<button class="testi-admin-del" onclick="deleteTestimony('${t.id}')">✕</button>`:''}
<div class="testi-cat">${t.category}</div>
<h4>${t.title}</h4>
<div class="testi-body ${long?'clamped':''}" id="tb-${t.id}">${t.body}</div>
${long?`<button class="read-toggle" style="margin:6px 0 10px" onclick="toggleTesti('${t.id}',this)">Read more</button>`:''}
<div class="testi-footer">
<div>
<div class="testi-author">— ${t.name}</div>
<div class="testi-date">${new Date(t.date).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}</div>
</div>
<div class="testi-actions">
<button class="btn-testi-like ${t.likedByMe?'liked':''}" onclick="likeTestimony('${t.id}')">
${t.likedByMe?'♥':'♡'} <span id="tlc-${t.id}">${t.likes}</span>
</button>
</div>
</div>
</div>`; }).join('');
}
function toggleTesti(id,btn){
const el=document.getElementById('tb-'+id);
btn.textContent=el.classList.toggle('clamped')?'Read more':'Show less';
}
function likeTestimony(id){
const t=testimonies.find(x=>x.id===id);if(!t)return;
t.likedByMe=!t.likedByMe;t.likes+=t.likedByMe?1:-1;
renderTestimonies();
}
function submitTestimony(){
const name=document.getElementById('t-name').value.trim();
const title=document.getElementById('t-title').value.trim();
const body=document.getElementById('t-body').value.trim();
const cat=document.getElementById('t-cat').value;
if(!name){alert('Please enter your name.');return;}
if(!title){alert('Please enter a title.');return;}
if(!body){alert('Please write your testimony.');return;}
testimonies.unshift({id:'t'+Date.now(),name,title,body,category:cat,date:Date.now(),likes:0,likedByMe:false});
markChanged(); renderTestimonies();
['t-name','t-title','t-body'].forEach(id=>document.getElementById(id).value='');
document.getElementById('testi-grid').scrollIntoView({behavior:'smooth',block:'start'});
}
function deleteTestimony(id){
if(!confirm('Remove this testimony?'))return;
testimonies=testimonies.filter(t=>t.id!==id);markChanged();renderTestimonies();
}


function renderComments(postId) {
const post = posts.find(p=>p.id===postId); if(!post) return;
const comments = post.comments||[];
const el = document.getElementById('comments-'+postId); if(!el) return;
el.innerHTML = `
${comments.map(c=>`
<div class="comment-item">
<div class="comment-avatar">${c.name[0].toUpperCase()}</div>
<div class="comment-bubble">
<div class="cname">${c.name}</div>
<div class="ctext">${c.text}</div>
<div class="cdate">${new Date(c.date).toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</div>
</div>
</div>`).join('')}
<div class="comment-form">
<input type="text" id="cn-${postId}" placeholder="Your name">
<textarea id="ct-${postId}" placeholder="Write a comment…"></textarea>
<button class="btn-comment" onclick="addComment('${postId}')">Reply</button>
</div>`;
}
function toggleComments(postId) {
const body = document.getElementById('cbody-'+postId);
const btn = document.getElementById('ctoggle-'+postId);
const post = posts.find(p=>p.id===postId);
const count= (post?.comments||[]).length;
const open = body.classList.toggle('hidden');
btn.textContent = open ? `💬 ${count} comment${count!==1?'s':''}` : '▲ Hide comments';
if(!open) renderComments(postId);
}
function addComment(postId){
const name = document.getElementById('cn-'+postId).value.trim();
const text = document.getElementById('ct-'+postId).value.trim();
if(!name||!text){alert('Please enter your name and comment.');return;}
const post = posts.find(p=>p.id===postId); if(!post) return;
if(!post.comments) post.comments=[];
post.comments.push({id:'c'+Date.now(),name,text,date:Date.now()});
markChanged(); renderComments(postId);
// update toggle button count
const btn=document.getElementById('ctoggle-'+postId);
if(btn) btn.textContent=`▲ Hide comments`;
}



function toggleShare(postId){
const el=document.getElementById('share-popup-'+postId);
document.querySelectorAll('.share-popup').forEach(p=>{if(p.id!=='share-popup-'+postId)p.remove();});
if(el){el.remove();return;}
const post=posts.find(p=>p.id===postId);if(!post)return;
const text=encodeURIComponent(`"${post.title}" — ${post.body.slice(0,120)}…\n\nRead more on Grace Resources.`);
const url=encodeURIComponent(window.location.href);
const popup=document.createElement('div');
popup.id='share-popup-'+postId; popup.className='share-popup';
popup.innerHTML=`
<button class="share-opt whatsapp" onclick="window.open('https://wa.me/?text=${text}')">WhatsApp</button>
<button class="share-opt facebook" onclick="window.open('https://www.facebook.com/sharer/sharer.php?u=${url}')">Facebook</button>
<button class="share-opt copy" onclick="navigator.clipboard.writeText(decodeURIComponent('${text}')).then(()=>alert('Copied!'))">Copy</button>`;
document.getElementById('share-'+postId).appendChild(popup);
}
document.addEventListener('click',e=>{
if(!e.target.closest('.share-btn')) document.querySelectorAll('.share-popup').forEach(p=>p.remove());
});
document.addEventListener('keydown',e=>{
if(e.key==='Escape'){
closePreviewBtn();
if(!document.getElementById('login-modal').classList.contains('hidden')) closeLogin();
}
});
init();