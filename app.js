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
 eye:G('<path d="M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24z"/><circle cx="24" cy="24" r="5"/>'),
 mic:G('<rect x="18" y="5" width="12" height="22" rx="6"/><path d="M11 22a13 13 0 0 0 26 0M24 35v8"/>'),
 web:G('<circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6c-8 9-8 27 0 36M24 6c8 9 8 27 0 36"/>'),
 edit:G('<path d="M6 42l5-1 27-27-4-4L7 37zM30 10l4 4"/>'),
 users:G('<circle cx="17" cy="17" r="6"/><circle cx="33" cy="19" r="5"/><path d="M5 40c0-7 5-11 12-11s12 4 12 11M30 30c6-1 13 2 13 9"/>')
};
const P={
 warzone:{k:'warzone',tech:['Kotlin Multiplatform','Compose','Cloudflare Workers','Firebase'],status:'wip'},
 nova:{k:'nova',tech:['Kotlin Multiplatform','Compose'],status:'test'},
 ttt:{k:'xo',tech:['Kotlin Multiplatform','Compose','TCP / UDP'],status:'test'},
 maze:{k:'maze',tech:['Kotlin Multiplatform','Compose'],status:'test'},
 hist:{k:'book',tech:['Kotlin Multiplatform','SQLite FTS','Compose'],status:'test'},
 hadith:{k:'hadith',tech:['Kotlin Multiplatform','SQLite FTS','Compose'],status:'wip'},
 install:{k:'install',tech:['Kotlin Multiplatform','Material 3','apksig'],status:'wip'},
 salah:{k:'salah',img:'assets/salah.svg',tech:['Kotlin Multiplatform','Compose','AlarmManager'],status:'wip'},
 ergent:{k:'car',tech:['Kotlin','Jetpack Compose','Firebase','Google Maps'],status:'live'},
 room:{k:'chat',tech:['Kotlin Multiplatform','Gemini / Groq / Cerebras APIs'],status:'personal'},
 rafiq:{k:'eye',tech:['Kotlin','CameraX','ML Kit','Tesseract','OpenCV'],status:'wip'},
 tilawa:{k:'mic',tech:['Kotlin Multiplatform','Compose'],status:'wip'},
 web:{k:'web',tech:['Kotlin Multiplatform','Compose for Web (wasm)'],status:'wip'},
 editor:{k:'edit',tech:['TypeScript','Vite','Firebase'],status:'personal'},
 wahat:{k:'users',tech:['Android','Social app'],status:'past'}
};
const LINKS={ergent:'https://play.google.com/store/apps/details?id=com.karim_eg.ergent'};
const T={
 en:{
  brand:'Karim Abdallah',nav_featured:'Game',nav_apps:'Apps',nav_more:'More',nav_contact:'Contact',
  hero_eyebrow:'Android developer · Egypt',
  hero_title:'I build Android apps and games with <em>Kotlin</em>.',
  hero_lead:'Offline-first apps, small games and tools. Most of them share one setup: Kotlin Multiplatform with Compose, in English and Arabic.',
  view:'View',close:'Close',d_status:'Status',d_tech:'Built with',d_note:'No public page yet. Details are on this site for now.',d_play:'Open on Google Play',hero_cta1:'See the projects',fact_projects:'projects listed',fact_stack:'main language',fact_lang:'apps in both languages',
  h_featured:'The game',h_apps:'Apps and games',sub_apps:'Each project shows where it stands today.',
  h_more:'Tools and experiments',sub_more:'Smaller or earlier work, including things that are still prototypes.',
  h_about:'About',about_p:'I am an Android engineer working in Kotlin and Java, and I also write backend code in PHP and SQL. I like apps that work without a connection, respect privacy and stay small. Newer projects use Kotlin Multiplatform so the same code can run beyond Android.',
  h_contact:'Contact',contact_p:'Have an app or a game idea? Write to me.',
  foot:'© 2026 Karim Abdallah · Built by hand, no trackers.',
  lbl:{live:'On Google Play',test:'Preparing for release',wip:'In development',personal:'Personal tool',past:'Earlier work'},
  featured:{name:'Blocks Warzone',tag:'3D game',desc:'A voxel first-person shooter in the Minecraft style. Play Bomb Defusal or Deathmatch against bots, or with friends over LAN or online.',
   points:['Six built-in maps, plus custom maps made in the map editor','Host-authoritative LAN and online multiplayer through a Cloudflare relay','Store, season pass, missions and a daily login streak','Android and Windows builds from one Kotlin Multiplatform codebase','Status: in development. Not on the store yet.']},
  items:{
   nova:['Nova Blocks','A calm block puzzle on an 8x8 board. Drag three pieces at a time, clear rows and columns, build combos. No timer. Sounds are generated on the device.'],
   ttt:['Tic-Tac-Toe','Play the computer at three levels (Hard is a perfect minimax player) or a friend on the same Wi-Fi. The second phone finds the host automatically.'],
   maze:['Glow Maze','A neon slide-maze arcade game. Swipe and slide until you hit a wall, collect every coin, avoid spikes and guards. 10 levels, each one proven solvable by a test.'],
   hist:['الملخص في التاريخ','An offline reference for Islamic history by Hijri year, from four classical books: al-Kamil, al-Tabari, al-Bidaya wa-l-Nihaya and Ansab al-Ashraf. Search, favorites, notes and reading history. No ads, no internet permission.'],
   hadith:['الملخص في الحديث','An offline hadith library: 17 books and 50,759 hadiths, full-text search, a daily hadith, favorites and notes. No ads, no internet permission.'],
   install:['App Installer','Installs APK, XAPK, APKS and APKM files, including split packages. It also converts an AAB to one APK on the phone (base module only). Material 3, light and dark, English and Arabic.'],
   salah:['Salah Tracker','Prayer times worked out offline with the Egyptian General Authority method, a daily prayer log with streaks, an adhan from a file you choose, and a Fajr alarm. Arabic first.'],
   ergent:['Ergent','An app for drivers and riders: garage and maintenance tracking, community roadside SOS where nearby volunteers accept a request, an AI assistant and a feed. SOS shares only a coarse location publicly.'],
   room:['Agent Room','A group chat where AI agents talk to each other and to you. No backend: the app calls the models directly with your own free-tier keys, stored encrypted on the phone.'],
   rafiq:['رفيق · Rafiq','An Arabic voice app for blind users. Point the camera and it reads Egyptian pound notes, reads printed text aloud, or describes what is ahead. Runs on the device.'],
   tilawa:['Tilawa (working name)','A Mushaf with a Read button: you recite, the app marks words that may be wrong. A prototype. Results are hints, not a ruling.'],
   web:['Mulakhas Web','A web version of the two Mulakhas apps, with the same data and look, built with Compose for the web.'],
   editor:['Blocks Map Editor','The editor behind the game maps: 2D and 3D views, spawns and bomb sites, and publishing maps to the game without a new release. Also edits the in-game store and earning limits.'],
   wahat:['واحة البرمجة','An earlier social app for programmers: posts, reactions and comments. It was on Google Play and is no longer developed.']
  },
  order_apps:['nova','ttt','maze','hist','hadith','install','salah','ergent'],
  order_more:['room','rafiq','tilawa','web','editor','wahat'],
  stack:['Kotlin','Kotlin Multiplatform','Jetpack Compose','Compose Multiplatform','Java','PHP','SQL','TypeScript','Firebase','Cloudflare Workers','Gradle','GitHub Actions']
 },
 ar:{
  brand:'كريم عبدالله',nav_featured:'اللعبة',nav_apps:'التطبيقات',nav_more:'المزيد',nav_contact:'تواصل',
  hero_eyebrow:'مهندس برمجة وتطوير تطبيقات أندرويد · مصر',
  hero_title:'بعمل تطبيقات وألعاب أندرويد بـ<em>Kotlin</em>.',
  hero_lead:'تطبيقات بتشتغل من غير إنترنت، وألعاب صغيرة وأدوات. أغلبها على نفس الأساس: Kotlin Multiplatform مع Compose، بالعربي والإنجليزي.',
  view:'عرض',close:'إغلاق',d_status:'الحالة',d_tech:'التقنيات',d_note:'مفيش صفحة عامة لسه. التفاصيل هنا على الموقع حاليًا.',d_play:'افتح على Google Play',hero_cta1:'شوف المشاريع',fact_projects:'مشروع',fact_stack:'اللغة الأساسية',fact_lang:'تطبيقات باللغتين',
  h_featured:'اللعبة',h_apps:'التطبيقات والألعاب',sub_apps:'كل مشروع مكتوب عليه وضعه الحالي.',
  h_more:'أدوات وتجارب',sub_more:'شغل أصغر أو أقدم، وفيه حاجات لسه نسخ تجريبية.',
  h_about:'عني',about_p:'مهندس أندرويد بشتغل بـ Kotlin وJava، وبكتب كمان باك إند بـ PHP وSQL. بحب التطبيقات اللي بتشتغل من غير اتصال، وتحترم الخصوصية، وحجمها صغير. المشاريع الأحدث بـ Kotlin Multiplatform عشان نفس الكود يشتغل خارج أندرويد كمان.',
  h_contact:'تواصل',contact_p:'عندك فكرة تطبيق أو لعبة؟ ابعتلي.',
  foot:'© 2026 كريم عبدالله · مبني يدويًا وبدون متتبعات.',
  lbl:{live:'على Google Play',test:'بيتجهز للنشر',wip:'تحت التطوير',personal:'أداة شخصية',past:'شغل قديم'},
  featured:{name:'Blocks Warzone',tag:'لعبة ثلاثية الأبعاد',desc:'لعبة تصويب من منظور الشخص الأول بعالم مكعبات على طريقة ماينكرافت. العب نزع القنبلة أو Deathmatch ضد بوتات، أو مع أصحابك على نفس الشبكة أو أونلاين.',
   points:['ست خرائط جاهزة، وخرائط مخصصة من محرر الخرائط','لعب جماعي على الشبكة المحلية وأونلاين عن طريق Cloudflare relay، والمضيف هو المتحكم في اللعبة','متجر وباص موسمي ومهام ومكافأة دخول يومية','نسخة أندرويد وويندوز من كود Kotlin Multiplatform واحد','الوضع: تحت التطوير. لسه مش على المتجر.']},
  items:{
   nova:['Nova Blocks','لعبة ألغاز مكعبات هادية على لوح 8x8. اسحب ثلاث قطع كل مرة، امسح صفوف وأعمدة، وكوّن كومبو. من غير مؤقت. الأصوات متولدة على الجهاز.'],
   ttt:['إكس أو · Tic-Tac-Toe','العب ضد الكمبيوتر بثلاث مستويات (الصعب لا يُهزم) أو ضد صاحبك على نفس الواي فاي. الموبايل التاني بيلاقي المضيف لوحده.'],
   maze:['Glow Maze','لعبة متاهة نيون بالانزلاق. اسحب والشخصية بتنزلق لحد أول حيطة، اجمع كل العملات وتفادى الأشواك والحراس. ١٠ مراحل، وكل مرحلة اتأكدنا باختبار إنها ممكن تتحل.'],
   hist:['الملخص في التاريخ','مرجع للتاريخ الإسلامي بدون إنترنت، مرتب بالسنة الهجرية، من أربع كتب: الكامل في التاريخ، تاريخ الرسل والملوك، البداية والنهاية، أنساب الأشراف. بحث ومفضلة وملاحظات وسجل قراءة. بدون إعلانات وبدون إذن إنترنت.'],
   hadith:['الملخص في الحديث','مكتبة حديث بدون إنترنت: ١٧ كتابًا و٥٠٬٧٥٩ حديثًا، بحث نصي، حديث اليوم، مفضلة وملاحظات. بدون إعلانات وبدون إذن إنترنت.'],
   install:['App Installer','بيثبّت ملفات APK وXAPK وAPKS وAPKM، بما فيها الحزم المقسمة. وبيحوّل ملف AAB لـ APK واحد على الموبايل (الموديول الأساسي بس). Material 3، فاتح وداكن، عربي وإنجليزي.'],
   salah:['متتبع الصلوات','مواقيت صلاة بتتحسب بدون إنترنت بطريقة الهيئة المصرية العامة للمساحة، وسجل يومي للصلوات مع الإحصائيات، وأذان من ملف تختاره، ومنبه للفجر. بالعربي أولًا.'],
   ergent:['Ergent','تطبيق للسائقين والركاب: متابعة الجراج والصيانة، وSOS على الطريق يقبله متطوعين قريبين، ومساعد ذكي وفيد مجتمع. الـSOS بيعرض مكانًا تقريبيًا بس للعامة.'],
   room:['Agent Room','جروب شات بيتكلم فيه وكلاء ذكاء اصطناعي مع بعض ومعاك. من غير سيرفر: التطبيق بيكلم النماذج مباشرة بمفاتيحك المجانية المخزنة مشفرة على الموبايل.'],
   rafiq:['رفيق','تطبيق صوتي بالعربي لمساعدة المكفوفين. وجّه الكاميرا فيقرأ فئة الجنيه المصري، أو يقرأ الورق بصوت عالي، أو يوصف اللي قدامك. بيشتغل على الجهاز.'],
   tilawa:['تلاوة (اسم مؤقت)','مصحف بزر «اقرأ»: تتلو والتطبيق يعلّم الكلمات اللي ممكن تكون غلط. نسخة تجريبية. النتائج إرشادية مش حكم.'],
   web:['الملخص ويب','نسخة ويب من تطبيقي الملخص، بنفس البيانات والشكل، مبنية بـ Compose للويب.'],
   editor:['Blocks Map Editor','المحرر اللي بتتعمل بيه خرائط اللعبة: عرض ثنائي وثلاثي الأبعاد، نقاط الظهور ومواقع القنبلة، ونشر الخرائط للعبة بدون إصدار جديد. وبيعدّل كمان متجر اللعبة وحدود الكسب.'],
   wahat:['واحة البرمجة','تطبيق اجتماعي قديم للمبرمجين: منشورات وتفاعلات وتعليقات. كان على Google Play وحاليًا متوقف.']
  }
 }
};
T.ar.order_apps=T.en.order_apps;T.ar.order_more=T.en.order_more;T.ar.stack=T.en.stack;

