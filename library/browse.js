// 书目指向具体的作品或注本。仅用显式 bookId 关联本站正文。
const referenceCategories = {
  "经": [
    "书类",
    "四书类",
    "孝经类",
    "小学类",
    "易类",
    "春秋类",
    "礼类",
    "群经总义类",
    "诗类"
  ],
  "史": [
    "传记类",
    "政书类",
    "杂史类",
    "正史类",
    "目录类",
    "编年类"
  ],
  "子": [
    "儒家类",
    "兵家类",
    "医家类",
    "小说类",
    "杂家类",
    "法家类",
    "谱录类",
    "道家类"
  ],
  "集": [
    "别集类",
    "总集类",
    "楚辞类",
    "词曲类",
    "诗文评类"
  ],
  "佛": [
    "中观部",
    "大集部",
    "宝积部",
    "密教部",
    "法华部",
    "瑜伽部",
    "经集部",
    "般若部",
    "论集部",
    "诸宗部",
    "阿含部"
  ],
  "道": [
    "太清部",
    "太玄部",
    "洞玄部",
    "洞神部"
  ]
};
const referenceLists = [
  {
    "id": "twenty-four-histories",
    "name": "二十四史",
    "ids": [
      "chenshu"
    ]
  },
  {
    "id": "thirteen-classics",
    "name": "十三经",
    "workIds": [
      "work-zhouyi",
      "work-shijing",
      "work-lunyu",
      "work-mengzi",
      "work-xiaojing",
      "work-erya"
    ],
    "ids": [
      "zhouyi-jing",
      "shijing",
      "lunyu",
      "mengzi",
      "xiaojing-jing",
      "erya-jing"
    ]
  },
  {
    "id": "tang-song-authors",
    "name": "唐宋八大家",
    "authors": [
      "韓愈",
      "柳宗元",
      "歐陽修",
      "蘇洵",
      "蘇軾",
      "蘇轍",
      "曾鞏",
      "王安石"
    ],
    "ids": []
  },
  {
    "id": "four-novels",
    "name": "四大名著",
    "ids": [
      "xiyou-ji",
      "sanguo-yanyi",
      "shuihu-zhuan"
    ]
  },
  {
    "id": "laozi-editions",
    "name": "道德经",
    "workIds": [
      "work-laozi"
    ],
    "ids": [
      "laozi-heshanggong",
      "kr-kr5g0064"
    ]
  }
];
const localLists = [
  {
    "id": "four-books",
    "name": "四书",
    "section": "经",
    "categories": [
      "四书类"
    ]
  },
  {
    "id": "classical-medicine",
    "name": "医家典籍",
    "section": "子",
    "categories": [
      "医家类"
    ]
  },
  {
    "id": "shanghan",
    "name": "伤寒与金匮",
    "ids": [
      "shanghan-lun",
      "jinkui-yaolue",
      "shanghan-mingli-lun",
      "kr-kr3e0099"
    ]
  },
  {
    "id": "materia-medica",
    "name": "本草与方书",
    "ids": [
      "shennong-bencao-jing",
      "kr-kr3e0098",
      "beiji-qianjin-yaofang",
      "kr-kr3e0023",
      "kr-kr3e0061"
    ]
  },
  {
    "id": "warm-diseases",
    "name": "温病典籍",
    "ids": [
      "wenbing-tiaobian",
      "wenre-lun"
    ]
  },
  {
    "id": "diagnosis",
    "name": "医经与脉学",
    "ids": [
      "huangdi-neijing",
      "nanjing-xu",
      "binhu-maixue"
    ]
  },
  {
    "id": "daoist-classics",
    "name": "道家与道教典籍",
    "section": "道",
    "ids": [
      "zhuangzi"
    ]
  },
  {
    "id": "yellow-court",
    "name": "黄庭经及注解",
    "ids": [
      "kr-kr5b0015",
      "kr-kr5b0016",
      "kr-kr5b0087"
    ]
  },
  {
    "id": "confucian",
    "name": "儒学与修身",
    "section": "子",
    "categories": [
      "儒家类"
    ]
  },
  {
    "id": "primer",
    "name": "蒙学与训诂",
    "section": "经",
    "categories": [
      "小学类"
    ],
    "ids": [
      "xiaojing-jing"
    ]
  },
  {
    "id": "classical-studies",
    "name": "经义与传注",
    "section": "经",
    "categories": [
      "易类",
      "群经总义类",
      "诗类",
      "孝经类",
      "书类",
      "春秋类",
      "礼类"
    ]
  },
  {
    "id": "masters",
    "name": "诸子与杂家",
    "section": "子",
    "categories": [
      "杂家类",
      "法家类",
      "兵家类",
      "道家类"
    ]
  },
  {
    "id": "history",
    "name": "史传与杂史",
    "section": "史",
    "categories": [
      "正史类",
      "传记类",
      "杂史类",
      "编年类"
    ]
  },
  {
    "id": "places",
    "name": "风土与岁时",
    "section": "史",
    "categories": [
      "地理类"
    ]
  },
  {
    "id": "inscriptions",
    "name": "碑帖与金石",
    "ids": [
      "kr-kr2n0014",
      "kr-kr2n0020",
      "kr-kr3h0084"
    ]
  },
  {
    "id": "arts",
    "name": "书画与器艺",
    "section": "子",
    "categories": [
      "艺术类"
    ]
  },
  {
    "id": "mathematics",
    "name": "天文与算学",
    "section": "子",
    "categories": [
      "天文算法类"
    ]
  },
  {
    "id": "objects",
    "name": "器物与物产谱录",
    "section": "子",
    "categories": [
      "谱录类"
    ]
  },
  {
    "id": "tea",
    "name": "茶与泉水",
    "ids": [
      "chajing",
      "kr-kr3i0020",
      "kr-kr3i0021",
      "kr-kr3i0025"
    ]
  },
  {
    "id": "narratives",
    "name": "小说与杂记",
    "section": "子",
    "categories": [
      "小说类"
    ]
  },
  {
    "id": "chapter-novels",
    "name": "章回小说",
    "ids": [
      "shuihu-zhuan",
      "sanguo-yanyi",
      "xiyou-ji"
    ]
  },
  {
    "id": "everyday",
    "name": "修身与日用",
    "ids": [
      "liaofan-sixun",
      "caigentan",
      "chajing"
    ]
  },
  {
    "id": "prose",
    "name": "诗文与选本",
    "section": "集",
    "categories": [
      "别集类",
      "总集类",
      "楚辞类"
    ]
  },
  {
    "id": "criticism",
    "name": "诗话与文论",
    "section": "集",
    "categories": [
      "诗文评类"
    ]
  },
  {
    "id": "lyrics",
    "name": "词曲与词话",
    "section": "集",
    "categories": [
      "词曲类"
    ]
  },
  {
    "id": "poetry-notes",
    "name": "诗文与笔记",
    "ids": [
      "shipin",
      "fusheng-liuji",
      "mengxi-bitan"
    ]
  },
  {
    "id": "buddhist-texts",
    "name": "佛典选读",
    "section": "佛"
  },
  {
    "id": "chan",
    "name": "禅宗典籍",
    "ids": [
      "cbeta-t48n2012a",
      "cbeta-t48n2008",
      "cbeta-t48n2005",
      "cbeta-t48n2010",
      "cbeta-t48n2014",
      "cbeta-t48n2003",
      "cbeta-t48n2004",
      "cbeta-t48n2011",
      "cbeta-t48n2013",
      "cbeta-t51n2076"
    ]
  }
];
const requestedReadings = [
  [
    "逍遥游",
    "zhuangzi",
    "pian-01"
  ],
  [
    "了凡四训",
    "liaofan-sixun"
  ],
  [
    "心经",
    "cbeta-t08n0251"
  ],
  [
    "礼论",
    "xunzi",
    "pian-19"
  ],
  [
    "太上感应篇",
    "taishang-ganying-pian"
  ],
  [
    "太上老君说常清静经",
    "qingjing-jing"
  ],
  [
    "黄帝阴符经",
    "huangdi-yinfu-jing"
  ],
  [
    "大医精诚",
    "beiji-qianjin-yaofang",
    "vol-01-section-002"
  ],
  [
    "寒窑赋",
    "hanyao-fu"
  ],
  [
    "诫子书",
    "jiezi-shu"
  ],
  [
    "教条示龙场诸生",
    "jiaotiao-longchang"
  ],
  [
    "神灭论",
    "shenmie-lun"
  ]
];

