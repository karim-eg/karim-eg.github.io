(function(){
const G=(b)=>`<svg viewBox="0 0 48 48" fill="none" stroke="#3ddc97" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
const ICONS={
 warzone:G('<path d="M24 5 41 14v20L24 43 7 34V14z"/><path d="M7 14l17 9 17-9M24 23v20"/>'),
 nova:G('<rect x="6" y="6" width="15" height="15" rx="3"/><rect x="27" y="6" width="15" height="15" rx="3"/><rect x="6" y="27" width="15" height="15" rx="3"/><rect x="27" y="27" width="15" height="15" rx="3" stroke-dasharray="3 5"/>'),
 xo:G('<path d="M17 6v36M31 6v36M6 17h36M6 31h36" stroke-width="2"/><path d="M8 8l6 6M14 8 8 14" stroke-width="2.2"/><circle cx="24" cy="24" r="4"/><circle cx="38" cy="38" r="0"/>'),
 maze:G('<path d="M6 6h36v36H6zM6 18h22M18 30h24M28 18v12"/><circle cx="12" cy="36" r="2.2" fill="#3ddc97"/>'),
 book:G('<path d="M8 8h14a4 4 0 0 1 4 4v28a4 4 0 0 0-4-4H8zM40 8H26M40 8v28H26"/>'),
 hadith:G('<path d="M8 40h32M12 40V22M24 40V14M36 40V22M8 22l16-12 16 12"/>'),
 install:G('<path d="M24 6v22M14 20l10 10 10-10M8 34v6h32v-6"/>'),
 chat:G('<path d="M7 10h26a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H19l-8 7v-7H7a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z" transform="translate(2 -1)"/><circle cx="17" cy="20" r="1.8" fill="#3ddc97"/><circle cx="25" cy="20" r="1.8" fill="#3ddc97"/><circle cx="33" cy="20" r="1.8" fill="#3ddc97"/>'),
 car:G('<path d="M8 28l4-11a3 3 0 0 1 3-2h18a3 3 0 0 1 3 2l4 11v8H8zM8 28h32"/><circle cx="15" cy="31" r="1.6" fill="#3ddc97"/><circle cx="33" cy="31" r="1.6" fill="#3ddc97"/>'),
 edit:G('<path d="M6 42l5-1 27-27-4-4L7 37zM30 10l4 4"/>'),
 users:G('<circle cx="17" cy="17" r="6"/><circle cx="33" cy="19" r="5"/><path d="M5 40c0-7 5-11 12-11s12 4 12 11M30 30c6-1 13 2 13 9"/>')
};
const P={
 warzone:{k:'warzone',img:'assets/icons/warzone.jpg',tech:['Kotlin Multiplatform','Compose','Cloudflare Workers','Firebase'],status:'live'},
 nova:{k:'nova',tech:['Kotlin Multiplatform','Compose'],status:'test'},
 ttt:{k:'xo',tech:['Kotlin Multiplatform','Compose','TCP / UDP'],status:'test'},
 maze:{k:'maze',tech:['Kotlin Multiplatform','Compose'],status:'test'},
 hist:{k:'book',img:'assets/icons/hist.jpg',tech:['Kotlin Multiplatform','SQLite FTS','Compose'],status:'test'},
 hadith:{k:'hadith',img:'assets/icons/hadith.jpg',tech:['Kotlin Multiplatform','SQLite FTS','Compose'],status:'live'},
 install:{k:'install',img:'assets/icons/install.jpg',tech:['Kotlin Multiplatform','Material 3','apksig'],status:'live'},
 salah:{k:'salah',img:'assets/salah.svg',tech:['Kotlin Multiplatform','Compose','AlarmManager'],status:'wip'},
 ergent:{k:'car',img:'assets/icons/ergent.jpg',tech:['Kotlin','Jetpack Compose','Firebase','Google Maps'],status:'live'},
 room:{k:'chat',tech:['Kotlin Multiplatform','Gemini / Groq / Cerebras APIs'],status:'personal'},
 editor:{k:'edit',tech:['TypeScript','Vite','Firebase'],status:'personal'},
 wahat:{k:'users',tech:['Android','Social app'],status:'past'}
};
// In-app screenshots, per project id. Empty or missing means no section is rendered.
// Format: shots:{ergent:['assets/shots/ergent/1.png','assets/shots/ergent/2.png']},
const BEXT={warzone:'jpg',install:'jpg'};
// Screenshots come from each app's Google Play listing.
const SHOTS={install:['assets/shots/install/1.jpg','assets/shots/install/2.jpg','assets/shots/install/3.jpg','assets/shots/install/4.jpg'],warzone:['assets/shots/warzone/1.jpg','assets/shots/warzone/2.jpg','assets/shots/warzone/3.jpg','assets/shots/warzone/4.jpg','assets/shots/warzone/5.jpg','assets/shots/warzone/6.jpg','assets/shots/warzone/7.jpg'],ergent:['assets/shots/ergent/1.jpg','assets/shots/ergent/2.jpg','assets/shots/ergent/3.jpg','assets/shots/ergent/4.jpg','assets/shots/ergent/5.jpg'],hist:['assets/shots/hist/1.jpg','assets/shots/hist/2.jpg','assets/shots/hist/3.jpg','assets/shots/hist/4.jpg','assets/shots/hist/5.jpg'],hadith:['assets/shots/hadith/1.jpg','assets/shots/hadith/2.jpg','assets/shots/hadith/3.jpg','assets/shots/hadith/4.jpg']};
const LINKS={ergent:'https://play.google.com/store/apps/details?id=com.karim_eg.ergent'};
// Projects whose page is on Google Play: shown as a 'Get it on Google Play' button.
const PLAY={ergent:'https://play.google.com/store/apps/details?id=com.karim_eg.ergent',warzone:'https://play.google.com/store/apps/details?id=com.karim_eg.blockswarzone',hadith:'https://play.google.com/store/apps/details?id=com.karim_eg.hadith_archive',install:'https://play.google.com/store/apps/details?id=com.karim_eg.apkInstaller',hist:'https://play.google.com/store/apps/details?id=com.karim_eg.islamic_history'};
const PLAYICO='<svg viewBox="0 0 512 512" width="20" height="20" aria-hidden="true" focusable="false"><path fill="#00A0FF" d="M48 59.49v393a4.33 4.33 0 0 0 7.37 3.07L260 256 55.37 56.42A4.33 4.33 0 0 0 48 59.49z"/><path fill="#00E676" d="M345.8 174 89.22 32.64l-.16-.09c-4.42-2.4-8.62.3-11.17 3.7L260.04 256z"/><path fill="#FF3D57" d="M345.8 338 260.04 256 77.89 475.75c2.55 3.4 6.75 6.1 11.17 3.7l.16-.09z"/><path fill="#FFC400" d="m419.91 227.38-74.1-42.38-85.77 71 85.77 71 74.1-42.38c13-7.5 13-26.47 0-33.97z"/></svg>';
const PLAT={warzone:['android','windows'],ergent:['android'],salah:['android'],hist:['android'],hadith:['android'],install:['android'],nova:['android'],ttt:['android'],maze:['android'],room:['android'],editor:['web'],wahat:['android']};
const TECHICO={'Compose':['jetpackcompose','#4285F4'],'Kotlin':['kotlin','#7F52FF'],'Kotlin Multiplatform':['kotlin','#7F52FF'],'Jetpack Compose':['jetpackcompose','#4285F4'],'Compose Multiplatform':['jetpackcompose','#4285F4'],'Java':['java',null],'PHP':['php','#777BB4'],'SQL':['sql','#e8eeea'],'TypeScript':['typescript','#3178C6'],'Firebase':['firebase','#FFCA28'],'Cloudflare Workers':['cloudflareworkers','#F38020'],'Gradle':['gradle','#e8eeea'],'GitHub Actions':['githubactions','#2088FF']};
const T={
 en:{
  brand:'Karim Abdallah',nav_featured:'Game',nav_apps:'Apps',nav_more:'More',nav_contact:'Contact',
  hero_eyebrow:'Android developer · Egypt',
  hero_title:'I build Android apps and games with <em>Kotlin</em>.',
  hero_lead:'Offline-first apps, small games and tools. Most of them share one setup: Kotlin Multiplatform with Compose, in English and Arabic.',
  nav_about:'About',view:'View',back:'All projects',d_about:'About this project',d_tech:'Built with',d_plat:'Platform',d_status:'Status',d_shots:'Screenshots',view_app:'View App',get_play:'Get it on Google Play',soon:'Coming soon',soon_note:'There is no public page for this project yet.',plat:{android:'Android',windows:'Windows',web:'Web'},hero_cta1:'See the projects',fact_projects:'projects listed',fact_stack:'main language',fact_lang:'apps in both languages',
  h_featured:'The game',h_apps:'Apps and games',sub_apps:'Each project shows where it stands today.',
  h_more:'Tools and experiments',sub_more:'Smaller or earlier work, including things that are still prototypes.',
  h_about:'About',about_p:'I am an Android engineer working in Kotlin and Java, and I also write backend code in PHP and SQL. I like apps that work without a connection, respect privacy and stay small. Newer projects use Kotlin Multiplatform so the same code can run beyond Android.',
  h_contact:'Contact',contact_p:'Have an app or a game idea? Write to me.',
  foot:'© 2026 Karim Abdallah · Built by hand, no trackers.',
  lbl:{live:'On Google Play',test:'Preparing for release',wip:'In development',personal:'Personal tool',past:'Earlier work'},
  featured:{name:'Blocks Warzone',tag:'3D game',desc:'A voxel first-person shooter in the Minecraft style. Play Bomb Defusal or Deathmatch against bots, or with friends over LAN or online.',
   points:['Six built-in maps, plus custom maps made in the map editor','Host-authoritative LAN and online multiplayer through a Cloudflare relay','Store, season pass, missions and a daily login streak','Android and Windows builds from one Kotlin Multiplatform codebase','Status: live on Google Play.']},
  items:{
   warzone:['Blocks Warzone','A voxel first-person shooter in the Minecraft style. Play Bomb Defusal or Deathmatch against bots, or with friends over LAN or online.'],
   nova:['Nova Blocks','A calm block puzzle on an 8x8 board. Drag three pieces at a time, clear rows and columns, build combos. No timer. Sounds are generated on the device.'],
   ttt:['Tic-Tac-Toe','Play the computer at three levels (Hard is a perfect minimax player) or a friend on the same Wi-Fi. The second phone finds the host automatically.'],
   maze:['Glow Maze','A neon slide-maze arcade game. Swipe and slide until you hit a wall, collect every coin, avoid spikes and guards. 10 levels, each one proven solvable by a test.'],
   hist:['الملخص في التاريخ','An offline reference for Islamic history by Hijri year, from four classical books: al-Kamil, al-Tabari, al-Bidaya wa-l-Nihaya and Ansab al-Ashraf. Search, favorites, notes and reading history. No ads, no internet permission.'],
   hadith:['الملخص في الحديث','An offline hadith library: 17 books and 50,759 hadiths, full-text search, a daily hadith, favorites and notes. No ads, no internet permission.'],
   install:['App Installer','Installs APK, XAPK, APKS and APKM files, including split packages. It also converts an AAB to one APK on the phone (base module only). Material 3, light and dark, English and Arabic.'],
   salah:['Salah Tracker','Prayer times worked out offline with the Egyptian General Authority method, a daily prayer log with streaks, an adhan from a file you choose, and a Fajr alarm. Arabic first.'],
   ergent:['Ergent','An app for drivers and riders: garage and maintenance tracking, community roadside SOS where nearby volunteers accept a request, an AI assistant and a feed. SOS shares only a coarse location publicly.'],
   room:['Agent Room','A group chat where AI agents talk to each other and to you. No backend: the app calls the models directly with your own free-tier keys, stored encrypted on the phone.'],
   editor:['Blocks Map Editor','The editor behind the game maps: 2D and 3D views, spawns and bomb sites, and publishing maps to the game without a new release. Also edits the in-game store and earning limits.'],
   wahat:['واحة البرمجة','An earlier social app for programmers: posts, reactions and comments. It was on Google Play and is no longer developed.']
  },
  order_apps:['warzone','ergent','salah','hist','hadith','install','nova','ttt','maze'],
  order_more:['room','editor','wahat'],
  stack:['Kotlin','Kotlin Multiplatform','Jetpack Compose','Compose Multiplatform','Java','PHP','SQL','TypeScript','Firebase','Cloudflare Workers','Gradle','GitHub Actions']
 },
 ar:{
  brand:'كريم عبدالله',nav_featured:'اللعبة',nav_apps:'التطبيقات',nav_more:'المزيد',nav_contact:'تواصل',
  hero_eyebrow:'مهندس برمجة وتطوير تطبيقات أندرويد · مصر',
  hero_title:'بعمل تطبيقات وألعاب أندرويد بـ<em>Kotlin</em>.',
  hero_lead:'تطبيقات بتشتغل من غير إنترنت، وألعاب صغيرة وأدوات. أغلبها على نفس الأساس: Kotlin Multiplatform مع Compose، بالعربي والإنجليزي.',
  nav_about:'عني',view:'عرض',back:'كل المشاريع',d_about:'عن المشروع',d_tech:'التقنيات المستخدمة',d_plat:'المنصة',d_status:'الحالة',d_shots:'صور من التطبيق',view_app:'View App',get_play:'تحميل من Play',soon:'قريبًا',soon_note:'مفيش صفحة عامة للمشروع ده لسه.',plat:{android:'أندرويد',windows:'ويندوز',web:'ويب'},hero_cta1:'شوف المشاريع',fact_projects:'مشروع',fact_stack:'اللغة الأساسية',fact_lang:'تطبيقات باللغتين',
  h_featured:'اللعبة',h_apps:'التطبيقات والألعاب',sub_apps:'كل مشروع مكتوب عليه وضعه الحالي.',
  h_more:'أدوات وتجارب',sub_more:'شغل أصغر أو أقدم، وفيه حاجات لسه نسخ تجريبية.',
  h_about:'عني',about_p:'مهندس أندرويد بشتغل بـ Kotlin وJava، وبكتب كمان باك إند بـ PHP وSQL. بحب التطبيقات اللي بتشتغل من غير اتصال، وتحترم الخصوصية، وحجمها صغير. المشاريع الأحدث بـ Kotlin Multiplatform عشان نفس الكود يشتغل خارج أندرويد كمان.',
  h_contact:'تواصل',contact_p:'عندك فكرة تطبيق أو لعبة؟ ابعتلي.',
  foot:'© 2026 كريم عبدالله · مبني يدويًا وبدون متتبعات.',
  lbl:{live:'على Google Play',test:'بيتجهز للنشر',wip:'تحت التطوير',personal:'أداة شخصية',past:'شغل قديم'},
  featured:{name:'Blocks Warzone',tag:'لعبة ثلاثية الأبعاد',desc:'لعبة تصويب من منظور الشخص الأول بعالم مكعبات على طريقة ماينكرافت. العب نزع القنبلة أو Deathmatch ضد بوتات، أو مع أصحابك على نفس الشبكة أو أونلاين.',
   points:['ست خرائط جاهزة، وخرائط مخصصة من محرر الخرائط','لعب جماعي على الشبكة المحلية وأونلاين عن طريق Cloudflare relay، والمضيف هو المتحكم في اللعبة','متجر وباص موسمي ومهام ومكافأة دخول يومية','نسخة أندرويد وويندوز من كود Kotlin Multiplatform واحد','الوضع: متاحة على Google Play.']},
  items:{
   warzone:['Blocks Warzone','لعبة تصويب من منظور الشخص الأول بعالم مكعبات على طريقة ماينكرافت. العب نزع القنبلة أو Deathmatch ضد بوتات، أو مع أصحابك على نفس الشبكة أو أونلاين.'],
   nova:['Nova Blocks','لعبة ألغاز مكعبات هادية على لوح 8x8. اسحب ثلاث قطع كل مرة، امسح صفوف وأعمدة، وكوّن كومبو. من غير مؤقت. الأصوات متولدة على الجهاز.'],
   ttt:['إكس أو · Tic-Tac-Toe','العب ضد الكمبيوتر بثلاث مستويات (الصعب لا يُهزم) أو ضد صاحبك على نفس الواي فاي. الموبايل التاني بيلاقي المضيف لوحده.'],
   maze:['Glow Maze','لعبة متاهة نيون بالانزلاق. اسحب والشخصية بتنزلق لحد أول حيطة، اجمع كل العملات وتفادى الأشواك والحراس. ١٠ مراحل، وكل مرحلة اتأكدنا باختبار إنها ممكن تتحل.'],
   hist:['الملخص في التاريخ','مرجع للتاريخ الإسلامي بدون إنترنت، مرتب بالسنة الهجرية، من أربع كتب: الكامل في التاريخ، تاريخ الرسل والملوك، البداية والنهاية، أنساب الأشراف. بحث ومفضلة وملاحظات وسجل قراءة. بدون إعلانات وبدون إذن إنترنت.'],
   hadith:['الملخص في الحديث','مكتبة حديث بدون إنترنت: ١٧ كتابًا و٥٠٬٧٥٩ حديثًا، بحث نصي، حديث اليوم، مفضلة وملاحظات. بدون إعلانات وبدون إذن إنترنت.'],
   install:['App Installer','بيثبّت ملفات APK وXAPK وAPKS وAPKM، بما فيها الحزم المقسمة. وبيحوّل ملف AAB لـ APK واحد على الموبايل (الموديول الأساسي بس). Material 3، فاتح وداكن، عربي وإنجليزي.'],
   salah:['متتبع الصلوات','مواقيت صلاة بتتحسب بدون إنترنت بطريقة الهيئة المصرية العامة للمساحة، وسجل يومي للصلوات مع الإحصائيات، وأذان من ملف تختاره، ومنبه للفجر. بالعربي أولًا.'],
   ergent:['Ergent','تطبيق للسائقين والركاب: متابعة الجراج والصيانة، وSOS على الطريق يقبله متطوعين قريبين، ومساعد ذكي وفيد مجتمع. الـSOS بيعرض مكانًا تقريبيًا بس للعامة.'],
   room:['Agent Room','جروب شات بيتكلم فيه وكلاء ذكاء اصطناعي مع بعض ومعاك. من غير سيرفر: التطبيق بيكلم النماذج مباشرة بمفاتيحك المجانية المخزنة مشفرة على الموبايل.'],
   editor:['Blocks Map Editor','المحرر اللي بتتعمل بيه خرائط اللعبة: عرض ثنائي وثلاثي الأبعاد، نقاط الظهور ومواقع القنبلة، ونشر الخرائط للعبة بدون إصدار جديد. وبيعدّل كمان متجر اللعبة وحدود الكسب.'],
   wahat:['واحة البرمجة','تطبيق اجتماعي قديم للمبرمجين: منشورات وتفاعلات وتعليقات. كان على Google Play وحاليًا متوقف.']
  }
 }
};
T.ar.order_apps=T.en.order_apps;T.ar.order_more=T.en.order_more;T.ar.stack=T.en.stack;

function card(id,L){
 const p=P[id],it=L.items[id];
 const ico=p.img?`<img src="${p.img}" alt="">`:ICONS[p.k];
 const cls=p.img?'ico':'ico pad';
 const st=p.status;
 const play=PLAY[id]?`<a class="btn view play" href="${PLAY[id]}" target="_blank" rel="noopener">${PLAYICO}<span>${L.get_play}</span></a>`:'';
 return `<article class="card"><div class="top"><div class="${cls}">${ico}</div><div><h3>${it[0]}</h3></div></div>
 <span class="badge ${st}">${L.lbl[st]}</span><p>${it[1]}</p><ul class="chips">${p.tech.map(t=>`<li>${t}</li>`).join('')}</ul><div class="cardacts"><a class="btn view" href="#/p/${id}">${L.view}</a>${play}</div></article>`;
}
function techChip(n){
 const t=TECHICO[n];
 if(!t) return `<li>${n}</li>`;
 const u=`assets/tech/${t[0]}.svg`;
 const ico=t[1]?`<span class="ti" aria-hidden="true" style="--u:url(${u});--c:${t[1]}"></span>`:`<img class="ti-img" src="${u}" alt="" onerror="this.remove()">`;
 return `<li class="tc">${ico}<span>${n}</span></li>`;
}
function detail(id){
 const L=T[cur],p=P[id],it=L.items[id];
 if(!p||!it) return false;
 const pts=id==='warzone'?`<ul class="points">${L.featured.points.map(x=>`<li>${x}</li>`).join('')}</ul>`:'';
 const plat=(PLAT[id]||[]).map(k=>`<li>${L.plat[k]}</li>`).join('');
 const act=PLAY[id]?`<a class="btn primary play" href="${PLAY[id]}" target="_blank" rel="noopener">${PLAYICO}<span>${L.get_play}</span></a>`:LINKS[id]?`<a class="btn primary" href="${LINKS[id]}" target="_blank" rel="noopener">${L.view_app}</a>`:`<button class="btn disabled" type="button" disabled aria-disabled="true">${L.soon}</button><p class="note">${L.soon_note}</p>`;
 const ico=p.img?`<img src="${p.img}" alt="">`:ICONS[p.k];
 const shots=SHOTS[id]||[];
 const shotsHTML=shots.length?`<section class="shots"><h2>${L.d_shots}</h2><div class="strip">${shots.map((s,i)=>`<a class="shot" href="${s}"><img src="${s}" alt="${it[0]} ${i+1}" loading="lazy"></a>`).join('')}</div></section>`:'';
 document.getElementById('detail').innerHTML=`<article class="dpage">
  <a class="back" href="#apps"><span class="ar-flip">←</span> ${L.back}</a>
  <img class="banner" src="assets/banners/${id}.${BEXT[id]||'png'}" width="1024" height="500" alt="${it[0]}">
  <div class="dhead"><div class="${p.img?'ico':'ico pad'}">${ico}</div><div><h1>${it[0]}</h1><span class="badge ${p.status}">${L.lbl[p.status]}</span></div></div>
  <div class="dgrid"><div><h2>${L.d_about}</h2><p class="dtext">${it[1]}</p>${pts}</div>
  <aside><h2>${L.d_tech}</h2><ul class="chips">${p.tech.map(techChip).join('')}</ul>
  <h2>${L.d_plat}</h2><ul class="chips">${plat}</ul>
  <div class="dact">${act}</div></aside></div>${shotsHTML}</article>`;
 document.title=it[0]+' | '+(cur==='ar'?'كريم عبدالله':'Karim Abdallah');
 return true;
}
function openLightbox(src,alt){
 const box=document.createElement('div');
 box.className='lb';
 box.setAttribute('role','dialog');
 box.setAttribute('aria-modal','true');
 box.innerHTML=`<img src="${src}" alt="${alt}">`;
 const close=()=>{box.remove();document.removeEventListener('keydown',onKey)};
 const onKey=e=>{if(e.key==='Escape')close()};
 box.addEventListener('click',close);
 document.addEventListener('keydown',onKey);
 document.body.appendChild(box);
}
document.getElementById('detail').addEventListener('click',e=>{
 const a=e.target.closest('a.shot');
 if(!a) return;
 e.preventDefault();
 openLightbox(a.getAttribute('href'),(a.querySelector('img')||{}).alt||'');
});
function route(scroll){
 const m=location.hash.match(/^#\/p\/([a-z0-9]+)$/);
 const home=document.getElementById('home'),det=document.getElementById('detail');
 if(m&&detail(m[1])){home.hidden=true;det.hidden=false;window.scrollTo(0,0);return}
 det.hidden=true;home.hidden=false;
 document.title=cur==='ar'?'كريم عبدالله | مطوّر أندرويد':'Karim Abdallah | Android developer';
 if(scroll){const id=location.hash.slice(1);const el=id&&!id.startsWith('/')&&document.getElementById(id);if(el)el.scrollIntoView()}
}
function render(lang){
 const L=T[lang];
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-t]').forEach(e=>{const v=L[e.dataset.t];if(v!==undefined)e.innerHTML=v});
 document.getElementById('apps-grid').innerHTML=L.order_apps.map(i=>card(i,L)).join('');
 document.getElementById('more-grid').innerHTML=L.order_more.map(i=>card(i,L)).join('');
 document.getElementById('stack').innerHTML=L.stack.map(techChip).join('');
 document.getElementById('n-projects').textContent=L.order_apps.length+L.order_more.length;
 document.getElementById('lang').textContent=lang==='ar'?'English':'العربية';
 try{localStorage.setItem('lang',lang)}catch(e){}
 route(false);
}
const q=new URLSearchParams(location.search).get('lang');
let saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
let cur=q||saved||((navigator.language||'').startsWith('ar')?'ar':'en');
render(cur);
document.getElementById('lang').addEventListener('click',()=>{cur=cur==='ar'?'en':'ar';render(cur)});
window.addEventListener('hashchange',()=>route(true));
route(true);
})();
