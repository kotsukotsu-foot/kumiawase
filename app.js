var SAMPLE={"v":1,"rev":0,"seq":14,"name":"練習会","sample":true,"cur":0,"updated":0,"settings":{"courts":3,"points":15,"games":3,"avoidTeam":true,"avoidPair":true,"useLevel":true,"useGender":false,"eAs":"A","pairTeam":"any","useRef":true,"lines":1,"sCourts":1},"players":[{"id":"p1","name":"青木 蓮","team":"東クラブ","level":"A","gender":"M","ref":"U","ev":"any","active":true,"partner":"","base":0},{"id":"p2","name":"石井 結衣","team":"東クラブ","level":"B","gender":"F","ref":"U","ev":"any","active":true,"partner":"","base":0},{"id":"p3","name":"上田 陽向","team":"東クラブ","level":"C","gender":"M","ref":"L","ev":"any","active":true,"partner":"","base":0},{"id":"p4","name":"遠藤 さくら","team":"東クラブ","level":"D","gender":"F","ref":"N","ev":"D","active":true,"partner":"","base":0},{"id":"p5","name":"岡本 大和","team":"西ジュニア","level":"A","gender":"M","ref":"U","ev":"any","active":true,"partner":"","base":0},{"id":"p6","name":"加藤 美月","team":"西ジュニア","level":"B","gender":"F","ref":"U","ev":"any","active":true,"partner":"","base":0},{"id":"p7","name":"木村 颯","team":"西ジュニア","level":"C","gender":"M","ref":"L","ev":"any","active":true,"partner":"","base":0},{"id":"p8","name":"工藤 ひなた","team":"西ジュニア","level":"C","gender":"F","ref":"L","ev":"any","active":true,"partner":"","base":0},{"id":"p9","name":"小林 樹","team":"南BC","level":"B","gender":"M","ref":"U","ev":"any","active":true,"partner":"","base":0},{"id":"p10","name":"斎藤 葵","team":"南BC","level":"C","gender":"F","ref":"L","ev":"any","active":true,"partner":"","base":0},{"id":"p11","name":"清水 悠真","team":"南BC","level":"D","gender":"M","ref":"N","ev":"any","active":true,"partner":"","base":0},{"id":"p12","name":"鈴木 凛","team":"北スポ少","level":"B","gender":"F","ref":"U","ev":"any","active":true,"partner":"","base":0},{"id":"p13","name":"高橋 湊","team":"北スポ少","level":"C","gender":"M","ref":"L","ev":"any","active":true,"partner":"","base":0},{"id":"p14","name":"田中コーチ","team":"北スポ少","level":"E","gender":"M","ref":"U","ev":"any","active":true,"partner":"","base":0}],"rounds":[{"mode":"D","matches":[{"a":["p1","p2"],"b":["p5","p14"],"scores":[[15,11],[12,15],[15,13]],"ump":"p9","lines":[]},{"a":["p12","p7"],"b":["p3","p10"],"scores":[],"ump":"p6","lines":[]},{"a":["p8","p4"],"b":["p11","p13"],"scores":[],"ump":"","lines":[]}],"rest":["p6","p9"]}]};
/*PURE-START*/
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
var PAGE_TITLE='バドミントン練習会 組み合わせ表';
var SHARE_URL=(typeof location!=='undefined'?location.origin+location.pathname.replace(/index\.html$/,''):'');
var VIEW_URL=SHARE_URL+'view.html',REF_URL=SHARE_URL+'ref.html';
var DEF_PUB_URL='https://script.google.com/macros/s/AKfycbw_8vV4imUoW3ExRPHGYqoH66Qkq5PsGNgG5Ko_gA2Fg0kv0jW9MeF9E2uC1O2Kbra9/exec';
function surOf(n){return String(n||'').trim().split(/[\s\u3000]+/)[0]||'';}
function givenOf(n){var a=String(n||'').trim().split(/[\s\u3000]+/);return a.length>1?a[1]:'';}
var MODE_NOTE={D:'ダブルス',S:'シングルス',X:'ダブルス＋シングルス'};
function buildDoc(state,css,app){
  var json=JSON.stringify(state).replace(/</g,'\\u003c');
  var S='<'+'script',E='<'+'/script>';
  return '<!DOCTYPE html>\n<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+PAGE_TITLE+'</title><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&amp;display=swap" rel="stylesheet"><script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></'+'script><style id="css">'+css+'</style></head><body><div id="root"></div>'+S+' id="state" type="application/json">'+json+E+S+' id="app">'+app+E+'</body></html>';
}
var LEVELS=['A','B','C','D','F','E'],LV4=['A','B','C','D','F'];
var LEVEL_NOTE={A:'県上位',B:'県ベスト8相当',C:'県2・3回戦相当',D:'県1回戦相当',F:'初心者（競技歴1年未満）',E:'コーチ・社会人'};
var MAX_PLAYERS=120;
var CAT_NOTE={E1:'小1-2',E2:'小3-4',E3:'小5-6',J:'中学生',G:'一般'},CATS=['E1','E2','E3','J','G'];
var LV_DEF={E1:{A:4,B:3,C:2,D:1,F:1},E2:{A:6,B:5,C:3,D:2,F:1},E3:{A:7,B:6,C:4,D:2,F:1},J:{A:8,B:7,C:6,D:4,F:3},G:{A:9,B:8,C:7,D:5,F:4}};
function lvLab(l){return l==='F'?'初':l;}
function normCat(c){return CAT_NOTE[c]?c:c==='E'?'E3':'J';}
function catFromText(t){t=String(t||'').replace(/[０-９]/g,function(ch){return String.fromCharCode(ch.charCodeAt(0)-0xFEE0);});if(/低学年/.test(t))return 'E1';if(/中学年/.test(t))return 'E2';if(/高学年/.test(t))return 'E3';if(/小/.test(t)){var d=(t.match(/[1-6]/g)||[]).map(Number);if(!d.length)return 'E3';var m=Math.max.apply(null,d);return m<=2?'E1':m<=4?'E2':'E3';}if(/一般|社会|大人|コーチ|大学|高校/.test(t))return 'G';return 'J';}
function lvTable(st){var t=st.lvTable||{},o={};CATS.forEach(function(c){o[c]={};var tc=t[c]||(c==='E3'?t.E:null);LV4.forEach(function(l){var v=tc&&+tc[l];o[c][l]=v>=1&&v<=10?v:LV_DEF[c][l];});});return o;}
function catOf(p){return normCat(p.cat);}
function lvPts(p,st){var t=lvTable(st);if(p.level==='E')return t.G[st.eAs||'A'];return t[catOf(p)][p.level]||5;}
function lvVal(p,st){return lvPts(p,st)/2;}
function gapOf(m,byId,st){var av=function(ids){var t=0,n=0;ids.forEach(function(id){if(byId[id]){t+=lvPts(byId[id],st);n++;}});return n?t/n:0;};return Math.abs(av(m.a)-av(m.b));}
function gapLim(st){var v=+st.gapWarn;return v>=1&&v<=9?v:3;}
function catGrp(c){return c.charAt(0)==='E'?'E':c;}
function catClash(x,y){var a=catGrp(catOf(x)),b=catGrp(catOf(y));return a!==b&&a!=='G'&&b!=='G';}
function pkey(a,b){return a<b?a+'|'+b:b+'|'+a;}
function shuffle(arr,rnd){for(var i=arr.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1));var t=arr[i];arr[i]=arr[j];arr[j]=t;}return arr;}
function seeded(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function calcHistory(rounds){
  var h={opp:{},par:{},rest:{},played:{},sing:{},lastOpp:{},lastRest:{}};
  rounds.forEach(function(r,ri){
    var last=ri===rounds.length-1;
    r.rest.forEach(function(id){h.rest[id]=(h.rest[id]||0)+1;if(last)h.lastRest[id]=1;});
    r.matches.forEach(function(m){
      m.a.concat(m.b).forEach(function(id){h.played[id]=(h.played[id]||0)+1;if(m.a.length===1)h.sing[id]=(h.sing[id]||0)+1;});
      m.a.forEach(function(x){m.b.forEach(function(y){var k=pkey(x,y);h.opp[k]=(h.opp[k]||0)+1;if(last)h.lastOpp[k]=1;});});
      [m.a,m.b].forEach(function(s){if(s.length===2){var k=pkey(s[0],s[1]);h.par[k]=(h.par[k]||0)+1;}});
    });
  });
  return h;
}
var EV_NOTE={any:'どちらも',D:'ダブルスのみ',S:'シングルスのみ'};
function evOf(p,opt){return opt&&opt.ignorePref?'any':(p.ev==='D'||p.ev==='S'?p.ev:'any');}
function courtPlan(st,mode,opt){
  var c=st.courts;
  if(mode==='S')return {d:0,s:c};
  if(mode==='X'){if(c<2)return {d:0,s:c};var s=Math.max(1,Math.min(c-1,(opt&&opt.sCourts)||st.sCourts||1));return {d:c-s,s:s};}
  return {d:c,s:0};
}
function generateRound(state,mode,rounds,rnd,opt){
  rnd=rnd||Math.random;opt=opt||{};
  var st=state.settings,byId={},i;
  state.players.forEach(function(p){byId[p.id]=p;});
  var act=state.players.filter(function(p){return p.active;});
  var H=calcHistory(rounds),want=courtPlan(st,mode,opt);
  var units=[],used={};
  act.forEach(function(p){
    if(used[p.id])return;
    var q=want.d>0&&p.partner?byId[p.partner]:null;
    if(q&&q.active&&q.partner===p.id&&!used[q.id]){units.push([p.id,q.id]);used[q.id]=1;}
    else units.push([p.id]);
    used[p.id]=1;
  });
  function cat(u){return u.length===2?'D':evOf(byId[u[0]],opt);}
  function eff(u){var s=0;u.forEach(function(id){s+=(H.rest[id]||0)+(byId[id].base||0);});return s/u.length;}
  function lastR(u){return u.some(function(id){return H.lastRest[id];})?1:0;}
  shuffle(units,rnd);
  units.sort(function(x,y){return eff(y)-eff(x)||lastR(y)-lastR(x);});
  var cfgs=[],d,s;
  for(d=want.d;d>=0;d--)for(s=want.s;s>=0;s--)if(d+s>0)cfgs.push({d:d,s:s});
  function dist(c){return Math.abs(c.d-want.d)+Math.abs(c.s-want.s);}
  cfgs.sort(function(x,y){return (4*y.d+2*y.s)-(4*x.d+2*x.s)||dist(x)-dist(y);});
  var pick=null,cfg=null;
  for(var ci=0;ci<cfgs.length&&!pick;ci++){
    var cf=cfgs[ci],T=4*cf.d+2*cf.s,tot=0,oS=0,oD=0,sel=[];
    if(T>act.length)continue;
    for(i=0;i<units.length&&tot<T;i++){
      var u=units[i],c=cat(u),n=u.length;
      if(tot+n>T)continue;
      if(c==='S'&&oS+1>2*cf.s)continue;
      if(c==='D'&&oD+n>4*cf.d)continue;
      if(c==='S')oS++;else if(c==='D')oD+=n;
      tot+=n;sel.push(u);
    }
    if(tot===T){pick=sel;cfg=cf;}
  }
  if(!pick){
    if(mode==='D'&&act.length<4)return {error:'ダブルスは参加中の人が4人以上必要です。'};
    if(act.length<2)return {error:'参加中の人が2人以上必要です。'};
    return {error:'種目の希望（ダブルスのみ／シングルスのみ）に合う人が足りないため組めません。種目を変えるか「今回は種目の希望を無視する」をオンにしてください。'};
  }
  var playSet={};pick.forEach(function(u){u.forEach(function(id){playSet[id]=1;});});
  var restIds=act.filter(function(p){return !playSet[p.id];}).map(function(p){return p.id;});
  if(opt.planOnly)return {nD:cfg.d,nS:cfg.s,rest:restIds};
  var sIds=[],dFixed=[],dFree=[],anys=[],fixedSet={};
  pick.forEach(function(u){
    var c=cat(u);
    if(u.length===2){dFixed.push(u);fixedSet[pkey(u[0],u[1])]=1;}
    else if(c==='S')sIds.push(u[0]);else if(c==='D')dFree.push(u[0]);else anys.push(u[0]);
  });
  shuffle(anys,rnd);
  anys.sort(function(x,y){return (H.sing[x]||0)-(H.sing[y]||0);});
  while(sIds.length<2*cfg.s)sIds.push(anys.shift());
  dFree=dFree.concat(anys);
  function costOf(a,b){
    var c=0,x,y,kk,ii,jj;
    for(ii=0;ii<a.length;ii++)for(jj=0;jj<b.length;jj++){
      x=byId[a[ii]];y=byId[b[jj]];kk=pkey(x.id,y.id);
      if(st.avoidTeam&&x.team&&x.team===y.team)c+=1000;
      if(st.sepCat&&catClash(x,y))c+=1000;
      var nOpp=H.opp[kk]||0;
      if(a.length===1)c+=st.sLevel?nOpp*nOpp*120+(H.lastOpp[kk]?300:0)+Math.abs(lvVal(x,st)-lvVal(y,st))*400:nOpp*nOpp*400+(H.lastOpp[kk]?300:0);
      else c+=nOpp*60+(H.lastOpp[kk]?80:0);
    }
    if(a.length===2){[a,b].forEach(function(sd){
      var p=byId[sd[0]],q=byId[sd[1]],key=pkey(p.id,q.id);
      if(fixedSet[key])return;
      if(st.avoidPair)c+=(H.par[key]||0)*120;
      if(st.sepCat&&catClash(p,q))c+=1000;
      var same=p.team&&p.team===q.team;
      if(st.pairTeam==='same'&&!same)c+=300;
      if(st.pairTeam==='diff'&&same)c+=300;
    });}
    if(st.useLevel){
      var sa=0,sb=0,mx=0,mn=9;
      a.forEach(function(id){var v=lvVal(byId[id],st);sa+=v;mx=Math.max(mx,v);mn=Math.min(mn,v);});
      b.forEach(function(id){var v=lvVal(byId[id],st);sb+=v;mx=Math.max(mx,v);mn=Math.min(mn,v);});
      c+=Math.abs(sa-sb)*100/a.length+(mx-mn)*30;
    }
    if(st.useGender){
      var g={aM:0,aF:0,bM:0,bF:0};
      a.forEach(function(id){var v=byId[id].gender;if(v==='M')g.aM++;if(v==='F')g.aF++;});
      b.forEach(function(id){var v=byId[id].gender;if(v==='M')g.bM++;if(v==='F')g.bF++;});
      c+=(Math.abs(g.aM-g.bM)+Math.abs(g.aF-g.bF))*100;
    }
    return c;
  }
  function optimize(k,fixed,free){
    var nM=(fixed.length*2+free.length)/k,j;
    if(!nM)return {m:[],c:0};
    function mCost(sl,m){return k===4?costOf([sl[4*m],sl[4*m+1]],[sl[4*m+2],sl[4*m+3]]):costOf([sl[2*m]],[sl[2*m+1]]);}
    var best=null,bestC=Infinity;
    for(var r=0;r<8;r++){
      var sl=[],isFixed=[];
      if(k===4){
        var blocks=fixed.map(function(u){return {f:1,p:u.slice()};});
        var fr=shuffle(free.slice(),rnd);
        for(j=0;j<fr.length;j+=2)blocks.push({f:0,p:[fr[j],fr[j+1]]});
        shuffle(blocks,rnd);
        blocks.forEach(function(bk,bi){sl.push(bk.p[0],bk.p[1]);isFixed[bi]=bk.f;});
      }else sl=shuffle(free.slice(),rnd);
      var mc=[],tot=0,m;
      for(m=0;m<nM;m++){mc[m]=mCost(sl,m);tot+=mc[m];}
      var IT=Math.min(20000,Math.max(400,nM*nM*80)),nb=sl.length/2,t;
      for(var it=0;it<IT&&tot>0;it++){
        var p,q,m1,m2,blockMove=k===4&&(free.length<2||rnd()<0.4);
        if(blockMove){
          if(nb<2)break;
          p=Math.floor(rnd()*nb);q=Math.floor(rnd()*nb);if(p===q)continue;
          m1=p>>1;m2=q>>1;
        }else{
          p=Math.floor(rnd()*sl.length);q=Math.floor(rnd()*sl.length);
          if(p===q||(k===4&&(isFixed[p>>1]||isFixed[q>>1])))continue;
          m1=Math.floor(p/k);m2=Math.floor(q/k);
        }
        var doSwap=function(){
          if(blockMove){
            t=sl[2*p];sl[2*p]=sl[2*q];sl[2*q]=t;t=sl[2*p+1];sl[2*p+1]=sl[2*q+1];sl[2*q+1]=t;
            t=isFixed[p];isFixed[p]=isFixed[q];isFixed[q]=t;
          }else{t=sl[p];sl[p]=sl[q];sl[q]=t;}
        };
        doSwap();
        var n1=mCost(sl,m1),n2=m1===m2?0:mCost(sl,m2),old=mc[m1]+(m1===m2?0:mc[m2]);
        if(n1+n2<=old){tot+=n1+n2-old;mc[m1]=n1;if(m1!==m2)mc[m2]=n2;}
        else doSwap();
      }
      if(tot<bestC){bestC=tot;best=sl.slice();}
      if(bestC===0)break;
    }
    var out=[];
    for(j=0;j<nM;j++){
      var a=k===4?[best[4*j],best[4*j+1]]:[best[2*j]],b=k===4?[best[4*j+2],best[4*j+3]]:[best[2*j+1]];
      var avg=0;a.concat(b).forEach(function(id){avg+=lvVal(byId[id],st);});
      out.push({a:a,b:b,scores:[],_avg:avg/(a.length+b.length)});
    }
    if(st.useLevel)out.sort(function(x,y){return y._avg-x._avg;});
    out.forEach(function(mm){delete mm._avg;});
    return {m:out,c:bestC};
  }
  var D=optimize(4,dFixed,dFree),S=optimize(2,[],sIds);
  var matches=D.m.concat(S.m),clash=0;
  matches.forEach(function(m){if(m.a.some(function(x){return m.b.some(function(y){return byId[x].team&&byId[x].team===byId[y].team;});}))clash++;});
  return {mode:cfg.d&&cfg.s?'X':cfg.d?'D':'S',matches:matches,rest:restIds,cost:D.c+S.c,clash:clash,nD:cfg.d,nS:cfg.s};
}
var REF_NOTE={U:'主審可',L:'線審のみ',N:'審判なし'};
function assignRefs(state,rd,prev){
  var st=state.settings,byId={},duty={};
  state.players.forEach(function(p){byId[p.id]=p;});
  prev.forEach(function(r){r.matches.forEach(function(m){if(m.ump)duty[m.ump]=(duty[m.ump]||0)+1;(m.lines||[]).forEach(function(id){duty[id]=(duty[id]||0)+1;});});});
  rd.matches.forEach(function(m){m.ump='';m.lines=[];});
  if(!st.useRef)return;
  var pool=rd.rest.slice();
  function take(m,ok){
    var tm={},best=-1,bs=1e9;
    m.a.concat(m.b).forEach(function(id){if(byId[id].team)tm[byId[id].team]=1;});
    pool.forEach(function(id,i){var p=byId[id];if(!p||!ok(p))return;var s=(duty[id]||0)*10+(p.team&&tm[p.team]?5:0);if(s<bs){bs=s;best=i;}});
    if(best<0)return '';
    var id=pool.splice(best,1)[0];duty[id]=(duty[id]||0)+1;return id;
  }
  rd.matches.forEach(function(m){m.ump=take(m,function(p){return (p.ref||'L')==='U';});});
  for(var n=0;n<(+st.lines||0);n++)rd.matches.forEach(function(m){var id=take(m,function(p){return (p.ref||'L')!=='N';});if(id)m.lines.push(id);});
}
function calcTeams(state){
  var byId={},t={};
  state.players.forEach(function(p){byId[p.id]=p;if(!p.team)return;t[p.team]=t[p.team]||{team:p.team,n:0,mp:0,w:0,l:0,d:0,gf:0,ga:0,pf:0,pa:0};t[p.team].n++;});
  state.rounds.forEach(function(r){r.matches.forEach(function(m){
    var res=matchRes(m);if(!res.any)return;
    [['a','b'],['b','a']].forEach(function(o){
      var seen={};
      m[o[0]].forEach(function(id){
        var p=byId[id];if(!p||!p.team||seen[p.team])return;seen[p.team]=1;
        var x=t[p.team];x.mp++;x.gf+=res['g'+o[0]];x.ga+=res['g'+o[1]];x.pf+=res['p'+o[0]];x.pa+=res['p'+o[1]];
        if(res.w===o[0])x.w++;else if(res.w==='d')x.d++;else x.l++;
      });
    });
  });});
  return Object.keys(t).map(function(k){return t[k];}).sort(function(x,y){return (y.mp?y.w/y.mp:-1)-(x.mp?x.w/x.mp:-1)||y.w-x.w||x.team.localeCompare(y.team,'ja');});
}
var CAP={11:15,15:21,21:30},NO_DEUCE={8:1,30:1};
function deuceOn(st){return st.deuce!==false&&!NO_DEUCE[+st.points||15];}
function capOf(st){var T=+st.points||15;return deuceOn(st)?(CAP[T]||T+9):T;}
function gameWinner(sa,sb,st){
  var T=+st.points||15,C=capOf(st);
  function w(s,o){return s>=T&&(!deuceOn(st)||s-o>=2||s>=C);}
  return w(sa,sb)?'a':w(sb,sa)?'b':'';
}
function replayGame(m,g,st){
  var dbl=m.a.length===2;
  function other(side,id){var t=m[side];return t[0]===id?t[1]:t[0];}
  var rt={a:m.a.indexOf(g.ra)>=0?g.ra:m.a[0],b:m.b.indexOf(g.rb)>=0?g.rb:m.b[0]};
  var srv=g.first==='b'?'b':'a',sa=0,sb=0,seq=[],over='';
  function cur(){
    var sc=srv==='a'?sa:sb,even=sc%2===0,rcv=srv==='a'?'b':'a';
    return {srv:srv,court:even?'R':'L',
      server:dbl?(even?rt[srv]:other(srv,rt[srv])):m[srv][0],
      receiver:dbl?(even?rt[rcv]:other(rcv,rt[rcv])):m[rcv][0]};
  }
  var p=g.p||'';
  for(var i=0;i<p.length;i++){
    var c=cur(),w=p.charAt(i);
    if(w==='a')sa++;else sb++;
    if(dbl&&w===srv)rt[srv]=other(srv,rt[srv]);
    srv=w;
    seq.push({w:w,sa:sa,sb:sb,srv:c.srv,server:c.server});
    over=gameWinner(sa,sb,st);if(over)break;
  }
  var c2=cur();
  return {sa:sa,sb:sb,seq:seq,over:over,srv:c2.srv,server:c2.server,receiver:c2.receiver,court:c2.court};
}
function sheetState(m,st){
  var gs=(m.sheet&&m.sheet.g)||[],res=gs.map(function(g){return replayGame(m,g,st);});
  var wa=0,wb=0,need=Math.floor((+st.games||3)/2)+1;
  res.forEach(function(r){if(r.over==='a')wa++;if(r.over==='b')wb++;});
  return {res:res,wa:wa,wb:wb,need:need,done:wa>=need||wb>=need||(res.length>=(+st.games||3)&&res.length&&res[res.length-1].over!=='')};
}
function sheetToScores(m,st){
  return ((m.sheet&&m.sheet.g)||[]).map(function(g){var r=replayGame(m,g,st);return (g.p||'').length?[r.sa,r.sb]:null;}).filter(function(x){return x;});
}
function runStats(seq){
  var best={a:0,b:0},run=0,last='',ties=0,leads=0,lead='';
  seq.forEach(function(x){
    if(x.w===last)run++;else{run=1;last=x.w;}
    if(run>best[x.w])best[x.w]=run;
    if(x.sa===x.sb)ties++;
    var l=x.sa>x.sb?'a':x.sb>x.sa?'b':'';
    if(l&&lead&&l!==lead)leads++;
    if(l)lead=l;
  });
  return {run:best,ties:ties,changes:leads};
}
function matchRes(m){
  var r={ga:0,gb:0,pa:0,pb:0,any:false,w:''};
  (m.scores||[]).forEach(function(g){
    if(!g||g[0]==null||g[1]==null)return;
    r.any=true;r.pa+=g[0];r.pb+=g[1];
    if(g[0]>g[1])r.ga++;else if(g[1]>g[0])r.gb++;
  });
  if(r.any)r.w=r.ga>r.gb?'a':r.gb>r.ga?'b':'d';
  return r;
}
function calcStats(state){
  var s={};
  state.players.forEach(function(p){s[p.id]={id:p.id,mp:0,played:0,w:0,l:0,d:0,gf:0,ga:0,pf:0,pa:0,rest:0,ref:0,ns:0,nd:0};});
  state.rounds.forEach(function(r){
    r.rest.forEach(function(id){if(s[id])s[id].rest++;});
    r.matches.forEach(function(m){
      var res=matchRes(m);
      if(m.ump&&s[m.ump])s[m.ump].ref++;
      (m.lines||[]).forEach(function(id){if(s[id])s[id].ref++;});
      [['a','b'],['b','a']].forEach(function(o){
        m[o[0]].forEach(function(id){
          var x=s[id];if(!x)return;
          x.played++;if(m.a.length===1)x.ns++;else x.nd++;
          if(!res.any)return;
          x.mp++;
          x.gf+=res['g'+o[0]];x.ga+=res['g'+o[1]];x.pf+=res['p'+o[0]];x.pa+=res['p'+o[1]];
          if(res.w===o[0])x.w++;else if(res.w==='d')x.d++;else x.l++;
        });
      });
    });
  });
  return s;
}
/*PURE-END*/
(function(){
  var root=document.getElementById('root');
  var KEY='kumiawase-state-v1';
  function loadState(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.players&&s.rounds&&s.settings)return s;}catch(e){}return JSON.parse(JSON.stringify(SAMPLE));}
  var state=loadState();
  var canEdit=true,saveErr=false,flash='',genMsg='';
  var ui={addCat:'J',tab:'rounds',mode:'D',batch:1,ignorePref:false,addEv:'any',modal:null,pick:null,addTeam:'',addLevel:'C',addGender:'',addRef:'L'};
  if(state.settings.useRef===undefined){state.settings.useRef=true;state.settings.lines=1;}
  if(!state.settings.sCourts)state.settings.sCourts=1;
  if(state.settings.deuce===undefined)state.settings.deuce=true;
  if(state.settings.gapWarn===undefined)state.settings.gapWarn='3';
  var wakeLock=null;
  var downloads=null;
  function curIdx(){var n=state.rounds.length;if(!n)return 0;var c=state.cur==null?n-1:state.cur;return Math.max(0,Math.min(n-1,c));}
  var byId={};
  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){}return null;}
  (function(){var t=ss('bdm-tab');if(t)ui.tab=t;var m=ss('bdm-mode');if(m)ui.mode=m;})();
  function index(){byId={};state.players.forEach(function(p){byId[p.id]=p;});}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state));saveErr=false;}catch(e){saveErr=true;}}
  function commit(){state.rev=(state.rev||0)+1;state.updated=Date.now();save();render();if(pub.auto&&pub.key){clearTimeout(pubTimer);pubTimer=setTimeout(function(){doPublish(false);},2500);}}
  var PKEY='kumiawase-pub-v1';
  function loadPub(){var d={url:DEF_PUB_URL,key:'',auto:false,nameMode:'sur'};try{var p=JSON.parse(localStorage.getItem(PKEY)||'null');if(p)for(var k in p)d[k]=p[k];}catch(e){}if(!d.url)d.url=DEF_PUB_URL;if(!d.sk)d.sk=newSk();return d;}
  function newSk(){var c='abcdefghijkmnpqrstuvwxyz23456789',o='',a=new Uint32Array(12);try{crypto.getRandomValues(a);}catch(e){for(var i=0;i<12;i++)a[i]=Math.random()*1e9;}for(var j=0;j<12;j++)o+=c.charAt(a[j]%c.length);return o;}
  function refUrl(){return REF_URL+'#k='+pub.sk;}
  var pub=loadPub();try{if(!JSON.parse(localStorage.getItem(PKEY)||'{}').sk)localStorage.setItem(PKEY,JSON.stringify(pub));}catch(e){}
  var pubStat={state:'',at:0,msg:''},pubTimer=null,pubBusy=false,pubAgain=false;
  function savePub(){try{localStorage.setItem(PKEY,JSON.stringify(pub));}catch(e){}}
  function pubNames(){
    var base={},cnt={},out={};
    state.players.forEach(function(p){var n=pub.nameMode==='full'?p.name:surOf(p.name);base[p.id]=n;var k=n+'|'+(p.team||'');cnt[k]=(cnt[k]||0)+1;});
    state.players.forEach(function(p){var n=base[p.id];if(pub.nameMode!=='full'&&cnt[n+'|'+(p.team||'')]>1){var g=givenOf(p.name);if(g)n+='（'+g.charAt(0)+'）';}out[p.id]={n:n,t:p.team||''};});
    return out;
  }
  function buildPub(){
    var nm=pubNames(),f=function(id){return nm[id]||{n:'—',t:''};},st=state.settings;
    return {v:1,name:state.name,points:st.points,games:st.games,cur:curIdx(),rev:state.rev||0,
      rounds:state.rounds.map(function(r){return {mode:r.mode,matches:r.matches.map(function(m,mi){var res=matchRes(m);
        return {c:mi+1,k:m.a.length===1?'S':'D',a:m.a.map(f),b:m.b.map(f),
          r:res.any?{ga:res.ga,gb:res.gb,w:res.w,s:(m.scores||[]).filter(function(g){return g&&g[0]!=null&&g[1]!=null;}).map(function(g){return [g[0],g[1]];})}:null,
          u:m.ump?f(m.ump):null,l:(m.lines||[]).map(f)};}),rest:r.rest.map(f)};})};
  }
  function pubStText(){
    if(pubStat.state==='busy')return '公開しています…';
    if(pubStat.state==='ok')return (pubStat.msg||'公開済み')+' '+hm(pubStat.at)+(pub.auto?'（自動公開オン）':'');
    if(pubStat.state==='err')return '⚠ '+pubStat.msg+'（'+hm(pubStat.at)+'）';
    return pub.auto?'自動公開オン（変更すると数秒後に公開します）':'まだ公開していません';
  }
  function renderPubSt(){var e=document.getElementById('pubst');if(e){e.textContent=pubStText();e.className='small '+(pubStat.state==='err'?'pub-err':'muted');}}
  function doPublish(manual,clear){
    clearTimeout(pubTimer);
    if(!pub.url||!pub.key){pubStat={state:'err',at:Date.now(),msg:'設定の「会場で見せる」で公開キーを入れてください'};if(manual)render();else renderPubSt();return;}
    if(pubBusy){pubAgain=true;return;}
    pubBusy=true;pubStat={state:'busy',at:Date.now(),msg:''};renderPubSt();
    var data=clear?null:buildPub(),body=JSON.stringify(clear?{key:pub.key,clear:true,sk:pub.sk}:{key:pub.key,data:data,sk:pub.sk});
    var ok=function(){pubBusy=false;pubStat={state:'ok',at:Date.now(),msg:clear?'見る用ページを空にしました':'公開済み'};fin();};
    var ng=function(m){pubBusy=false;pubStat={state:'err',at:Date.now(),msg:m};fin();};
    var fin=function(){renderPubSt();if(pubAgain){pubAgain=false;doPublish(false);}};
    var verify=function(){
      fetch(pub.url,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:body})
        .then(function(){return fetch(pub.url+(pub.url.indexOf('?')<0?'?':'&')+'t='+Date.now(),{cache:'no-store'});})
        .then(function(r){return r.json();})
        .then(function(j){if(clear?(j&&j.empty):(j&&j.data&&j.data.rev===data.rev))ok();else ng('公開できませんでした。公開キーを確かめてください');})
        .catch(function(){ng('ネットにつながっていないため、公開できませんでした');});
    };
    fetch(pub.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:body})
      .then(function(r){return r.json();})
      .then(function(j){if(j&&j.ok)ok();else ng(j&&j.error==='key'?'公開キーが違います':'公開できませんでした');})
      .catch(verify);
  }
  // ---- コート係から届いたスコア ----
  var IKEY='kumiawase-inbox-done',inbox=[],inboxErr='',pullBusy=false;
  function doneIds(){try{return JSON.parse(localStorage.getItem(IKEY)||'{}')||{};}catch(e){return {};}}
  function markDone(ids,how){
    var d=doneIds(),now=Date.now();ids.forEach(function(id){d[id]=now;});
    for(var k in d)if(now-d[k]>3*864e5)delete d[k];
    try{localStorage.setItem(IKEY,JSON.stringify(d));}catch(e){}
    inbox=inbox.filter(function(x){return ids.indexOf(x.id)<0;});
    if(pub.url&&pub.key)fetch(pub.url,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({key:pub.key,act:'done',st:how,ids:ids})}).catch(function(){});
  }
  function pullScores(){
    if(!pub.key||!pub.url||pullBusy||!state.rounds.length)return;
    pullBusy=true;
    fetch(pub.url+(pub.url.indexOf('?')<0?'?':'&')+'pull=1&k='+encodeURIComponent(pub.key)+'&t='+Date.now(),{cache:'no-store'})
      .then(function(r){return r.json();})
      .then(function(j){
        pullBusy=false;
        if(!j||!j.ok){inboxErr=j&&j.error==='key'?'公開キーが違うため、届いたスコアを受け取れません':'届いたスコアを受け取れませんでした（Google側の仕組みを新しくしたか確認してください）';}
        else{var d=doneIds();inboxErr='';inbox=(j.items||[]).filter(function(x){return !d[x.id];});}
        renderInbox();
      }).catch(function(){pullBusy=false;inboxErr='ネットにつながらないため、届いたスコアを確認できません';renderInbox();});
  }
  function inboxGroups(){
    var g={},order=[];
    inbox.forEach(function(x){var k=x.ri+'|'+x.mi;if(!g[k]){g[k]=[];order.push(k);}g[k].push(x);});
    return order.map(function(k){var l=g[k].sort(function(a,b){return String(a.at)<String(b.at)?-1:1;});return {last:l[l.length-1],older:l.slice(0,-1)};});
  }
  function inboxCheck(x){
    var r=state.rounds[x.ri],mt=r&&r.matches[x.mi];
    if(!mt)return {mt:null,warn:'この試合はもうありません（組み直した可能性）'};
    var nm=pubNames(),f=function(ids){return ids.map(function(id){return (nm[id]||{n:'—'}).n;}).join('・');};
    if(f(mt.a)!==x.a||f(mt.b)!==x.b)return {mt:mt,warn:'送られたあとに対戦が変わっています'};
    return {mt:mt,warn:'',over:matchRes(mt).any};
  }
  function inboxHtml(){
    if(!pub.key)return '';
    var gs=inboxGroups();
    if(!gs.length)return inboxErr?'<p class="small pub-err" style="margin:8px 0 0">⚠ '+esc(inboxErr)+'</p>':'';
    var s='<div class="inbox"><b>コート係から届いたスコア（'+gs.length+'件）</b>',okAll=0;
    gs.forEach(function(g){
      var x=g.last,c=inboxCheck(x);if(!c.warn&&!c.over)okAll++;
      s+='<div class="inb"><div><span class="small muted">第'+(x.ri+1)+'ラウンド・コート'+x.c+(g.older.length?'（送り直し'+g.older.length+'回）':'')+'</span><br><b>'+esc(x.a)+'</b>　'+esc(x.s.map(function(v){return v[0]+'-'+v[1];}).join('　'))+'　<b>'+esc(x.b)+'</b>'
        +(c.warn?'<br><span class="pub-err">⚠ '+esc(c.warn)+'</span>':c.over?'<br><span class="small muted">※いま入っている点数を置き換えます</span>':'')+'</div>'
        +'<div class="inb-b">'+(c.mt?'<button type="button" class="btn primary" data-act="inb-apply" data-id="'+esc(x.id)+'">反映</button>':'')+'<button type="button" class="btn" data-act="inb-drop" data-id="'+esc(x.id)+'">捨てる</button></div></div>';
    });
    if(okAll>1)s+='<div class="row" style="margin-top:8px"><button type="button" class="btn" data-act="inb-all">問題のない'+okAll+'件をまとめて反映</button></div>';
    return s+'</div>';
  }
  function renderInbox(){var e=document.getElementById('inbox');if(e)e.innerHTML=inboxHtml();}
  function applyInbox(id){
    var gs=inboxGroups(),g=null;gs.forEach(function(x){if(x.last.id===id)g=x;});if(!g)return false;
    var x=g.last,c=inboxCheck(x);if(!c.mt)return false;
    c.mt.scores=x.s.map(function(v){return [v[0],v[1]];});delete c.mt.sheet;
    markDone([x.id].concat(g.older.map(function(o){return o.id;})),'apply');return true;
  }
  setInterval(function(){if(document.visibilityState==='visible')pullScores();},15000);
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')pullScores();});
  setTimeout(pullScores,1500);
  function pubCard(){
    if(!pub.key)return '';
    return '<section class="card pub"><div class="row"><b>会場で見せる</b><span id="pubst" class="small '+(pubStat.state==='err'?'pub-err':'muted')+'">'+esc(pubStText())+'</span></div>'
      +'<div class="row" style="margin-top:8px"><button type="button" class="btn primary" data-act="pub">いまの対戦表を公開</button><button type="button" class="btn" data-act="pubqr">見る用・コート係用のQR</button></div><div id="inbox">'+inboxHtml()+'</div></section>';
  }
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){}

  function hm(ts){if(!ts)return '';var d=new Date(ts);return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);}
  function lvChip(l){return '<span class="lv lv'+l+'">'+lvLab(l)+'</span>';}
  function plHtml(id,pickable,ri){
    var p=byId[id];if(!p)return '<span class="pl muted">（削除済み）</span>';
    var inner='<span class="pn">'+esc(p.name)+'</span>'+lvChip(p.level)+(p.team?'<span class="pt">'+esc(p.team)+'</span>':'');
    if(pickable)return '<button type="button" class="pl pick'+(ui.pick&&ui.pick.r===ri&&ui.pick.id===id?' on':'')+'" data-act="pick" data-r="'+ri+'" data-id="'+id+'">'+inner+'</button>';
    return '<span class="pl">'+inner+'</span>';
  }
  function hasScore(m){return matchRes(m).any;}
  function sampleBanner(){
    if(!state.sample)return '';
    return '<div class="note">いま入っているのは見本の名簿と対戦です。'+(canEdit?'<button class="btn" data-act="clear-sample">見本を消して始める</button>':'')+'</div>';
  }
  function roundCard(ri,label){
    var r=state.rounds[ri],latest=ri===state.rounds.length-1,scored=r.matches.some(hasScore),pickable=canEdit&&!scored;
    var pk=function(id){return plHtml(id,pickable,ri);};
    var s='<article id="rd'+ri+'" class="card round'+(label==='cur'?' cur':'')+'"><header><h2>第'+(ri+1)+'ラウンド <span class="tag">'+(MODE_NOTE[r.mode]||'')+'</span>'+(label==='cur'?'<span class="tag now">進行中</span>':label==='next'?'<span class="tag wait">このあと</span>':'')+'</h2>';
    s+='<div class="racts"><button type="button" class="btn" data-act="copy-round" data-r="'+ri+'">送る</button>'+(canEdit&&latest?(scored?'':'<button type="button" class="btn" data-act="regen">組み直す</button>')+'<button type="button" class="btn danger" data-act="delround">削除</button>':'')+'</div>';
    var gl=gapLim(state.settings),gw=state.settings.useLevel!==false&&+state.settings.gapWarn!==99;
    var nw=(gw&&label!=='past')?r.matches.filter(function(m){return gapOf(m,byId,state.settings)>=gl;}).length:0;
    s+='</header>'+(nw?'<p class="note gapnote">⚠ 力の差が大きい試合が'+nw+'つあります（コート番号の下に「⚠差」）。'+(pickable?'気になる試合は入れ替えてください。':'')+'</p>':'')+(pickable&&label!=='past'?'<p class="hint">名前を2人続けてタップすると入れ替えできます。</p>':'');
    r.matches.forEach(function(m,mi){
      var res=matchRes(m),inner,warn=gw&&label!=='past'&&gapOf(m,byId,state.settings)>=gl;
      if(res.any){
        var gs=m.scores.filter(function(g){return g&&g[0]!=null&&g[1]!=null;}).map(function(g){return '<span>'+g[0]+'-'+g[1]+'</span>';}).join('');
        inner='<span class="sets">'+res.ga+'<i>-</i>'+res.gb+'</span><span class="pts">'+gs+'</span>';
      }else inner='<span class="sets none">vs</span>'+(canEdit?'<span class="pts">点数を入力</span>':'');
      var sc=canEdit?'<button type="button" class="score" data-act="score" data-r="'+ri+'" data-m="'+mi+'" aria-label="点数を入力">'+inner+'</button>':'<div class="score">'+inner+'</div>';
      var rf='';
      if(m.ump||(m.lines&&m.lines.length))rf='<div class="refs">'+(m.ump?'<span class="lab">主審</span>'+pk(m.ump):'')+(m.lines&&m.lines.length?'<span class="lab">線審</span>'+m.lines.map(pk).join(''):'')+'</div>';
      else if(state.settings.useRef&&label!=='past')rf='<div class="refs"><span class="lab">審判</span><span class="muted">休みの人で足りません（対戦者同士で）</span></div>';
      s+='<div class="match"><div class="court"><small>コート</small><b>'+(mi+1)+'</b>'+(r.mode==='X'?'<em class="kind k'+(m.a.length===1?'S':'D')+'">'+(m.a.length===1?'単':'複')+'</em>':'')+(warn?'<em class="gapw" title="力の差が大きい試合">⚠差</em>':'')+'</div>'
        +'<div class="side'+(res.w==='a'?' win':'')+'">'+m.a.map(pk).join('')+'</div>'+sc
        +'<div class="side right'+(res.w==='b'?' win':'')+'">'+m.b.map(pk).join('')+'</div>'+rf
        +'<div class="mact"><button type="button" class="btn sheetbtn" data-act="sheet" data-r="'+ri+'" data-m="'+mi+'">'+sheetLabel(m)+'</button></div></div>';
    });
    if(r.rest.length)s+='<div class="rest"><span class="lab">休み</span>'+r.rest.map(pk).join('')+'</div>';
    if(label==='cur'&&canEdit&&!latest)s+='<button type="button" class="btn primary" style="margin-top:10px;width:100%" data-act="next">第'+(ri+2)+'ラウンドへ進む</button>';
    return s+'</article>';
  }
  function viewRounds(){
    var s=sampleBanner(),st=state.settings,n=state.rounds.length,ri;
    var actN=state.players.filter(function(p){return p.active;}).length;
    if(canEdit)s+=pubCard();
    if(canEdit){
      var pl=generateRound(state,ui.mode,state.rounds,seeded(1),{planOnly:true,ignorePref:ui.ignorePref});
      var nDo=state.players.filter(function(p){return p.active&&p.ev==='D';}).length,nSo=state.players.filter(function(p){return p.active&&p.ev==='S';}).length;
      var prefRel=(ui.mode!=='D'&&nDo)||(ui.mode!=='S'&&nSo);
      s+='<section class="card gen"><div class="row"><div class="seg" role="group" aria-label="種目">'
        +'<button type="button" data-act="mode" data-v="D" class="'+(ui.mode==='D'?'on':'')+'">ダブルス</button>'
        +'<button type="button" data-act="mode" data-v="S" class="'+(ui.mode==='S'?'on':'')+'">シングルス</button>'
        +'<button type="button" data-act="mode" data-v="X" class="'+(ui.mode==='X'?'on':'')+'">同時進行</button></div>'
        +'<div class="step"><span class="small muted">コート</span><button type="button" data-act="courts" data-v="-1" aria-label="コートを減らす">−</button><b>'+st.courts+'</b><button type="button" data-act="courts" data-v="1" aria-label="コートを増やす">＋</button></div>'
        +'<div class="step"><span class="small muted">まとめて</span><button type="button" data-act="batch" data-v="-1" aria-label="生成するラウンド数を減らす">−</button><b>'+ui.batch+'</b><button type="button" data-act="batch" data-v="1" aria-label="生成するラウンド数を増やす">＋</button><span class="small muted">ラウンド</span></div>'
        +(ui.mode==='X'?'<div class="step"><span class="small muted">うちシングルス</span><button type="button" data-act="scourts" data-v="-1" aria-label="シングルスのコートを減らす">−</button><b>'+courtPlan(st,'X').s+'</b><button type="button" data-act="scourts" data-v="1" aria-label="シングルスのコートを増やす">＋</button><span class="small muted">面</span></div>':'')+'</div>'
        +(prefRel?'<label class="sw opt"><input type="checkbox" id="ignore-pref" data-act="ignore"'+(ui.ignorePref?' checked':'')+'>今回は種目の希望を無視する<span class="muted">（ダブルスのみ '+nDo+'人・シングルスのみ '+nSo+'人）</span></label>':'')
        +(pl.error?'<div class="note">'+esc(pl.error)+'</div>':'<div class="gen-sum small">参加中 <b>'+actN+'</b>人　'+(pl.nD?'ダブルス <b>'+pl.nD+'</b>面　':'')+(pl.nS?'シングルス <b>'+pl.nS+'</b>面　':'')+'休み <b>'+pl.rest.length+'</b>人</div>')
        +(!pl.error&&!ui.ignorePref&&ui.mode==='S'&&nDo?'<div class="note">ダブルスのみの '+nDo+'人は、このラウンドは休みになります。</div>':'')
        +'<button type="button" class="btn primary big" data-act="gen">'+(ui.batch>1?'第'+(n+1)+'〜'+(n+ui.batch)+'ラウンドをまとめて生成':'第'+(n+1)+'ラウンドを自動で生成')+'</button>'
        +(genMsg?'<div class="note">'+esc(genMsg)+'</div>':'')+'</section>';
    }
    if(!n)return s+'<p class="empty">まだラウンドがありません。'+(canEdit?'参加者を登録して「自動で生成」を押してください。':'組み合わせが出るとここに表示されます。')+'</p>';
    var c=curIdx();
    if(n>1){var jb='<nav class="rjump" aria-label="ラウンドへ移動"><span class="small muted">ラウンド</span>';for(ri=0;ri<n;ri++)jb+='<button type="button" class="chip'+(ri===c?' now':ri>c?' wait':'')+'" data-act="jump" data-r="'+ri+'" aria-label="第'+(ri+1)+'ラウンドへ'+(ri===c?'（進行中）':'')+'">'+(ri+1)+'</button>';s=jb+'</nav>'+s;}
    s+=roundCard(c,'cur');
    for(ri=c+1;ri<n;ri++)s+=roundCard(ri,'next');
    if(c>0){s+='<h3 class="sec">終了したラウンド</h3>';for(ri=c-1;ri>=0;ri--)s+=roundCard(ri,'past');}
    return s;
  }
  function teams(){var t={};state.players.forEach(function(p){if(p.team)t[p.team]=1;});return Object.keys(t).sort();}
  function viewPlayers(){
    var s=sampleBanner(),n=state.players.length,actN=state.players.filter(function(p){return p.active;}).length;
    var cnt={};state.players.forEach(function(p){cnt[p.level]=(cnt[p.level]||0)+1;});
    s+='<section class="card"><div class="row"><h2 class="grow">参加者 '+n+'人<span class="muted small">（参加中 '+actN+'人）</span></h2></div><div class="lvsum" style="margin-top:8px">'
      +LEVELS.map(function(l){return '<span>'+lvChip(l)+LEVEL_NOTE[l]+' <b>'+(cnt[l]||0)+'</b></span>';}).join('')+'</div><div class="lvsum" style="margin-top:6px">'+CATS.map(function(c){return '<span class="pt cat c'+c+'">'+CAT_NOTE[c]+'</span><b>'+state.players.filter(function(p){return catOf(p)===c;}).length+'</b>';}).join('　')+'</div></section>';
    if(canEdit){
      s+='<section class="card"><form class="form" data-form="add">'
        +'<input class="in" id="a-name" placeholder="名前" maxlength="20" autocomplete="off" aria-label="名前">'
        +'<input class="in" id="a-team" placeholder="チーム" maxlength="20" list="teamlist" value="'+esc(ui.addTeam)+'" aria-label="チーム">'
        +'<select class="in" id="a-level" aria-label="レベル">'+LEVELS.map(function(l){return '<option value="'+l+'"'+(ui.addLevel===l?' selected':'')+'>'+lvLab(l)+'</option>';}).join('')+'</select>'
        +'<select class="in" id="a-gender" aria-label="性別"><option value="">性別</option><option value="M"'+(ui.addGender==='M'?' selected':'')+'>男</option><option value="F"'+(ui.addGender==='F'?' selected':'')+'>女</option></select>'
        +'<select class="in" id="a-ref" aria-label="審判">'+['U','L','N'].map(function(v){return '<option value="'+v+'"'+(ui.addRef===v?' selected':'')+'>'+REF_NOTE[v]+'</option>';}).join('')+'</select>'
        +'<select class="in" id="a-cat" aria-label="区分">'+CATS.map(function(v){return '<option value="'+v+'"'+(ui.addCat===v?' selected':'')+'>区分：'+CAT_NOTE[v]+'</option>';}).join('')+'</select>'
        +'<select class="in" id="a-ev" aria-label="種目">'+['any','D','S'].map(function(v){return '<option value="'+v+'"'+(ui.addEv===v?' selected':'')+'>'+(v==='any'?'種目：どちらも':EV_NOTE[v])+'</option>';}).join('')+'</select>'
        +'<button class="btn primary" type="submit">追加</button></form>'
        +'<datalist id="teamlist">'+teams().map(function(t){return '<option value="'+esc(t)+'">';}).join('')+'</datalist>'
        +'<details style="margin-top:10px"><summary>まとめて貼り付けて登録</summary><p class="small muted">1行に1人。「名前,チーム,レベル,性別,審判,種目,区分,固定ペアの相手」の順（レベルは A〜E・初、性別は 男/女、審判は 主審/線審/なし、種目は ダブルス/シングルス/空欄、区分は 小1-2/小3-4/小5-6/中学生/一般（「小4」などの学年でも可。学年のない「小学生」は小5-6になります）。チーム以降は省略可で、審判を省くと「線審のみ」、種目を省くと「どちらも」、区分を省くと「中学生」になります。固定ペアの相手は名前を書くと、その人とダブルスで必ず組みます）。表計算からの貼り付けもそのまま使えます。</p>'
        +'<textarea class="in" id="bulk" placeholder="山田 太郎,東クラブ,B,男,主審&#10;佐藤 花,西ジュニア,C,女,線審,ダブルス"></textarea><div class="acts" style="margin-top:8px"><button type="button" class="btn" data-act="bulk">まとめて登録</button></div></details></section>';
    }
    if(!n)return s+'<p class="empty">参加者がまだいません。</p>';
    var groups={};state.players.forEach(function(p){var t=p.team||'チーム未設定';(groups[t]=groups[t]||[]).push(p);});
    s+='<section class="card plist">';
    Object.keys(groups).sort().forEach(function(t){
      s+='<div class="team-h">'+esc(t)+'（'+groups[t].length+'人）</div>';
      groups[t].forEach(function(p){
        var par=p.partner&&byId[p.partner]?'<span class="badge">固定ペア：'+esc(byId[p.partner].name)+'</span>':'';
        s+='<div class="prow'+(p.active?'':' off')+'"><div class="grow"><span class="pl"><span class="pn">'+esc(p.name)+'</span>'+lvChip(p.level)+'<span class="pt cat c'+catOf(p)+'">'+CAT_NOTE[catOf(p)]+'</span>'+(p.gender?'<span class="pt">'+(p.gender==='M'?'男':'女')+'</span>':'')+((p.ref||'L')!=='L'?'<span class="pt">'+REF_NOTE[p.ref]+'</span>':'')+(p.ev==='D'||p.ev==='S'?'<span class="badge ev">'+EV_NOTE[p.ev]+'</span>':'')+'</span>'+par+'</div>'
          +(canEdit?'<label class="sw"><input type="checkbox" data-act="active" data-id="'+p.id+'"'+(p.active?' checked':'')+'>参加中</label><button type="button" class="btn" data-act="edit" data-id="'+p.id+'">編集</button>':(p.active?'':'<span class="small muted">不参加</span>'))+'</div>';
      });
    });
    return s+'</section>';
  }
  function standings(){
    var st=calcStats(state);
    return state.players.map(function(p){var x=st[p.id];x.p=p;return x;}).sort(function(a,b){
      return b.w-a.w||(b.gf-b.ga)-(a.gf-a.ga)||(b.pf-b.pa)-(a.pf-a.pa)||a.p.name.localeCompare(b.p.name,'ja');
    });
  }
  function viewStats(){
    var rows=standings();
    if(!rows.length)return '<p class="empty">参加者がまだいません。</p>';
    var s='<section class="card"><div class="row" style="margin-bottom:8px"><h2 class="grow">個人成績</h2><button type="button" class="btn" data-act="copy">表をコピー</button></div>'
      +'<p class="small muted" style="margin:0 0 6px">勝敗・得点は点数を入力した試合だけ集計します。「複」「単」はダブルス・シングルスに出た回数です。並びは 勝ち数 → ゲーム得失 → 得失点差 の順です。</p><div class="tw"><table><thead><tr><th class="l">名前</th><th class="l">チーム</th><th>試合</th><th>勝</th><th>敗</th><th>ゲーム</th><th>得点</th><th>得失点差</th><th>複</th><th>単</th><th>休み</th><th>審判</th></tr></thead><tbody>';
    rows.forEach(function(x){
      var d=x.pf-x.pa;
      s+='<tr><td class="l"><span class="pl"><span class="pn">'+esc(x.p.name)+'</span>'+lvChip(x.p.level)+'</span></td><td class="l muted">'+esc(x.p.team||'')+'</td><td class="num">'+x.mp+'</td><td class="num">'+x.w+'</td><td class="num">'+x.l+'</td><td class="num">'+x.gf+'-'+x.ga+'</td><td class="num">'+x.pf+'-'+x.pa+'</td><td class="num">'+(d>0?'+':'')+d+'</td><td class="num">'+x.nd+'</td><td class="num">'+x.ns+'</td><td class="num">'+x.rest+'</td><td class="num">'+x.ref+'</td></tr>';
    });
    s+='</tbody></table></div></section>';
    var tm=calcTeams(state);
    if(tm.length){
      s+='<section class="card"><div class="row" style="margin-bottom:8px"><h2 class="grow">チーム別成績</h2><button type="button" class="btn" data-act="copy-team">表をコピー</button></div>'
        +'<p class="small muted" style="margin:0 0 6px">1試合につき、そのチームの選手がいる側を1回と数えます（同チームのペアは1回）。並びは勝率順です。</p><div class="tw"><table><thead><tr><th class="l">チーム</th><th>人数</th><th>試合</th><th>勝</th><th>敗</th><th>勝率</th><th>ゲーム</th><th>得点</th><th>得失点差</th></tr></thead><tbody>';
      tm.forEach(function(x){
        var d=x.pf-x.pa;
        s+='<tr><td class="l"><b>'+esc(x.team)+'</b></td><td class="num">'+x.n+'</td><td class="num">'+x.mp+'</td><td class="num">'+x.w+'</td><td class="num">'+x.l+'</td><td class="num">'+(x.mp?Math.round(x.w/x.mp*100)+'%':'—')+'</td><td class="num">'+x.gf+'-'+x.ga+'</td><td class="num">'+x.pf+'-'+x.pa+'</td><td class="num">'+(d>0?'+':'')+d+'</td></tr>';
      });
      s+='</tbody></table></div></section>';
    }
    return s;
  }
  function tog(key,title,desc,kind){
    return '<div class="set"><div><b>'+title+'</b><span class="badge">'+kind+'</span><p>'+desc+'</p></div><label class="sw"><input type="checkbox" data-set="'+key+'"'+(state.settings[key]?' checked':'')+' aria-label="'+title+'"></label></div>';
  }
  function fixedRow(title,desc){return '<div class="set"><div><b>'+title+'</b><span class="badge">常時</span><p>'+desc+'</p></div></div>';}
  function sel(key,opts){return '<select class="in" data-set="'+key+'">'+opts.map(function(o){return '<option value="'+o[0]+'"'+(String(state.settings[key])===String(o[0])?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select>';}
  function lvTableHtml(){
    var st=state.settings,t=lvTable(st);
    var s='<section class="card"><h2>レベルの換算（区分ごとの強さ）</h2><p class="small muted" style="margin:6px 0 10px">同じCでも、小学生の学年や中学生・一般で強さが違うため、区分ごとにA〜D・初心者（初）を1〜10の点数に置き換えて組みます。初期値は目安なので、コーチの感覚で直してください。数字が近い人同士が当たりやすくなります（「レベルを考慮」がオンのとき）。</p><div class="tw"><table class="lvt"><thead><tr><th class="l">区分</th>'+LV4.map(function(l){return '<th>'+lvChip(l)+'</th>';}).join('')+'</tr></thead><tbody>';
    CATS.forEach(function(c){
      s+='<tr><th class="l">'+CAT_NOTE[c]+'</th>'+LV4.map(function(l){return '<td><input class="in" type="number" min="1" max="10" inputmode="numeric" data-lt="'+c+'-'+l+'" value="'+t[c][l]+'" aria-label="'+CAT_NOTE[c]+'の'+l+'の点数"></td>';}).join('')+'</tr>';
    });
    s+='</tbody></table></div><div class="row" style="margin-top:8px"><button type="button" class="btn" data-act="lt-reset">初期値に戻す</button></div>';
    s+='<div class="set"><div><b>力の差の印</b><p>対戦する両チームの強さ（上の点数の平均）の差がこれ以上の試合に、対戦表で「⚠差あり」と出します。当日はその試合だけ見直せば済みます。</p></div>'+sel('gapWarn',[['2','2点以上'],['3','3点以上'],['4','4点以上'],['99','出さない']])+'</div>';
    s+=tog('sepCat','小学生と中学生を同じ試合に入れない','対戦相手にもペアにもしません。一般（コーチなど）はどちらとも組みます。人数の都合で避けきれないときだけ混ざります。','切替');
    return s+'</section>';
  }
  function viewSettings(){
    var st=state.settings;
    return '<section class="card"><h2>練習会</h2>'
      +'<div class="set"><div><b>練習会の名前</b></div><input class="in" data-set="name" value="'+esc(state.name)+'" maxlength="30" aria-label="練習会の名前"></div>'
      +'<div class="set"><div><b>コート数</b></div><input class="in" type="number" min="1" max="30" inputmode="numeric" data-set="courts" value="'+st.courts+'" aria-label="コート数"></div>'
      +'<div class="set"><div><b>1ゲームの点数</b><p>スコア記録で、何点でゲーム終了にするかに使います。</p></div><select class="in" data-set="points" aria-label="1ゲームの点数">'+[8,11,15,21,30].map(function(v){return '<option value="'+v+'"'+(+st.points===v?' selected':'')+'>'+v+'点</option>';}).join('')+(([8,11,15,21,30].indexOf(+st.points)<0)?'<option value="'+st.points+'" selected>'+st.points+'点</option>':'')+'</select></div>'
      +(NO_DEUCE[+st.points]?fixedRow('延長（デュース）なし',st.points+'点のゲームは延長なしです。先に'+st.points+'点を取った側の勝ちです。'):tog('deuce','延長（デュース）','オンのとき、'+(+st.points-1)+'対'+(+st.points-1)+'からは2点差がつくまで続けます。'+capOf(Object.assign({},st,{deuce:true}))+'点を先に取った側が勝ちです。（8点・30点は延長なし）','切替'))
      +'<div class="set"><div><b>ゲーム数</b><p>1試合のゲーム数です。スコア記録では、過半数を先に取った側が勝ちです（3ゲームなら2ゲーム先取）。</p></div><input class="in" type="number" min="1" max="5" inputmode="numeric" data-set="games" value="'+st.games+'" aria-label="ゲーム数"></div></section>'
      +'<section class="card"><h2>組み合わせの条件</h2>'
      +fixedRow('休みの回数を揃える','待ち回数が偏らないように配分します。')
      +fixedRow('対戦相手の被りを避ける','同じ相手と続けて当たらないようにします。')
      +tog('avoidTeam','同チーム同士の対戦を避ける','人数の都合で避けきれないときだけ同チーム対戦になります。','切替')
      +tog('avoidPair','ペアの被りを避ける','ダブルスで同じ人と何度も組まないようにします。','切替')
      +tog('useLevel','レベルを考慮','A〜Eをもとに、力の近い対戦にします。','切替')
      +tog('sLevel','シングルスはレベルの近さを優先','オンのとき、シングルスは同じ相手との再戦を少し許してでも、力の近い相手と当たるようにします。オフのときは、まだ当たっていない相手を優先します。','切替')
      +tog('useGender','男女・ミックスを考慮','両サイドの男女構成を揃えます。性別を登録した人だけ対象です。','切替')
      +tog('useRef','審判を休みの人から割り当てる','主審は「主審可」の人から、線審は「審判なし」以外の人から、担当回数が偏らないように選びます。','切替')
      +'<div class="set"><div><b>1コートあたりの線審</b><p>休みの人が足りないコートは空欄になります。</p></div>'+sel('lines',[['0','なし'],['1','1人'],['2','2人']])+'</div>'
      +'<div class="set"><div><b>Eレベルの強さの扱い</b><p>コーチ・社会人（E）を、一般のどのレベルと同じ強さとして組むか。</p></div>'+sel('eAs',[['A','一般A相当'],['B','一般B相当'],['C','一般C相当'],['D','一般D相当']])+'</div>'
      +'<div class="set"><div><b>ダブルスのペアの組み方</b><p>固定ペアは参加者の「編集」で設定します。</p></div>'+sel('pairTeam',[['any','指定なし'],['same','同チームで組む'],['diff','別チームと組む']])+'</div></section>'
      +'<section class="card"><h2>会場で見せる（見る用ページ）</h2>'
      +'<p class="small muted" style="margin:0 0 6px">公開すると、参加者や先生が自分のスマホで「見る用ページ」から最新の対戦表を見られます（ログイン不要・見るだけ）。公開するのは対戦表と点数だけで、レベルや性別は出ません。</p>'
      +'<div class="set"><div><b>公開キー</b><p>日立さくらのGoogleアカウントで作った公開の仕組みの鍵です。他の人に教えないでください。</p></div><input class="in" type="password" autocomplete="off" data-pub="key" value="'+esc(pub.key)+'" aria-label="公開キー"></div>'
      +'<div class="set"><div><b>名前の出し方</b><p>「苗字 名前」とスペースで区切って登録すると、苗字だけを出します。同じチームに同じ苗字がいるときは、名前の1文字目を添えます。スペースのない名前はそのまま出ます。</p></div><select class="in" data-pub="nameMode" aria-label="名前の出し方"><option value="sur"'+(pub.nameMode!=='full'?' selected':'')+'>苗字＋チーム</option><option value="full"'+(pub.nameMode==='full'?' selected':'')+'>登録した名前のまま</option></select></div>'
      +'<div class="set"><div><b>自動で公開</b><p>オンのとき、組み合わせや点数を変えると数秒後に自動で公開します。</p></div><label class="sw"><input type="checkbox" data-pub="auto"'+(pub.auto?' checked':'')+'>切替</label></div>'
      +'<div class="set"><div><b>公開先</b><p>ふだんは変えなくて大丈夫です。</p></div><input class="in" data-pub="url" value="'+esc(pub.url)+'" aria-label="公開先"></div>'
      +'<div class="row"><button type="button" class="btn primary" data-act="pub">いま公開する</button><button type="button" class="btn" data-act="pubqr">見る用・コート係用のQR</button><button type="button" class="btn danger" data-act="pubclear">見る用ページを空にする</button></div>'
      +'<p id="pubst" class="small '+(pubStat.state==='err'?'pub-err':'muted')+'" style="margin:8px 0 0">'+esc(pubStText())+'</p>'
      +'<p class="small muted" style="margin:6px 0 0">練習会が終わったら「見る用ページを空にする」を押してください。</p></section>'
      +lvTableHtml()
      +'<section class="card"><h2>データ</h2><div class="set"><div><b>データの書き出し・読み込み</b><p>データはこの端末のブラウザにだけ保存されます。機種変更や別の端末に移すとき、念のための控えに使います。</p></div><div class="row"><button type="button" class="btn" data-act="backup">書き出す</button><button type="button" class="btn" data-act="restore">読み込む</button><input type="file" id="restore-file" accept=".json,application/json" hidden></div></div><div class="set"><div><b>対戦をすべて消す</b><p>名簿は残し、ラウンドと点数だけ消します。</p></div><button type="button" class="btn danger" data-act="reset-rounds">対戦を消す</button></div>'
      +'<div class="set"><div><b>名簿も含めてすべて消す</b><p>次の練習会を一から始めるときに使います。</p></div><button type="button" class="btn danger" data-act="reset-all">すべて消す</button></div></section>';
  }
  function sideName(ids){return ids.map(function(id){return byId[id]?esc(byId[id].name):'—';}).join('・');}
  function pname(id){return byId[id]?esc(byId[id].name):'—';}
  function sheetLabel(m){
    if(!m.sheet||!sheetToScores(m,state.settings).length)return 'スコアをつける';
    return sheetState(m,state.settings).done?'ゲームの流れを見る':'スコアの続き';
  }
  function sheetMatch(){return state.rounds[ui.modal.r].matches[ui.modal.m];}
  function curGame(mt){var g=mt.sheet.g;return g[g.length-1];}
  function sheetHtml(m){
    var mt=state.rounds[m.r].matches[m.m],st=state.settings,ss=sheetState(mt,st),gi=mt.sheet.g.length-1,g=curGame(mt),r=ss.res[gi];
    var head='<div class="sc-top"><button type="button" class="btn" data-act="sheet-close">閉じる</button><div class="sc-title">第'+(m.r+1)+'ラウンド コート'+(m.m+1)+'<b>第'+(gi+1)+'ゲーム</b><span>'+st.points+'点'+(deuceOn(st)?'・延長あり':'')+'</span></div>'
      +'<button type="button" class="btn" data-act="sheet-view" data-v="'+(m.view==='flow'?'score':'flow')+'">'+(m.view==='flow'?'記録に戻る':'流れ')+'</button></div>';
    if(m.view==='flow')return head+flowHtml(mt);
    var L=m.swap?'b':'a',R=m.swap?'a':'b';
    if(!g.set){
      var dbl=mt.a.length===2,f=g.first||'a',rv=f==='a'?'b':'a';
      var opt=function(side,act,val){return mt[side].map(function(id){return '<button type="button" class="chip'+(val===id?' on':'')+'" data-act="'+act+'" data-id="'+id+'">'+pname(id)+'</button>';}).join('');};
      return head+'<div class="sc-setup"><h3>第'+(gi+1)+'ゲームの準備</h3>'
        +'<p class="small muted">'+(gi>0?'前のゲームに勝った側が最初にサーブします。':'じゃんけん等で決めた、最初にサーブする側を選んでください。')+'</p>'
        +'<div class="lab">最初にサーブする側</div><div class="row">'+['a','b'].map(function(sd){return '<button type="button" class="chip big'+(f===sd?' on':'')+'" data-act="set-first" data-v="'+sd+'">'+sideName(mt[sd])+'</button>';}).join('')+'</div>'
        +(dbl?'<div class="lab">サーブする人</div><div class="row">'+opt(f,'set-srv',f==='a'?g.ra:g.rb)+'</div><div class="lab">レシーブする人</div><div class="row">'+opt(rv,'set-rcv',rv==='a'?g.ra:g.rb)+'</div>':'')
        +'<button type="button" class="btn primary big" data-act="game-start">第'+(gi+1)+'ゲーム開始</button>'
        +(gi>0?'<button type="button" class="btn" data-act="pt-undo">前のゲームの最後の1点を取り消す</button>':'')+'</div>';
    }
    var panel=function(sd){
      var sc=sd==='a'?r.sa:r.sb,serving=!r.over&&r.srv===sd;
      return '<button type="button" class="sc-side'+(serving?' srv':'')+(r.over===sd?' won':'')+'" data-act="pt" data-w="'+sd+'"'+(r.over?' disabled':'')+'>'
        +'<span class="sc-names">'+sideName(mt[sd])+'</span><span class="sc-num">'+sc+'</span>'
        +'<span class="sc-badge">'+(r.over===sd?'ゲーム獲得':serving?'サーブ（'+(r.court==='R'?'右':'左')+'）':'')+'</span></button>';
    };
    var tally='<div class="sc-tally">ゲーム <b>'+(L==='a'?ss.wa:ss.wb)+' - '+(L==='a'?ss.wb:ss.wa)+'</b></div>';
    var info=r.over?'':'<div class="sc-info">サーブ <b>'+pname(r.server)+'</b>（'+(r.court==='R'?'右':'左')+'から）→ レシーブ <b>'+pname(r.receiver)+'</b></div>';
    var last=r.seq.slice(-12).map(function(x){return '<span class="dot d'+(x.w===L?'L':'R')+'">'+(x.w==='a'?x.sa:x.sb)+'</span>';}).join('');
    var endBox='';
    if(r.over){
      endBox='<div class="sc-end"><b>第'+(gi+1)+'ゲーム '+sideName(mt[r.over])+' の勝ち（'+r.sa+'-'+r.sb+'）</b>';
      if(ss.done)endBox+='<p>試合終了です（ゲーム '+ss.wa+'-'+ss.wb+'）。結果は対戦表と成績に反映しました。</p><div class="row"><button type="button" class="btn primary" data-act="sheet-view" data-v="flow">ゲームの流れを見る</button>'+(mt.sheet.g.length<(+st.games||3)?'<button type="button" class="btn" data-act="game-next">第'+(gi+2)+'ゲームも行う</button>':'')+'</div>';
      else endBox+='<div class="row"><button type="button" class="btn primary" data-act="game-next">第'+(gi+2)+'ゲームへ</button></div>';
      endBox+='</div>';
    }
    return head+tally+'<div class="sc-board">'+panel(L)+panel(R)+'</div>'+info+endBox
      +'<div class="sc-last" aria-label="直近の得点">'+last+'</div>'
      +'<div class="sc-acts"><button type="button" class="btn" data-act="pt-undo"'+(r.seq.length||gi>0?'':' disabled')+'>1点取り消す</button><button type="button" class="btn" data-act="sheet-swap">左右を入れ替える</button></div>';
  }
  function chartSvg(r,mt){
    var n=r.seq.length;if(!n)return '';
    var mx=Math.max(r.sa,r.sb,1),W=Math.max(300,n*12+40),H=150,px=function(i){return 30+i*(W-40)/n;},py=function(v){return H-20-v*(H-34)/mx;};
    var pa='30,'+py(0),pb='30,'+py(0);
    r.seq.forEach(function(x,i){pa+=' '+px(i+1).toFixed(1)+','+py(x.sa).toFixed(1);pb+=' '+px(i+1).toFixed(1)+','+py(x.sb).toFixed(1);});
    var grid='';for(var v=0;v<=mx;v+=(mx>16?5:mx>8?2:1)){grid+='<line x1="30" x2="'+(W-10)+'" y1="'+py(v)+'" y2="'+py(v)+'" class="gl"/><text x="24" y="'+(py(v)+4)+'" class="gt" text-anchor="end">'+v+'</text>';}
    return '<div class="tw"><svg class="flow" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="得点の推移">'+grid
      +'<polyline points="'+pa+'" class="la"/><polyline points="'+pb+'" class="lb"/>'
      +'<text x="'+(W-8)+'" y="'+(py(r.sa)-6)+'" class="ga" text-anchor="end">'+r.sa+'</text><text x="'+(W-8)+'" y="'+(py(r.sb)+14)+'" class="gb" text-anchor="end">'+r.sb+'</text></svg></div>';
  }
  function flowHtml(mt){
    var st=state.settings,ss=sheetState(mt,st),s='<div class="flowwrap">'+(ss.res.some(function(r){return r.seq.length;})?'<button type="button" class="btn primary" data-act="flow-share">画像にして送る（LINEなど）</button>':'')+'<div class="legend"><span class="ka">■ '+sideName(mt.a)+'</span><span class="kb">■ '+sideName(mt.b)+'</span></div>';
    if(!ss.res.some(function(r){return r.seq.length;}))return s+'<p class="empty">まだ得点の記録がありません。</p></div>';
    ss.res.forEach(function(r,gi){
      if(!r.seq.length)return;
      var k=runStats(r.seq);
      s+='<section class="fgame"><h3>第'+(gi+1)+'ゲーム　'+r.sa+' - '+r.sb+(r.over?'　<span class="muted small">'+sideName(mt[r.over])+'の勝ち</span>':'　<span class="muted small">途中</span>')+'</h3>'
        +'<p class="small muted">最大連続得点　'+sideName(mt.a)+' '+k.run.a+'点／'+sideName(mt.b)+' '+k.run.b+'点　・同点 '+k.ties+'回　・逆転 '+k.changes+'回</p>'
        +chartSvg(r,mt);
      var row=function(sd){
        var c='<tr><th class="l">'+sideName(mt[sd])+'</th><td class="z'+(mt.sheet.g[gi].first===sd||(!mt.sheet.g[gi].first&&sd==='a')?' sv':'')+'">0</td>';
        r.seq.forEach(function(x){c+='<td class="'+(x.srv===sd?'sv':'')+'">'+(x.w===sd?(sd==='a'?x.sa:x.sb):'')+'</td>';});
        return c+'</tr>';
      };
      s+='<div class="tw"><table class="fg"><tbody>'+row('a')+row('b')+'</tbody></table></div>';
    });
    return s+'<p class="small muted">表の色付きのマスはサーブ側です。</p></div>';
  }
  function plain(ids){return ids.map(function(id){return byId[id]?byId[id].name:'—';}).join('・');}
  function flowCanvas(mt,ri,mi){
    var st=state.settings,ss=sheetState(mt,st),games=ss.res.filter(function(r){return r.seq.length;});
    var W=1080,M=40,F='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Yu Gothic","Meiryo",sans-serif';
    var CA='#0d6b4c',CB='#c2650a',INK='#16241d',MUT='#5d6f66',LINE='#d5ddd7',SOFT='#dcefe6';
    var PER=24,CW=36,NW=W-2*M-PER*CW,CH=300;
    var gH=function(r){return 60+40+CH+30+Math.ceil((r.seq.length+1)/PER)*(2*40+14)+30;};
    var H=200;games.forEach(function(r){H+=gH(r);});H+=60;
    var cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d');
    c.fillStyle='#ffffff';c.fillRect(0,0,W,H);c.textBaseline='alphabetic';
    var txt=function(t,x,y,size,col,wt,al){c.font=(wt||400)+' '+size+'px '+F;c.fillStyle=col||INK;c.textAlign=al||'left';c.fillText(t,x,y);};
    var fit=function(t,max,size,wt){c.font=(wt||400)+' '+size+'px '+F;while(t.length>1&&c.measureText(t).width>max)t=t.slice(0,-2)+'…';return t;};
    txt(state.name+'　第'+(ri+1)+'ラウンド　コート'+(mi+1),M,60,26,MUT);
    var na=plain(mt.a),nb=plain(mt.b);
    txt(fit(na,W/2-M-80,40,700),M,120,40,CA,700);
    txt(ss.wa+' - '+ss.wb,W/2,120,44,INK,700,'center');
    txt(fit(nb,W/2-M-80,40,700),W-M,120,40,CB,700,'right');
    txt(st.points+'点'+(deuceOn(st)?'・延長あり':'')+'　'+games.map(function(r){return r.sa+'-'+r.sb;}).join('　'),W/2,165,26,MUT,400,'center');
    var y=200;
    games.forEach(function(r,gi){
      c.fillStyle=LINE;c.fillRect(M,y,W-2*M,2);
      var k=runStats(r.seq);
      txt('第'+(gi+1)+'ゲーム　'+r.sa+' - '+r.sb+(r.over?'　'+plain(mt[r.over])+'の勝ち':'　途中'),M,y+48,32,INK,700);
      var xx=M,seg=function(t,col,wt){c.font=(wt||400)+' 24px '+F;c.fillStyle=col;c.textAlign='left';c.fillText(t,xx,y+88);xx+=c.measureText(t).width;};
      seg('最大連続得点 ',MUT);seg(k.run.a+'点',CA,700);seg('／',MUT);seg(k.run.b+'点',CB,700);seg('　同点 '+k.ties+'回　逆転 '+k.changes+'回',MUT);
      var top=y+110,bot=top+CH-30,left=M+40,right=W-M-50,n=r.seq.length,mx=Math.max(r.sa,r.sb,1);
      var px=function(i){return left+i*(right-left)/n;},py=function(v){return bot-v*(bot-top)/mx;};
      var step=mx>16?5:mx>8?2:1;
      for(var v=0;v<=mx;v+=step){c.strokeStyle=LINE;c.lineWidth=1;c.beginPath();c.moveTo(left,py(v));c.lineTo(right,py(v));c.stroke();txt(String(v),left-10,py(v)+8,20,MUT,400,'right');}
      [['a',CA],['b',CB]].forEach(function(sd){
        c.strokeStyle=sd[1];c.lineWidth=5;c.lineJoin='round';c.beginPath();c.moveTo(px(0),py(0));
        r.seq.forEach(function(x,i){c.lineTo(px(i+1),py(sd[0]==='a'?x.sa:x.sb));});c.stroke();
      });
      var ea=py(r.sa),eb=py(r.sb);if(Math.abs(ea-eb)<26){if(r.sa>=r.sb)eb=ea+26;else ea=eb+26;}
      txt(String(r.sa),right+8,ea+8,26,CA,700);txt(String(r.sb),right+8,eb+8,26,CB,700);
      var gy=top+CH;
      var cells=[{a:'0',b:'0',srv:(mt.sheet.g[ss.res.indexOf(r)].first||'a')}].concat(r.seq.map(function(x){return {a:x.w==='a'?String(x.sa):'',b:x.w==='b'?String(x.sb):'',srv:x.srv};}));
      for(var s=0;s<cells.length;s+=PER){
        var chunk=cells.slice(s,s+PER);
        [['a',na,CA],['b',nb,CB]].forEach(function(row,ri2){
          var yy=gy+ri2*40;
          txt(fit(row[1],NW-12,22,700),M,yy+28,22,row[2],700);
          chunk.forEach(function(cl,ci){
            var x=M+NW+ci*CW;
            if(cl.srv===row[0]){c.fillStyle=SOFT;c.fillRect(x,yy,CW,40);}
            c.strokeStyle=LINE;c.lineWidth=1;c.strokeRect(x+0.5,yy+0.5,CW,40);
            if(cl[row[0]])txt(cl[row[0]],x+CW/2,yy+29,22,INK,700,'center');
          });
        });
        gy+=2*40+14;
      }
      y+=gH(r);
    });
    txt('色付きのマスはサーブ側　／　練習会 組み合わせ表',W/2,H-24,20,MUT,400,'center');
    return cv;
  }
  function saveBlob(blob,fn){
    var url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=fn;document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(url);},4000);
    flash='画像を保存しました。写真やファイルからLINEに送れます。';
  }
  function setWake(on){
    try{
      if(on&&!wakeLock&&navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){wakeLock=l;},function(){});
      if(!on&&wakeLock){wakeLock.release();wakeLock=null;}
    }catch(e){}
  }
  function modalHtml(){
    var m=ui.modal;if(!m)return '';
    if(m.type==='sheet')return '<div class="ov fullov"><div class="dlg full" role="dialog" aria-modal="true" aria-label="スコア記録">'+sheetHtml(m)+'</div></div>';
    var s='<div class="ov" data-act="ov"><div class="dlg" role="dialog" aria-modal="true">';
    if(m.type==='confirm'){
      s+='<h3>'+esc(m.title)+'</h3><p style="margin:0">'+esc(m.msg)+'</p><div class="acts"><button type="button" class="btn" data-act="close">やめる</button><button type="button" class="btn primary" data-act="ok">'+esc(m.ok||'実行する')+'</button></div>';
    }else if(m.type==='share'){
      s+='<h3>このアプリを他の人に教える</h3><div class="qr" id="qr" aria-label="アプリのQRコード"></div>'
        +'<input class="in" readonly value="'+esc(SHARE_URL)+'" aria-label="アプリのURL">'
        +'<div class="acts"><a class="btn" href="https://line.me/R/share?text='+encodeURIComponent('バドミントン練習会の組み合わせアプリ\n'+SHARE_URL)+'" target="_blank" rel="noopener">LINEで送る</a><button type="button" class="btn primary" data-act="copy-url">URLをコピー</button></div>'
        +'<p class="small muted" style="margin:0">送るのはアプリだけです。名簿や対戦表はこの端末にだけ保存され、相手には送られません。対戦表を伝えるときは、各ラウンドの「送る」か「印刷」を使ってください。</p>'
        +'<div class="acts"><button type="button" class="btn" data-act="close">閉じる</button></div>';
    }else if(m.type==='pubqr'){
      s+='<h3>見る用ページ</h3><div class="qr" id="qr" aria-label="見る用ページのQRコード"></div>'
        +'<input class="in" readonly value="'+esc(VIEW_URL)+'" aria-label="見る用ページのURL">'
        +'<div class="acts"><a class="btn" href="https://line.me/R/share?text='+encodeURIComponent((state.name||'練習会')+' 対戦表（見るだけ）\n'+VIEW_URL)+'" target="_blank" rel="noopener">LINEで送る</a><button type="button" class="btn" data-act="copy-view">URLをコピー</button><button type="button" class="btn primary" data-act="print-view">会場に貼る紙を印刷</button></div>'
        +'<p class="small muted" style="margin:0">QRを読むと、最新の対戦表が見られます。LINEの中で開いても表示されます。</p>'
        +'<h3 style="margin-top:18px">コート係用（スコアを入れる）</h3><div class="qr" id="qr2" aria-label="コート係用ページのQRコード"></div>'
        +'<div class="acts"><button type="button" class="btn" data-act="copy-ref">URLをコピー</button><button type="button" class="btn primary" data-act="print-ref">コート係用の紙を印刷</button><button type="button" class="btn danger" data-act="ref-new">合言葉を作り直す</button></div>'
        +'<p class="small muted" style="margin:0">コート係の大人にだけ渡してください。届いたスコアは「対戦表」の上に出るので、確かめてから「反映」を押します。使う前に一度「いまの対戦表を公開」を押してください。</p>'
        +'<div class="acts"><button type="button" class="btn" data-act="close">閉じる</button></div>';
    }else if(m.type==='print'){
      s+='<h3>印刷</h3><p class="small muted" style="margin:0">A4に収まる形で印刷用の画面を開きます。開いた画面の「印刷する」を押してください。</p>'
        +'<label class="sw"><input type="checkbox" id="pr-r" checked>対戦表（全ラウンド）</label>'
        +'<label class="sw"><input type="checkbox" id="pr-s" checked>個人成績・チーム別成績</label>'
        +'<label class="sw"><input type="checkbox" id="pr-q">アプリのQRコード（他の指導者に配るとき）</label>'
        +'<div class="acts"><button type="button" class="btn" data-act="close">やめる</button><button type="button" class="btn primary" data-act="print-go">印刷用の画面を開く</button></div>';
    }else if(m.type==='text'){
      s+='<h3>'+esc(m.title)+'</h3><textarea class="in" readonly>'+esc(m.text)+'</textarea><div class="acts"><button type="button" class="btn primary" data-act="close">閉じる</button></div>';
    }else if(m.type==='score'){
      var mt=state.rounds[m.r].matches[m.m],st=state.settings;
      var nm=function(ids){return ids.map(function(id){return byId[id]?esc(byId[id].name):'—';}).join('・');};
      s+='<h3>第'+(m.r+1)+'ラウンド コート'+(m.m+1)+' の点数</h3><div class="vs"><span></span><span>'+nm(mt.a)+'</span><span></span><span>'+nm(mt.b)+'</span></div>';
      for(var g=0;g<st.games;g++){
        var sc=(mt.scores||[])[g]||[null,null];
        s+='<div class="game"><span class="small">第'+(g+1)+'ゲーム</span><input class="in" id="g'+g+'a" type="number" min="0" max="99" inputmode="numeric" value="'+(sc[0]==null?'':sc[0])+'" aria-label="第'+(g+1)+'ゲーム 左の点数"><span class="muted">-</span><input class="in" id="g'+g+'b" type="number" min="0" max="99" inputmode="numeric" value="'+(sc[1]==null?'':sc[1])+'" aria-label="第'+(g+1)+'ゲーム 右の点数"></div>';
      }
      if(mt.sheet&&sheetToScores(mt,st).length)s+='<p class="note" style="margin:0">この試合には1点ずつの記録があります。ここで保存すると、その記録（ゲームの流れ）は消えます。</p>';
      s+='<p class="small muted" style="margin:0">'+st.points+'点 × '+st.games+'ゲーム。行わなかったゲームは空欄のままにします。</p><div class="acts"><button type="button" class="btn" data-act="close">やめる</button><button type="button" class="btn primary" data-act="score-save">保存</button></div>';
    }else if(m.type==='edit'){
      var p=byId[m.id];
      var cands=state.players.filter(function(q){return q.id!==p.id&&(!q.partner||q.partner===p.id);});
      s+='<h3>参加者の編集</h3><label class="f">名前<input class="in" id="e-name" maxlength="20" value="'+esc(p.name)+'"></label>'
        +'<label class="f">チーム<input class="in" id="e-team" maxlength="20" list="teamlist2" value="'+esc(p.team||'')+'"></label><datalist id="teamlist2">'+teams().map(function(t){return '<option value="'+esc(t)+'">';}).join('')+'</datalist>'
        +'<div class="grow2"><label class="f">レベル<select class="in" id="e-level">'+LEVELS.map(function(l){return '<option value="'+l+'"'+(p.level===l?' selected':'')+'>'+lvLab(l)+'　'+LEVEL_NOTE[l]+'</option>';}).join('')+'</select></label>'
        +'<label class="f">性別<select class="in" id="e-gender"><option value="">未設定</option><option value="M"'+(p.gender==='M'?' selected':'')+'>男</option><option value="F"'+(p.gender==='F'?' selected':'')+'>女</option></select></label></div>'
        +'<label class="f">区分<select class="in" id="e-cat">'+CATS.map(function(v){return '<option value="'+v+'"'+(catOf(p)===v?' selected':'')+'>'+CAT_NOTE[v]+'</option>';}).join('')+'</select></label>'
        +'<label class="f">種目<select class="in" id="e-ev">'+['any','D','S'].map(function(v){return '<option value="'+v+'"'+((p.ev||'any')===v?' selected':'')+'>'+EV_NOTE[v]+'</option>';}).join('')+'</select></label>'
        +'<label class="f">審判<select class="in" id="e-ref">'+['U','L','N'].map(function(v){return '<option value="'+v+'"'+((p.ref||'L')===v?' selected':'')+'>'+REF_NOTE[v]+'</option>';}).join('')+'</select></label>'
        +'<label class="f">固定ペア（ダブルスで常に組む相手）<select class="in" id="e-partner"><option value="">なし</option>'+cands.map(function(q){return '<option value="'+q.id+'"'+(p.partner===q.id?' selected':'')+'>'+esc(q.name)+(q.team?'（'+esc(q.team)+'）':'')+'</option>';}).join('')+'</select></label>'
        +'<div class="acts"><button type="button" class="btn danger" data-act="edit-del">削除</button><span class="grow"></span><button type="button" class="btn" data-act="close">やめる</button><button type="button" class="btn primary" data-act="edit-save">保存</button></div>';
    }
    return s+'</div></div>';
  }
  function barHtml(){
    return saveErr?'<div class="bar warn" id="bar">この端末に保存できませんでした。ブラウザのプライベートモードをやめるか、空き容量を確認してください。</div>':'';
  }
  function renderBar(){var b=document.getElementById('barwrap');if(b)b.innerHTML=barHtml();}
  function render(){
    index();
    var st=state.settings,tabs=[['rounds','対戦表'],['players','参加者'],['stats','成績']];
    if(canEdit)tabs.push(['settings','設定']);
    if(ui.tab==='settings'&&!canEdit)ui.tab='rounds';
    var body=ui.tab==='players'?viewPlayers():ui.tab==='stats'?viewStats():ui.tab==='settings'?viewSettings():viewRounds();
    root.innerHTML='<div class="top"><div class="wrap"><div class="head"><div><h1>'+esc(state.name)+'</h1><div class="meta"><span>'+st.points+'点 × '+st.games+'ゲーム</span><span>'+st.courts+'コート</span><span>'+(state.rounds.length?'第'+(curIdx()+1)+'ラウンド進行中（全'+state.rounds.length+'）':'開始前')+'</span>'+(state.updated?'<span>最終更新 '+hm(state.updated)+'</span>':'')+'</div></div><div class="hbtns"><div class="row"><button type="button" class="hb" data-act="share">共有</button><button type="button" class="hb" data-act="print">印刷</button></div></div></div>'
      +'<nav class="tabs">'+tabs.map(function(t){return '<button type="button" data-act="tab" data-v="'+t[0]+'" class="'+(ui.tab===t[0]?'on':'')+'">'+t[1]+'</button>';}).join('')+'</nav></div></div>'
      +'<div class="wrap"><main>'+(flash?'<div class="note">'+esc(flash)+'</div>':'')+body+'</main></div><div id="barwrap">'+barHtml()+'</div>'+modalHtml();
  }
  function confirmDo(title,msg,ok,fn){ui.modal={type:'confirm',title:title,msg:msg,ok:ok,fn:fn};render();}
  function newId(){state.seq=(state.seq||0)+1;return 'p'+state.seq;}
  function avgBase(){
    if(!state.rounds.length)return 0;
    var H=calcHistory(state.rounds),act=state.players.filter(function(p){return p.active;}),s=0;
    if(!act.length)return 0;
    act.forEach(function(p){s+=(H.rest[p.id]||0)+(p.base||0);});
    return Math.round(s/act.length);
  }
  function addPlayer(name,team,level,gender,ref,ev,cat){
    name=(name||'').trim();if(!name)return false;
    if(state.players.length>=MAX_PLAYERS){flash='登録できるのは'+MAX_PLAYERS+'人までです。';return false;}
    state.players.push({id:newId(),name:name.slice(0,20),team:(team||'').trim().slice(0,20),level:LEVELS.indexOf(level)>=0?level:'C',gender:gender==='M'||gender==='F'?gender:'',ref:REF_NOTE[ref]?ref:'L',ev:ev==='D'||ev==='S'?ev:'any',cat:normCat(cat),active:true,partner:'',base:avgBase()});
    return true;
  }
  function linkPartners(pend){
    var key=function(n){return String(n||'').replace(/[\s\u3000]+/g,'');},ok=0,ng=[],seen={};
    pend.forEach(function(x){
      var p=x[0],want=key(x[1]);if(!want||key(p.name)===want)return;
      var all=state.players.filter(function(q){return q.id!==p.id;});
      var hit=all.filter(function(q){return key(q.name)===want;});
      if(hit.length>1)hit=hit.filter(function(q){return q.team===p.team;});
      if(!hit.length){hit=all.filter(function(q){return q.team===p.team&&key(surOf(q.name))===want;});}
      var q=hit.length===1?hit[0]:null;
      if(q&&p.partner===q.id){return;}
      if(!q||(p.partner&&p.partner!==q.id)||(q.partner&&q.partner!==p.id)){if(!seen[p.id]){ng.push(p.name);seen[p.id]=1;}return;}
      p.partner=q.id;q.partner=p.id;ok++;
    });
    return {ok:ok,ng:ng};
  }
  function inHistory(id){return state.rounds.some(function(r){return r.rest.indexOf(id)>=0||r.matches.some(function(m){return m.a.indexOf(id)>=0||m.b.indexOf(id)>=0;});});}
  function doGen(replace){
    var base=replace?state.rounds.slice(0,-1):state.rounds.slice(),n=replace?1:ui.batch,made=[],clash=0,i;
    for(i=0;i<n;i++){
      var res=generateRound(state,ui.mode,base.concat(made),null,{ignorePref:ui.ignorePref});
      if(res.error){genMsg=res.error;render();return;}
      var rd={mode:res.mode,matches:res.matches,rest:res.rest};
      assignRefs(state,rd,base.concat(made));clash+=res.clash;made.push(rd);
    }
    var oldLen=state.rounds.length,c=curIdx();
    state.rounds=base.concat(made);
    state.cur=(!replace&&(oldLen===0||c>=oldLen-1))?oldLen:Math.min(c,state.rounds.length-1);
    genMsg=clash?'同チーム同士の対戦が'+clash+'試合あります（人数の都合で避けきれませんでした）。':'';
    ui.pick=null;ui.ignorePref=false;commit();
  }
  function swapIn(r,x,y){
    var seen=function(arr){for(var i=0;i<arr.length;i++){if(arr[i]===x)arr[i]=y;else if(arr[i]===y)arr[i]=x;}};
    r.matches.forEach(function(m){seen(m.a);seen(m.b);if(m.lines)seen(m.lines);if(m.ump===x)m.ump=y;else if(m.ump===y)m.ump=x;});seen(r.rest);
  }
  function printQr(text,h1,lead,foot,title){
    var q='';if(window.QRCode){var d=document.createElement('div');try{new QRCode(d,{text:text,width:600,height:600,colorDark:'#000000',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});var c=d.querySelector('canvas');q=c?c.toDataURL('image/png'):'';}catch(e){}}
    var css='@page{size:A4;margin:15mm}body{font-family:"Hiragino Sans","Noto Sans JP","Yu Gothic","Meiryo",sans-serif;text-align:center;color:#000}h1{font-size:30pt;margin:10mm 0 4mm}p{font-size:16pt;margin:3mm 0}img{width:120mm;height:120mm;margin:8mm auto;display:block}small{font-size:10pt;word-break:break-all}.bar{padding:8px}.bar button{font-size:14pt;padding:8px 20px}@media print{.bar{display:none}}';
    var html='<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>'+esc(title)+'</title><style>'+css+'</style></head><body><div class="bar"><button onclick="window.print()">印刷する</button></div><h1>'+esc(h1)+'</h1><p>'+esc(lead)+'</p>'+(q?'<img src="'+q+'" alt="QRコード">':'')+'<p>'+esc(foot)+'</p>'+(text.indexOf('#k=')<0?'<small>'+esc(text)+'</small>':'')+'</body></html>';
    var url=URL.createObjectURL(new Blob([html],{type:'text/html'}));var w=null;try{w=window.open(url,'_blank');}catch(e){}
    if(!w){var a=document.createElement('a');a.href=url;a.download=title+'.html';document.body.appendChild(a);a.click();a.remove();flash='印刷用のファイルを保存しました。';render();}
  }
  function copyText(t,ok,title){
    var fb=function(){ui.modal={type:'text',title:title+'（長押しでコピーできます）',text:t};render();};
    try{navigator.clipboard.writeText(t).then(function(){flash=ok;render();},fb);}catch(e){fb();}
  }
  function nm(id){return byId[id]?byId[id].name:'—';}
  function resText(m){
    var r=matchRes(m);if(!r.any)return '';
    return ' '+r.ga+'-'+r.gb+'（'+m.scores.filter(function(g){return g&&g[0]!=null&&g[1]!=null;}).map(function(g){return g[0]+'-'+g[1];}).join(', ')+'）';
  }
  function roundText(ri){
    var r=state.rounds[ri],t=['【'+state.name+'】第'+(ri+1)+'ラウンド（'+(MODE_NOTE[r.mode]||'')+'）'];
    r.matches.forEach(function(m,mi){
      var line=(mi+1)+'コート'+(m.a.length===1?'（単）':'（複）')+' '+m.a.map(nm).join('・')+' vs '+m.b.map(nm).join('・')+resText(m);
      if(m.ump)line+=' ／主審 '+nm(m.ump);
      if(m.lines&&m.lines.length)line+=' ／線審 '+m.lines.map(nm).join('・');
      t.push(line);
    });
    if(r.rest.length)t.push('休み：'+r.rest.map(nm).join('、'));
    return t.join('\n');
  }
  function qrData(){
    if(!window.QRCode)return '';
    var d=document.createElement('div');
    try{new QRCode(d,{text:SHARE_URL,width:220,height:220,colorDark:'#000000',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});var c=d.querySelector('canvas');return c?c.toDataURL('image/png'):'';}catch(e){return '';}
  }
  function printDoc(o){
    var st=state.settings,b=[];
    var who=function(ids){return ids.map(function(id){var p=byId[id];return p?esc(p.name)+(p.team?'<small>'+esc(p.team)+'</small>':''):'—';}).join('<br>');};
    b.push('<header><h1>'+esc(state.name)+'</h1><p>'+st.points+'点 × '+st.games+'ゲーム　'+st.courts+'コート　参加 '+state.players.filter(function(p){return p.active;}).length+'人　'+new Date().toLocaleString('ja-JP',{year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})+' 時点</p></header>');
    if(o.q){var q=qrData();if(q)b.push('<div class="qr"><img src="'+q+'" alt="QRコード"><p>練習会の組み合わせアプリ<br><span>'+esc(SHARE_URL)+'</span></p></div>');}
    if(o.r)state.rounds.forEach(function(r,ri){
      var h='<section class="rd"><h2>第'+(ri+1)+'ラウンド <span>'+(MODE_NOTE[r.mode]||'')+'</span></h2><table><thead><tr><th>コート</th><th>種目</th><th class="l">ペア／選手</th><th>結果</th><th class="l">ペア／選手</th><th class="l">審判</th></tr></thead><tbody>';
      r.matches.forEach(function(m,mi){
        var res=matchRes(m),sc=res.any?'<b>'+res.ga+'-'+res.gb+'</b><small>'+m.scores.filter(function(g){return g&&g[0]!=null&&g[1]!=null;}).map(function(g){return g[0]+'-'+g[1];}).join(' ')+'</small>':'<span class="blank">　－　</span>';
        var rf=(m.ump?'主審 '+esc(nm(m.ump)):'')+(m.lines&&m.lines.length?(m.ump?'<br>':'')+'線審 '+m.lines.map(function(id){return esc(nm(id));}).join('・'):'');
        h+='<tr><td class="c">'+(mi+1)+'</td><td class="c">'+(m.a.length===1?'単':'複')+'</td><td class="l'+(res.w==='a'?' w':'')+'">'+who(m.a)+'</td><td class="c sc">'+sc+'</td><td class="l'+(res.w==='b'?' w':'')+'">'+who(m.b)+'</td><td class="l rf">'+rf+'</td></tr>';
      });
      h+='</tbody></table>'+(r.rest.length?'<p class="rest">休み：'+r.rest.map(function(id){return esc(nm(id));}).join('、')+'</p>':'')+'</section>';
      b.push(h);
    });
    if(o.s){
      var h='<section class="st"><h2>個人成績</h2><table><thead><tr><th class="l">名前</th><th class="l">チーム</th><th>試合</th><th>勝</th><th>敗</th><th>ゲーム</th><th>得点</th><th>差</th><th>複</th><th>単</th><th>休</th><th>審判</th></tr></thead><tbody>';
      standings().forEach(function(x){var d=x.pf-x.pa;h+='<tr><td class="l">'+esc(x.p.name)+'</td><td class="l">'+esc(x.p.team||'')+'</td><td>'+x.mp+'</td><td>'+x.w+'</td><td>'+x.l+'</td><td>'+x.gf+'-'+x.ga+'</td><td>'+x.pf+'-'+x.pa+'</td><td>'+(d>0?'+':'')+d+'</td><td>'+x.nd+'</td><td>'+x.ns+'</td><td>'+x.rest+'</td><td>'+x.ref+'</td></tr>';});
      h+='</tbody></table>';
      var tm=calcTeams(state);
      if(tm.length){h+='<h2>チーム別成績</h2><table><thead><tr><th class="l">チーム</th><th>人数</th><th>試合</th><th>勝</th><th>敗</th><th>勝率</th><th>ゲーム</th><th>得点</th><th>差</th></tr></thead><tbody>';
        tm.forEach(function(x){var d=x.pf-x.pa;h+='<tr><td class="l">'+esc(x.team)+'</td><td>'+x.n+'</td><td>'+x.mp+'</td><td>'+x.w+'</td><td>'+x.l+'</td><td>'+(x.mp?Math.round(x.w/x.mp*100)+'%':'—')+'</td><td>'+x.gf+'-'+x.ga+'</td><td>'+x.pf+'-'+x.pa+'</td><td>'+(d>0?'+':'')+d+'</td></tr>';});
        h+='</tbody></table>';}
      b.push(h+'</section>');
    }
    var css='@page{size:A4;margin:12mm}*{box-sizing:border-box}body{font-family:"Hiragino Sans","Noto Sans JP","Yu Gothic","Meiryo",sans-serif;color:#000;margin:0 auto;max-width:190mm;padding:12px;font-size:10.5pt}'
      +'header h1{font-size:16pt;margin:0}header p{margin:2px 0 8px;font-size:9pt;color:#333}'
      +'.qr{display:flex;align-items:center;gap:12px;border:1px solid #999;padding:8px;margin:0 0 10px;break-inside:avoid}.qr img{width:30mm;height:30mm}.qr p{margin:0;font-size:11pt;font-weight:700}.qr span{font-size:8pt;font-weight:400;word-break:break-all}'
      +'h2{font-size:12pt;margin:12px 0 4px;border-bottom:2px solid #000;padding-bottom:2px}h2 span{font-size:9pt;font-weight:400}'
      +'table{width:100%;border-collapse:collapse}th,td{border:1px solid #888;padding:4px 5px;text-align:center;vertical-align:middle;font-variant-numeric:tabular-nums}th{background:#eee;font-size:8.5pt}td.l,th.l{text-align:left}'
      +'td small{display:block;font-size:7.5pt;color:#444}td.sc b{font-size:13pt}td.w{font-weight:700;background:#f2f2f2}td.rf{font-size:8.5pt}.blank{display:inline-block;min-width:22mm;border-bottom:1px solid #000}'
      +'.rd{break-inside:avoid}.rest{margin:3px 0 0;font-size:9pt}.st table{font-size:9pt}'
      +'.bar{position:sticky;top:0;background:#fff;padding:8px 0;margin-bottom:8px;border-bottom:1px solid #ccc}.bar button{font-size:14pt;padding:8px 20px}@media print{.bar{display:none}}';
    var S='<'+'script',E='<'+'/script>';
    return '<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(state.name)+' 組み合わせ表</title><style>'+css+'</style></head><body><div class="bar"><button onclick="window.print()">印刷する</button></div>'+b.join('')+S+'>'+E+'</body></html>';
  }
  var acts={
    tab:function(el){ui.tab=el.dataset.v;ss('bdm-tab',ui.tab);flash='';render();window.scrollTo(0,0);},
    courts:function(el){var n=state.settings.courts+parseInt(el.dataset.v,10);if(n<1||n>30)return;state.settings.courts=n;commit();},
    gen:function(){doGen(false);},
    regen:function(){doGen(true);},
    delround:function(){confirmDo('最新ラウンドを削除','第'+state.rounds.length+'ラウンドの組み合わせと点数を消します。','削除する',function(){state.rounds.pop();state.cur=curIdx();genMsg='';ui.pick=null;commit();});},
    pick:function(el){
      var id=el.dataset.id,r=+el.dataset.r;
      if(!ui.pick||ui.pick.r!==r){ui.pick={r:r,id:id};render();return;}
      if(ui.pick.id===id){ui.pick=null;render();return;}
      swapIn(state.rounds[r],ui.pick.id,id);ui.pick=null;commit();
    },
    score:function(el){ui.modal={type:'score',r:+el.dataset.r,m:+el.dataset.m};render();var f=document.getElementById('g0a');if(f)f.focus();},
    'score-save':function(){
      var m=ui.modal,sc=[],g,a,b;
      for(g=0;g<state.settings.games;g++){
        a=document.getElementById('g'+g+'a').value;b=document.getElementById('g'+g+'b').value;
        if(a===''&&b==='')sc.push(null);
        else sc.push([Math.max(0,parseInt(a||'0',10)||0),Math.max(0,parseInt(b||'0',10)||0)]);
      }
      while(sc.length&&sc[sc.length-1]===null)sc.pop();
      var mt=state.rounds[m.r].matches[m.m];mt.scores=sc;delete mt.sheet;ui.modal=null;commit();
    },
    close:function(){ui.modal=null;render();},
    sheet:function(el){
      var r=+el.dataset.r,mi=+el.dataset.m,mt=state.rounds[r].matches[mi];
      var has=mt.sheet&&sheetToScores(mt,state.settings).length;
      var open=function(){
        if(!mt.sheet)mt.sheet={g:[{first:'a',ra:mt.a[0],rb:mt.b[0],p:'',set:false}]};
        ui.modal={type:'sheet',r:r,m:mi,view:has&&sheetState(mt,state.settings).done?'flow':'score',swap:false};
        setWake(true);commit();
      };
      if(!has&&(mt.scores||[]).length){confirmDo('1点ずつの記録を始める','この試合には入力済みの点数があります。1点ずつの記録を始めると、入力済みの点数は記録の結果で置き換わります。','記録を始める',open);return;}
      open();
    },
    'flow-share':function(){
      var m=ui.modal,mt=sheetMatch(),cv=flowCanvas(mt,m.r,m.m),ss=sheetState(mt,state.settings);
      var text='【'+state.name+'】第'+(m.r+1)+'ラウンド コート'+(m.m+1)+'\n'+plain(mt.a)+' '+ss.wa+'-'+ss.wb+' '+plain(mt.b)+'（'+ss.res.filter(function(r){return r.seq.length;}).map(function(r){return r.sa+'-'+r.sb;}).join(', ')+'）';
      var fn='flow_R'+(m.r+1)+'_C'+(m.m+1)+'.png';
      cv.toBlob(function(blob){
        if(!blob){flash='画像を作れませんでした。';render();return;}
        var file=null;try{file=new File([blob],fn,{type:'image/png'});}catch(e){}
        if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
          navigator.share({files:[file],text:text}).catch(function(e){if(e&&e.name!=='AbortError'){saveBlob(blob,fn);}});
        }else saveBlob(blob,fn);
      },'image/png');
    },
    'sheet-close':function(){ui.modal=null;setWake(false);render();},
    'sheet-view':function(el){ui.modal.view=el.dataset.v;render();},
    'sheet-swap':function(){ui.modal.swap=!ui.modal.swap;render();},
    'set-first':function(el){var g=curGame(sheetMatch());g.first=el.dataset.v;render();},
    'set-srv':function(el){var mt=sheetMatch(),g=curGame(mt);if(mt.a.indexOf(el.dataset.id)>=0)g.ra=el.dataset.id;else g.rb=el.dataset.id;render();},
    'set-rcv':function(el){var mt=sheetMatch(),g=curGame(mt);if(mt.a.indexOf(el.dataset.id)>=0)g.ra=el.dataset.id;else g.rb=el.dataset.id;render();},
    'lt-reset':function(){delete state.settings.lvTable;commit();},
    'game-start':function(){var g=curGame(sheetMatch());g.set=true;commit();},
    pt:function(el){
      var mt=sheetMatch(),st=state.settings,g=curGame(mt);
      if(replayGame(mt,g,st).over)return;
      g.p=(g.p||'')+el.dataset.w;
      try{if(navigator.vibrate)navigator.vibrate(15);}catch(e){}
      mt.scores=sheetToScores(mt,st);commit();
    },
    'pt-undo':function(){
      var mt=sheetMatch(),st=state.settings,gs=mt.sheet.g,g=gs[gs.length-1];
      if(!(g.p||'').length&&gs.length>1){gs.pop();g=gs[gs.length-1];}
      if((g.p||'').length){g.p=g.p.slice(0,-1);g.set=true;}
      mt.scores=sheetToScores(mt,st);commit();
    },
    'game-next':function(){
      var mt=sheetMatch(),st=state.settings,last=replayGame(mt,curGame(mt),st);
      var f=last.over||'a';
      mt.sheet.g.push({first:f,ra:mt.a[0],rb:mt.b[0],p:'',set:false});
      ui.modal.swap=!ui.modal.swap;commit();
    },
    ov:function(el,e){if(e.target===el){ui.modal=null;render();}},
    ok:function(){var fn=ui.modal.fn;ui.modal=null;fn();},
    active:function(el){var p=byId[el.dataset.id];p.active=el.checked;if(p.active)p.base=avgBase()-((calcHistory(state.rounds).rest[p.id])||0);commit();},
    edit:function(el){ui.modal={type:'edit',id:el.dataset.id};render();},
    'edit-save':function(){
      var p=byId[ui.modal.id],name=document.getElementById('e-name').value.trim();
      if(name)p.name=name.slice(0,20);
      p.team=document.getElementById('e-team').value.trim().slice(0,20);
      p.level=document.getElementById('e-level').value;p.gender=document.getElementById('e-gender').value;p.ref=document.getElementById('e-ref').value;p.ev=document.getElementById('e-ev').value;p.cat=document.getElementById('e-cat').value;
      var np=document.getElementById('e-partner').value;
      if(np!==(p.partner||'')){
        if(p.partner&&byId[p.partner])byId[p.partner].partner='';
        p.partner=np;
        if(np&&byId[np]){if(byId[np].partner&&byId[byId[np].partner])byId[byId[np].partner].partner='';byId[np].partner=p.id;}
      }
      ui.modal=null;commit();
    },
    'edit-del':function(){
      var id=ui.modal.id,p=byId[id];
      if(inHistory(id)){ui.modal=null;flash=p.name+' さんは対戦の記録があるため削除できません。「参加中」のチェックを外すと以降の組み合わせから外れます。';render();return;}
      if(p.partner&&byId[p.partner])byId[p.partner].partner='';
      state.players=state.players.filter(function(q){return q.id!==id;});ui.modal=null;commit();
    },
    bulk:function(){
      var lines=document.getElementById('bulk').value.split(/\r?\n/),n=0,skipped=0,pend=[];
      lines.forEach(function(line){
        var c=line.split(/[,\t、，]/).map(function(x){return x.trim();});
        if(!c[0])return;
        if(/^(名前|氏名|選手名|名|name)$/i.test(c[0])||c[2]==='レベル'){skipped++;return;}
        var lv=(c[2]||'').toUpperCase().replace(/[Ａ-Ｆ]/g,function(ch){return String.fromCharCode(ch.charCodeAt(0)-0xFEE0);});if(/初/.test(lv))lv='F';lv=lv.charAt(0);
        var g=/^(男|M|m)/.test(c[3]||'')?'M':/^(女|F|f)/.test(c[3]||'')?'F':'';
        var rf=/主審/.test(c[4]||'')?'U':/なし|不可|×|無/.test(c[4]||'')?'N':'L';
        var ev=/ダブ|複|^D/i.test(c[5]||'')?'D':/シン|単|^S/i.test(c[5]||'')?'S':'any';
        var ct=catFromText(c[6]||'');
        if(addPlayer(c[0],c[1],lv,g,rf,ev,ct)){n++;if(c[7])pend.push([state.players[state.players.length-1],c[7]]);}
      });
      var pr=linkPartners(pend);
      if(n){flash=n+'人を登録しました。'+(skipped?'（見出しの行は読み飛ばしました）':'')+(pr.ok?'固定ペアを'+pr.ok+'組設定しました。':'')+(pr.ng.length?'⚠ 固定ペアの相手が見つからない、または別の人と組んでいるため設定できなかった人：'+pr.ng.join('、')+'（「編集」から設定してください）':'');commit();}else{flash=flash||'登録できる行がありませんでした。';render();}
    },
    'clear-sample':function(){state.players=[];state.rounds=[];state.cur=0;state.sample=false;state.seq=0;genMsg='';ui.tab='players';ss('bdm-tab','players');commit();},
    'reset-rounds':function(){confirmDo('対戦をすべて消す','全ラウンドの組み合わせと点数を消します。名簿は残ります。','消す',function(){state.rounds=[];state.cur=0;state.players.forEach(function(p){p.base=0;});genMsg='';commit();});},
    'reset-all':function(){confirmDo('すべて消す','名簿・対戦・点数をすべて消します。元に戻せません。','すべて消す',function(){state.players=[];state.rounds=[];state.cur=0;state.sample=false;state.seq=0;genMsg='';commit();});},
    copy:function(){
      var t='名前\tレベル\tチーム\t試合\t勝\t敗\tゲーム得\tゲーム失\t得点\t失点\tダブルス\tシングルス\t休み\t審判\n'+standings().map(function(x){return [x.p.name,lvLab(x.p.level),x.p.team||'',x.mp,x.w,x.l,x.gf,x.ga,x.pf,x.pa,x.nd,x.ns,x.rest,x.ref].join('\t');}).join('\n');
      var fb=function(){ui.modal={type:'text',title:'成績表（コピーして使えます）',text:t};render();};
      try{navigator.clipboard.writeText(t).then(function(){flash='成績表をコピーしました。表計算ソフトにそのまま貼り付けられます。';render();},fb);}catch(e){fb();}
    },
    'copy-team':function(){
      var t='チーム\t人数\t試合\t勝\t敗\tゲーム得\tゲーム失\t得点\t失点\n'+calcTeams(state).map(function(x){return [x.team,x.n,x.mp,x.w,x.l,x.gf,x.ga,x.pf,x.pa].join('\t');}).join('\n');
      var fb=function(){ui.modal={type:'text',title:'チーム別成績（コピーして使えます）',text:t};render();};
      try{navigator.clipboard.writeText(t).then(function(){flash='チーム別成績をコピーしました。';render();},fb);}catch(e){fb();}
    },
    batch:function(el){ui.batch=Math.max(1,Math.min(6,ui.batch+parseInt(el.dataset.v,10)));render();},
    next:function(){state.cur=curIdx()+1;ui.pick=null;commit();window.scrollTo(0,0);},
    jump:function(el){var t=document.getElementById('rd'+el.dataset.r);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});},
    mode:function(el){ui.mode=el.dataset.v;ss('bdm-mode',ui.mode);genMsg='';render();},
    scourts:function(el){var st=state.settings,n=courtPlan(st,'X').s+parseInt(el.dataset.v,10);if(n<1||n>st.courts-1)return;st.sCourts=n;commit();},
    ignore:function(el){ui.ignorePref=el.checked;render();},
    share:function(){
      ui.modal={type:'share'};render();
      var el=document.getElementById('qr');
      try{if(el&&window.QRCode)new QRCode(el,{text:SHARE_URL,width:184,height:184,colorDark:'#000000',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});else if(el)el.style.display='none';}catch(e){el.style.display='none';}
    },
    'copy-url':function(){copyText(SHARE_URL,'URLをコピーしました。','アプリのURL');},
    pub:function(){doPublish(true,false);},
    pubclear:function(){confirmDo('見る用ページを空にする','見る用ページに出ている対戦表を消します。この端末の名簿や対戦表は消えません。','空にする',function(){ui.modal=null;render();doPublish(true,true);});},
    pubqr:function(){
      ui.modal={type:'pubqr'};render();
      [['qr',VIEW_URL],['qr2',refUrl()]].forEach(function(q){var el=document.getElementById(q[0]);
      try{if(el&&window.QRCode)new QRCode(el,{text:q[1],width:184,height:184,colorDark:'#000000',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});else if(el)el.style.display='none';}catch(e){el.style.display='none';}});
    },
    'inb-apply':function(el){if(applyInbox(el.dataset.id)){flash='届いたスコアを反映しました。';commit();if(!pub.auto)doPublish(false);}},
    'inb-drop':function(el){var id=el.dataset.id,ids=[id];inboxGroups().forEach(function(g){if(g.last.id===id)g.older.forEach(function(o){ids.push(o.id);});});markDone(ids,'discard');renderInbox();},
    'inb-all':function(){var n=0;inboxGroups().forEach(function(g){var c=inboxCheck(g.last);if(!c.warn&&!c.over&&applyInbox(g.last.id))n++;});if(n){flash=n+'件のスコアを反映しました。';commit();if(!pub.auto)doPublish(false);}},
    'copy-ref':function(){copyText(refUrl(),'コート係用のURLをコピーしました。','コート係用のURL');},
    'ref-new':function(){confirmDo('コート係用の合言葉を作り直す','いま配っているコート係用のQRでは、スコアを送れなくなります。新しいQRを配り直してください。','作り直す',function(){pub.sk=newSk();savePub();ui.modal=null;doPublish(true,false);});},
    'print-ref':function(){printQr(refUrl(),'コート係用','スコアの入力はこちら','コート係の方だけが読み取ってください（参加者には見せないでください）','コート係用のQR');},
    'copy-view':function(){copyText(VIEW_URL,'見る用ページのURLをコピーしました。','見る用ページのURL');},
    'print-view':function(){printQr(VIEW_URL,state.name||'練習会','対戦表・コート番号はこちら','スマホのカメラで読み取ってください','対戦表のQR');},
    'copy-round':function(el){
      var r=+el.dataset.r,t=roundText(r);
      if(navigator.share){navigator.share({text:t}).catch(function(e){if(!e||e.name!=='AbortError')copyText(t,'第'+(r+1)+'ラウンドを文字でコピーしました。','第'+(r+1)+'ラウンド');});}
      else copyText(t,'第'+(r+1)+'ラウンドを文字でコピーしました。LINEなどに貼り付けられます。','第'+(r+1)+'ラウンド');
    },
    print:function(){ui.modal={type:'print'};render();},
    'print-go':function(){
      var o={r:document.getElementById('pr-r').checked,s:document.getElementById('pr-s').checked,q:document.getElementById('pr-q').checked};
      ui.modal=null;
      var html=printDoc(o),url=URL.createObjectURL(new Blob([html],{type:'text/html'}));
      var w=null;try{w=window.open(url,'_blank');}catch(e){}
      if(!w){var a=document.createElement('a');a.href=url;a.download=(state.name||'練習会').replace(/[\\/:*?"<>|]/g,'')+'_組み合わせ表.html';document.body.appendChild(a);a.click();a.remove();flash='印刷用のファイルを保存しました。開いて「印刷する」を押してください。';}
      render();
    },
    backup:function(){
      var d=new Date(),p=function(n){return ('0'+n).slice(-2);};
      var url=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));
      var a=document.createElement('a');a.href=url;a.download='kumiawase_'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'_'+p(d.getHours())+p(d.getMinutes())+'.json';
      document.body.appendChild(a);a.click();a.remove();flash='データを書き出しました。';render();
    },
    restore:function(){var f=document.getElementById('restore-file');if(f)f.click();},
  };
  root.addEventListener('click',function(e){
    var el=e.target.closest('[data-act]');if(!el||!root.contains(el))return;
    var a=el.dataset.act;
    if(a==='active')return;
    if(a!=='ov'||e.target===el){if(a!=='tab'&&a!=='ok'&&a!=='close'&&a!=='ov')flash='';}
    if(acts[a])acts[a](el,e);
  });
  root.addEventListener('change',function(e){
    var el=e.target;
    if(el.id==='restore-file'){
      var f=el.files&&el.files[0];if(!f)return;
      var rd=new FileReader();
      rd.onload=function(){
        var s;try{s=JSON.parse(rd.result);}catch(x){s=null;}
        if(!s||!s.players||!s.rounds||!s.settings){flash='読み込めませんでした。このアプリで書き出したファイルを選んでください。';render();return;}
        confirmDo('データを読み込む','いまの名簿・対戦・点数を、選んだファイルの内容（'+s.players.length+'人・'+s.rounds.length+'ラウンド）に置き換えます。','置き換える',function(){state=s;if(!state.settings.sCourts)state.settings.sCourts=1;if(state.settings.useRef===undefined){state.settings.useRef=true;state.settings.lines=1;}ui.pick=null;genMsg='';flash='データを読み込みました。';commit();});
      };
      rd.readAsText(f);el.value='';return;
    }
    if(el.dataset.act==='active'){acts.active(el);return;}
    if(el.dataset.pub){var pk=el.dataset.pub;pub[pk]=el.type==='checkbox'?el.checked:String(el.value||'').trim();if(pk==='url'&&!pub.url)pub.url=DEF_PUB_URL;savePub();pubStat={state:'',at:0,msg:''};render();return;}
    if(el.dataset.lt){
      var pr=el.dataset.lt.split('-'),v=parseInt(el.value,10),tb=lvTable(state.settings);
      if(isNaN(v))v=tb[pr[0]][pr[1]];tb[pr[0]][pr[1]]=Math.min(10,Math.max(1,v));state.settings.lvTable=tb;commit();return;
    }
    var k=el.dataset.set;if(!k)return;
    var st=state.settings,lim={courts:[1,30],points:[1,30],games:[1,5]};
    if(k==='name')state.name=el.value.trim().slice(0,30)||'練習会';
    else if(lim[k]){var n=parseInt(el.value,10);if(isNaN(n))n=st[k];st[k]=Math.min(lim[k][1],Math.max(lim[k][0],n));}
    else if(el.type==='checkbox')st[k]=el.checked;
    else st[k]=el.value;
    commit();
  });
  root.addEventListener('submit',function(e){
    e.preventDefault();
    if(e.target.dataset.form!=='add')return;
    flash='';
    ui.addTeam=document.getElementById('a-team').value;ui.addLevel=document.getElementById('a-level').value;ui.addGender=document.getElementById('a-gender').value;ui.addRef=document.getElementById('a-ref').value;ui.addEv=document.getElementById('a-ev').value;ui.addCat=document.getElementById('a-cat').value;
    if(addPlayer(document.getElementById('a-name').value,ui.addTeam,ui.addLevel,ui.addGender,ui.addRef,ui.addEv,ui.addCat))commit();else render();
    var f=document.getElementById('a-name');if(f)f.focus();
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ui.modal){ui.modal=null;setWake(false);render();}});
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&ui.modal&&ui.modal.type==='sheet'){wakeLock=null;setWake(true);}});
  render();
  if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(function(){});
})();