function displayCategory(book) {
  // 原台账中的「曲类」是「词曲类」的子集，展示合并，底本元数据不改。
  return book.section==='集' && book.category==='曲类' ? '词曲类' : book.category;
}
function categoryIndex(catalog) {
  const groups = new Map(Object.entries(referenceCategories).map(([name,categories])=>[
    name,new Map(categories.map(category=>[category,[]]))
  ]));
  for (const book of catalog) {
    if (!groups.has(book.section)) groups.set(book.section,new Map());
    const group = groups.get(book.section);
    const category = displayCategory(book);
    if (!group.has(category)) group.set(category,[]);
    group.get(category).push(book);
  }
  return groups;
}
function collectionIndex(catalog) {
  const byId=new Map(catalog.map(b=>[b.id,b]));
  const lists=[];
  for(const rule of [...referenceLists,...localLists]){
    const ids=new Set([...(rule.members||[]).map(member=>member[2]),...(rule.ids||[])]);
    for(const book of catalog){
      if((rule.section===book.section && (!rule.categories || rule.categories.includes(displayCategory(book)))) ||
         rule.workIds?.includes(book.workId) || rule.authors?.includes(book.author))ids.add(book.id);
    }
    const entries=[...ids].filter(id=>byId.has(id)).map(id=>({book:byId.get(id)}));
    if(entries.length)lists.push({id:rule.id,name:rule.name,entries});
  }
  const requested=requestedReadings.filter(([,id])=>byId.has(id)).map(([title,id,chapterId])=>({
    title,book:byId.get(id),reading:'#read/'+id+(chapterId?'/'+chapterId:'')
  }));
  if(requested.length)lists.push({id:'reader-requests',name:'群友点读',entries:requested});
  return lists;
}