function viewBtn(id,L){
 if(LINKS[id]) return `<a class="btn view" href="${LINKS[id]}" target="_blank" rel="noopener">${L.view}<span class="ar-flip" aria-hidden="true">&nbsp;↗</span></a>`;
 return `<button class="btn view" type="button" data-view="${id}">${L.view}</button>`;
}
function card(id,L){
 const p=P[id],it=L.items[id];
 const ico=p.img?`<img src="${p.img}" alt="">`:ICONS[p.k];
 const cls=p.img?'ico':'ico pad';
 const st=p.status;
 return `<article class="card"><div class="top"><div class="${cls}">${ico}</div><div><h3>${it[0]}</h3></div></div>
 <span class="badge ${st}">${L.lbl[st]}</span><p>${it[1]}</p><ul class="chips">${p.tech.map(t=>`<li>${t}</li>`).join('')}</ul>${viewBtn(id,L)}</article>`;
}
function render(lang){
 const L=T[lang];
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.title=lang==='ar'?'كريم عبدالله | مطوّر أندرويد':'Karim Abdallah | Android developer';
 document.querySelectorAll('[data-t]').forEach(e=>{const v=L[e.dataset.t];if(v!==undefined)e.innerHTML=v});
 const f=L.featured;
 document.getElementById('featured-list').innerHTML=`<article class="feature"><div><span class="badge wip">${L.lbl.wip}</span><h3>${f.name}</h3><p>${f.desc}</p><ul class="points">${f.points.map(x=>`<li>${x}</li>`).join('')}</ul><ul class="chips">${P.warzone.tech.map(t=>`<li>${t}</li>`).join('')}</ul>${viewBtn('warzone',L)}</div><div class="art" aria-hidden="true">${ICONS.warzone.replace(/stroke-width="2.6"/,'stroke-width="1.6"')}</div></article>`;
 document.getElementById('apps-grid').innerHTML=L.order_apps.map(i=>card(i,L)).join('');
 document.getElementById('more-grid').innerHTML=L.order_more.map(i=>card(i,L)).join('');
 document.getElementById('stack').innerHTML=L.stack.map(s=>`<li>${s}</li>`).join('');
 document.getElementById('n-projects').textContent=1+L.order_apps.length+L.order_more.length;
 document.getElementById('lang').textContent=lang==='ar'?'English':'العربية';
 try{localStorage.setItem('lang',lang)}catch(e){}
}
function itemOf(id,L){return id==='warzone'?[L.featured.name,L.featured.desc]:L.items[id]}
function openView(id){
 const L=T[cur],p=P[id],it=itemOf(id,L);
 const d=document.getElementById('dlg');
 const ico=p.img?`<img src="${p.img}" alt="">`:ICONS[p.k];
 const pts=id==='warzone'?`<ul class="points">${L.featured.points.map(x=>`<li>${x}</li>`).join('')}</ul>`:'';
 d.innerHTML=`<div class="dlg-in"><button class="x" type="button" aria-label="${L.close}" data-close>×</button>
 <div class="top"><div class="${p.img?'ico':'ico pad'}">${ico}</div><h3>${it[0]}</h3></div>
 <p class="dstat"><b>${L.d_status}:</b> <span class="badge ${p.status}">${L.lbl[p.status]}</span></p>
 <p>${it[1]}</p>${pts}<p class="dstat"><b>${L.d_tech}:</b></p><ul class="chips">${p.tech.map(t=>`<li>${t}</li>`).join('')}</ul>
 <p class="note">${L.d_note}</p><button class="btn primary" type="button" data-close>${L.close}</button></div>`;
 d.dataset.id=id;
 if(d.showModal)d.showModal();else d.setAttribute('open','');
}
document.addEventListener('click',e=>{
 const v=e.target.closest('[data-view]');if(v){openView(v.dataset.view);return}
 const d=document.getElementById('dlg');
 if(e.target.closest('[data-close]')||e.target===d){d.close?d.close():d.removeAttribute('open')}
});
const q=new URLSearchParams(location.search).get('lang');
let saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
let cur=q||saved||((navigator.language||'').startsWith('ar')?'ar':'en');
render(cur);
document.getElementById('lang').addEventListener('click',()=>{cur=cur==='ar'?'en':'ar';render(cur);const d=document.getElementById('dlg');if(d.open)openView(d.dataset.id)});
})();
