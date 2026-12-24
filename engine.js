(function (root) {
  'use strict';
  const stages = [
    {name:'出身',question:'你将降生于何处？',desc:'出身决定故事的起点，却不决定终点。',items:[
      {name:'圣魂村',weight:24,detail:'村口的老树下，藏着最朴素的梦想。',wealth:12,luck:4},
      {name:'诺丁城',weight:20,detail:'学院的钟声，伴你度过童年。',wealth:22,luck:3},
      {name:'天斗城',weight:15,detail:'繁华帝都，让你早早见到世界的辽阔。',wealth:45,luck:2},
      {name:'星罗皇城',weight:12,detail:'尚武之风，锤炼出坚韧的性格。',wealth:35,luck:2},
      {name:'七宝琉璃宗',weight:10,detail:'宗门的庇护，是你最初的底气。',wealth:65,luck:3},
      {name:'星斗森林',weight:8,detail:'在森林边缘长大，与万物共享呼吸。',wealth:8,luck:8},
      {name:'昊天宗',weight:6,detail:'隐世山门之中，承载着家族的期望。',wealth:30,luck:6},
      {name:'武魂城',weight:5,detail:'殿堂的光芒，照亮你的觉醒仪式。',wealth:40,luck:7}
    ]},
    {name:'武魂',question:'沉睡的力量，即将觉醒。',desc:'把手放在觉醒石上，聆听灵魂的回响。',items:[
      {name:'蓝银草',weight:26,detail:'柔韧而生生不息，平凡之中也有无限可能。',power:1},
      {name:'柔骨兔',weight:18,detail:'灵动与柔韧，蕴藏着出其不意的力量。',power:1.12},
      {name:'邪眸白虎',weight:15,detail:'王者之威，为强攻之路打开大门。',power:1.25},
      {name:'幽冥灵猫',weight:14,detail:'如影随形，是黑夜里的敏捷猎手。',power:1.2},
      {name:'七宝琉璃塔',weight:11,detail:'以辅助之力，点亮伙伴的征程。',power:1.22},
      {name:'蓝电霸王龙',weight:8,detail:'雷霆之中，觉醒强悍的龙族之力。',power:1.35},
      {name:'昊天锤',weight:5,detail:'锤锋落下，群山也将为之震颤。',power:1.45},
      {name:'六翼天使',weight:3,detail:'光明之翼舒展，传说在此刻苏醒。',power:1.55}
    ]},
    {name:'魂力',question:'你的先天魂力是多少？',desc:'天赋是赠礼，勤勉是你自己的答案。',items:[
      {name:'一级魂力',weight:18,value:1,detail:'微弱的星火，也值得悉心守护。'},
      {name:'二级魂力',weight:20,value:2,detail:'漫长的修行，始于脚下的第一步。'},
      {name:'三级魂力',weight:18,value:3,detail:'稳扎稳打，你会找到属于自己的节奏。'},
      {name:'四级魂力',weight:15,value:4,detail:'觉醒石亮起，你看见了更多可能。'},
      {name:'五级魂力',weight:12,value:5,detail:'不错的天赋，正等待被认真打磨。'},
      {name:'六级魂力',weight:9,value:6,detail:'觉醒师赞许地点头，前路值得期待。'},
      {name:'八级魂力',weight:5,value:8,detail:'耀眼的光芒，令在场的人屏住呼吸。'},
      {name:'先天满魂力',weight:3,value:10,detail:'十级！觉醒石绽放出前所未有的光彩。'}
    ]},
    {name:'天赋',question:'哪一种天赋与你同行？',desc:'命运最后的赠礼，将成为旅途中的微光。',items:[
      {name:'勤能补拙',weight:24,detail:'每一滴汗水，都会成为向上的阶梯。',growth:1.1,luck:0},
      {name:'坚韧不拔',weight:20,detail:'风雨之后，你总能重新站起。',growth:1,health:20,luck:0},
      {name:'心思通透',weight:17,detail:'一念通达，胜过千次盲目的尝试。',growth:1.14,luck:1},
      {name:'良师益友',weight:13,detail:'同行之人，会为你点亮前路。',growth:1.15,luck:3},
      {name:'天生神力',weight:10,detail:'强健的体魄，让你走得更远。',growth:1.13,health:10,luck:1},
      {name:'机缘眷顾',weight:8,detail:'偶然之间，总有意想不到的收获。',growth:1.05,luck:12},
      {name:'武魂共鸣',weight:5,detail:'你与武魂之间，有着更深的联系。',growth:1.27,luck:3},
      {name:'天命之子',weight:3,detail:'星辰闪烁，但传奇仍要由你亲手完成。',growth:1.38,health:10,luck:8}
    ]}
  ];
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  function weighted(items,rng=Math.random){let n=rng()*items.reduce((s,i)=>s+i.weight,0);for(let i=0;i<items.length;i++){n-=items[i].weight;if(n<0)return i;}return items.length-1;}
  function fresh(name='无名旅人'){return {version:1,name,picks:[],phase:'awakening',age:6,level:0,health:100,wealth:0,luck:0,path:'steady',rings:[],logs:[],pending:null,choiceYears:[],ended:null};}
  function log(s,text,special=false){s.logs.push({age:s.age,text,special});}
  function draw(s,rng=Math.random){if(s.phase!=='awakening'||s.picks.length>=4)throw new Error('觉醒已完成');const stage=stages[s.picks.length];const index=weighted(stage.items,rng);s.picks.push(index);return {index,item:stage.items[index]};}
  function start(s){if(s.picks.length!==4||s.phase!=='awakening')return false;const [origin,spirit,innate,talent]=s.picks.map((v,i)=>stages[i].items[v]);s.level=innate.value;s.health=100+(talent.health||0);s.wealth=origin.wealth;s.luck=origin.luck+(talent.luck||0);s.phase='life';log(s,`你在${origin.name}完成了觉醒，武魂为${spirit.name}，先天魂力${innate.value}级。天赋「${talent.name}」将与你同行。`,true);return true;}
  const choices={
    12:{title:'第一封入学邀请',text:'两条道路同时出现在你面前，你决定……',options:[{label:'进入学院 · 魂币 −8，体魄 +8',effect:{wealth:-8,health:8},text:'你进入魂师学院。课堂与伙伴，让你学会了合作。'},{label:'随师游历 · 魂力 +2，机缘 +3',effect:{level:2,luck:3},text:'你跟随一位游历魂师，在山川之间体悟武魂。'}]},
    18:{title:'森林中的相遇',text:'一位迷路的魂师向你求助。远处，魂兽的吼声渐近。',options:[{label:'结伴同行 · 体魄 −5，机缘 +6',effect:{health:-5,luck:6},text:'你护送对方离开森林，收获了一段值得珍惜的友谊。'},{label:'寻找安全路线 · 体魄 +8，魂币 +10',effect:{health:8,wealth:10},text:'你记下安全路线，换取补给，也带回了重要的情报。'}]},
    30:{title:'宗门的邀约',text:'修行多年，你的名声渐起。宗门与远方，你会如何选择？',options:[{label:'加入宗门 · 魂力 +3，魂币 +20',effect:{level:3,wealth:20},text:'你接受邀约，在宗门中潜心修炼，也开始教导年轻弟子。'},{label:'继续远行 · 魂力 +2，机缘 +8',effect:{level:2,luck:8},text:'你告别熟悉的城池，向尚未抵达的大陆深处走去。'}]},
    50:{title:'传承与突破',text:'半生阅历沉淀为智慧，新的选择来到眼前。',options:[{label:'开坛授业 · 体魄 +15，魂币 +30',effect:{health:15,wealth:30},text:'你将心得写成笔记。后来者的每一次进步，都是传承的回响。'},{label:'闭关求索 · 魂力 +5，体魄 −10',effect:{level:5,health:-10},text:'你决定再向前一步。漫长闭关之后，武魂的边界再次被拓宽。'}]}
  };
  function checkEnd(s){if(s.level>=99){s.level=99;s.ended={title:'巅峰斗罗',text:'九道魂环交相辉映，你终于站在魂师之巅。回望来路，真正成就你的，是每一次没有放弃的选择。'};}else if(s.health<=0){s.health=0;s.ended={title:'星火长明',text:'你的旅途在此落幕。那些并肩而行的人，将记得你的名字，也将带着你的故事走向远方。'};}else if(s.age>=80){s.ended=s.level>=90?{title:'一代封号',text:'封号之名响彻大陆，你将一生所学留给后来者。传奇并非终点，而是新的故事开始的地方。'}:s.level>=60?{title:'桃李满洲',text:'你在大陆上留下了自己的足迹。晚年传道授业，看年轻的魂师奔赴远方，也看见当年的自己。'}:s.wealth>=120?{title:'盛世闲人',text:'修行之外，你同样经营出丰盛的人生。故友常来，灯火可亲，你在烟火气中找到了自己的圆满。'}:{title:'人间有归处',text:'你见过山川湖海，也经历过成长与告别。余生落脚在熟悉的小城，平凡而热烈地，活过了属于你的一生。'};}if(s.ended){s.phase='ended';s.pending=null;log(s,`人生结局 · ${s.ended.title}`,true);}return !!s.ended;}
  function advance(s,rng=Math.random){if(s.phase!=='life'||s.pending)return false;s.age++;
    const innate=stages[2].items[s.picks[2]],spirit=stages[1].items[s.picks[1]],talent=stages[3].items[s.picks[3]];
    const path=s.path;const growth=(.42+innate.value*.105)*spirit.power*talent.growth*(.7+rng()*.6)*(path==='battle'?1.25:path==='explore'?.95:1.05);
    const cap=Math.min(99,(s.rings.length+1)*10);s.level=Math.min(cap,s.level+growth);
    let story='';
    if(path==='steady'){s.health+=rng()<.35?2:0;s.wealth+=2;story=['你循着日出开始冥想，在反复修炼中感受武魂的变化。','学院的日子安静而充实，一次切磋让你理解了新的发力方式。','你整理前人的修行笔记，将疑惑一点点化为清晰的答案。','你与同伴练习配合。默契在无声中生长，魂力也愈发凝练。'][Math.floor(rng()*4)];}
    else if(path==='explore'){s.wealth+=Math.floor(rng()*9)-2;s.health-=rng()<.28?5:1;story=['你沿着商路穿越陌生城镇，换来了宝贵的见闻。','星斗森林的边缘，你学会分辨魂兽留下的足迹。','你在旅途中结识新的伙伴，篝火旁交换着各自的故事。','一座旧遗迹让你驻足许久，残存的气息引发了武魂的共鸣。'][Math.floor(rng()*4)];}
    else{s.wealth+=Math.floor(rng()*8)+2;s.health-=Math.floor(rng()*5)+1;story=['斗魂场上，你与旗鼓相当的对手鏖战，终于找到了自己的破绽。','连续的实战磨去了犹疑。你学会在压力中保持冷静。','你完成一次艰难的对抗，胜负之外，收获了更坚实的信念。','观众席的欢呼渐远，你回到训练场，重新琢磨刚才的每个细节。'][Math.floor(rng()*4)];}
    let special=false;
    if(rng()<.1+s.luck*.002+(path==='explore'?.08:0)){const extra=Math.floor(rng()*4);special=true;if(extra===0){s.level=Math.min(cap,s.level+1.5);story+=' 偶遇良师指点，魂力额外提升。';}else if(extra===1){s.health+=9;story+=' 你寻得一株养元草，体魄得到恢复。';}else if(extra===2){s.wealth+=15;story+=' 受托完成护送，获得十五枚魂币酬谢。';}else{s.luck+=2;story+=' 你结下新的善缘，未来或有回响。';}}
    s.health-=s.age>60?3:s.age>40?1:0;s.health=clamp(s.health,0,120);s.wealth=Math.max(0,s.wealth);log(s,story,special);
    if(s.level>=cap&&s.rings.length<9&&s.health>0){const n=s.rings.length;const years=[380,760,1800,4200,12000,26000,48000,76000,100000][n];s.rings.push(years);log(s,`在经验丰富的同伴协助下，你吸收了${years.toLocaleString()}年魂环，突破${cap}级关口，成为${rank(s)}。`,true);}
    if(checkEnd(s))return true;
    if(choices[s.age]&&!s.choiceYears.includes(s.age)){s.pending=s.age;log(s,`命运抉择 · ${choices[s.age].title}`,true);}return true;
  }
  function choose(s,index){const choice=choices[s.pending];if(s.phase!=='life'||!choice||!choice.options[index])return false;const o=choice.options[index];for(const [k,v]of Object.entries(o.effect)){if(k==='level')s.level=Math.min(99,(s.rings.length+1)*10-.01,s.level+v);else s[k]+=v;}s.health=clamp(s.health,0,120);s.wealth=Math.max(0,s.wealth);log(s,o.text,true);s.choiceYears.push(s.pending);s.pending=null;checkEnd(s);return true;}
  function rank(s){return ['魂士','魂师','大魂师','魂尊','魂宗','魂王','魂帝','魂圣','魂斗罗','封号斗罗'][Math.min(9,s.rings.length)];}
  function valid(s){return !!(s&&s.version===1&&typeof s.name==='string'&&s.name.length<=12&&Array.isArray(s.picks)&&s.picks.length<=4&&s.picks.every((v,i)=>Number.isInteger(v)&&v>=0&&v<stages[i].items.length)&&['awakening','life','ended'].includes(s.phase)&&Number.isFinite(s.age)&&s.age>=6&&s.age<=80&&Number.isFinite(s.level)&&s.level>=0&&s.level<=99&&Number.isFinite(s.health)&&s.health>=0&&s.health<=120&&Number.isFinite(s.wealth)&&s.wealth>=0&&Number.isFinite(s.luck)&&s.luck>=0&&['steady','explore','battle'].includes(s.path)&&Array.isArray(s.rings)&&s.rings.length<=9&&s.rings.every(Number.isFinite)&&Array.isArray(s.logs)&&s.logs.length<500&&s.logs.every(l=>l&&Number.isFinite(l.age)&&typeof l.text==='string')&&Array.isArray(s.choiceYears)&&(s.pending===null||!!choices[s.pending])&&(s.phase==='awakening'||s.picks.length===4)&&(s.phase!=='ended'||(s.ended&&typeof s.ended.title==='string'&&typeof s.ended.text==='string')));}
  const api={stages,choices,fresh,weighted,draw,start,advance,choose,rank,valid};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SoulEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this);