function collectionCoverage(lists){
  const books=new Set();
  for(const list of lists)for(const entry of list.entries)books.add(entry.book.id);
  return books;
}


let browseScreen='',browsePendingReturn=null;
const makeBrowseEl=(tag,className,text)=>{
  const el=document.createElement(tag);
  if(className) el.className=className;
  if(text!==undefined) el.textContent=text;
  return el;
};
function browseButton(className,label,run){
  const button=makeBrowseEl('button',className,label);
  button.type='button';button.addEventListener('click',run);return button;
}
function captureBrowsePosition(){
  const rails=Array.from(document.querySelectorAll('[data-browse-rail]')).map(rail=>[rail.dataset.browseRail,rail.scrollLeft,rail.childElementCount]);
  return {screen:browseScreen,y:window.scrollY,rails};
}
function restoreBrowsePosition(screen){
  browseScreen=screen;
  const saved=browsePendingReturn;
  browsePendingReturn=null;
  if(!saved||saved.screen!==screen)return;
  const scrollByRail=new Map(saved.rails);
  for(const rail of document.querySelectorAll('[data-browse-rail]'))rail.scrollLeft=scrollByRail.get(rail.dataset.browseRail)||0;
  window.scrollTo(0,saved.y);
}
function showBrowseBook(book){
  const index=bookIndex(book.id);
  if(!Number.isInteger(index)||index<0)return;
  browsePendingReturn=captureBrowsePosition();
  showBookDetail(index);
}
function openRequestedReading(hash){
  if(location.hash===hash)start();else location.hash=hash;
}
function browseCover(entry){
  const readable=Boolean(entry.book);
  const el=readable ? browseButton('browse-cover',undefined,()=>entry.reading?openRequestedReading(entry.reading):showBrowseBook(entry.book)) : makeBrowseEl('div','browse-cover unavailable');
  const title=entry.reading?entry.title:readable?convertScript(entry.book.title,'simplified'):entry.title;
  const byline=readable?coverByline(entry.book):entry.byline;
  el.append(makeBrowseEl('strong','',title),makeBrowseEl('small','',byline));
  if(!readable)el.append(makeBrowseEl('span','entry-state','未入库'));
  if(readable)el.setAttribute('aria-label','查看《'+title+'》 '+byline);
  return el;
}
function browseCategories(){
  const result=document.getElementById('catalogueResults');
  result.replaceChildren();
  for(const [section,categories] of categoryIndex(GujiCatalog.books)){
    const group=makeBrowseEl('section','catalogue-group browse-categories');
    group.append(makeBrowseEl('h2','',section));
    const grid=makeBrowseEl('div','category-grid');
    for(const [category,members] of categories){
      const choice=browseButton('',category,()=>browseCategory(section,category));
      choice.setAttribute('aria-label',section+' · '+category+'，已收录 '+members.length+' 部');
      grid.append(choice);
    }
    group.append(grid);result.append(group);
  }
  restoreBrowsePosition('categories');
}
function browseLists(){
  const result=document.getElementById('catalogueResults');
  result.replaceChildren();
  const lists=collectionIndex(GujiCatalog.books);
  if(lists.length)result.append(makeBrowseEl('p','catalogue-count',lists.length+' 个专题 · 涵盖 '+collectionCoverage(lists).size+' 部馆藏。同一部书可见于多个专题。'));
  if(!lists.length)result.append(makeBrowseEl('p','shell-empty','暂无书单'));
  for(const list of lists){
    const group=makeBrowseEl('section','catalogue-group browse-list');
    group.append(makeBrowseEl('h2','',list.name));
    const rail=makeBrowseEl('div','browse-rail');rail.dataset.browseRail=list.id;
    rail.tabIndex=0;rail.setAttribute('aria-label',list.name+'书目，可横向浏览');
    const appendTo=count=>{
      rail.append(...list.entries.slice(rail.childElementCount,count).map(browseCover));
    };
    const saved=browsePendingReturn?.screen==='lists' && browsePendingReturn.rails.find(row=>row[0]===list.id);
    appendTo(saved?.[2] || 10);
    rail.addEventListener('scroll',()=>{
      if(rail.childElementCount<list.entries.length && rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-180)appendTo(rail.childElementCount+6);
    },{passive:true});
    const label=list.id==='reader-requests'?'查看点读 · '+list.entries.length+' 个入口':'查看书单 · 已收 '+list.entries.length+' 部';
    group.append(rail,browseButton('browse-all',label,()=>browseCollection(list.id)));
    result.append(group);
  }
  restoreBrowsePosition('lists');
}
function browseDetail(subset,entries){
  const screen=JSON.stringify([subset.browseKind,subset.section,subset.category,subset.id]);
  const parent=libraryView.subset;
  // 分类/书单 → 书目 → 详情 → 原书目；保留上一级纵向与书封横向位置。
  if(!parent)subset.parentPosition=captureBrowsePosition();
  else subset.parentPosition=parent.parentPosition;
  libraryView.subset=subset;
  const app=document.getElementById('app');
  const header=makeBrowseEl('header','browse-header');
  const back=browseButton('shell-icon','‹',()=>{
    browsePendingReturn=subset.parentPosition;
    libraryView.subset=null;renderLibrary();
  });
  back.setAttribute('aria-label','返回'+libraryView.section);
  header.append(back,makeBrowseEl('h1','',subset.name));
  app.replaceChildren(header);
  const grid=makeBrowseEl('div','browse-detail-grid');grid.append(...entries.map(browseCover));
  if(entries.length)app.append(grid);
  else app.append(makeBrowseEl('p','shell-empty','本类尚未收录古籍'));
  if(!browsePendingReturn)window.scrollTo(0,0);
  restoreBrowsePosition(screen);
}
function browseCollection(id){
  const list=collectionIndex(GujiCatalog.books).find(list=>list.id===id);
  if(list)browseDetail({browseKind:'collection',id,name:list.name},list.entries);
}
function browseCategory(section,category){
  const books=categoryIndex(GujiCatalog.books).get(section)?.get(category);
  if(books)browseDetail({browseKind:'category',section,category,name:section+' · '+category},books.map(book=>({book})));
}
