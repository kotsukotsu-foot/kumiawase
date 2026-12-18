(function(){
  var DEF='https://script.google.com/macros/s/AKfycbw_8vV4imUoW3ExRPHGYqoH66Qkq5PsGNgG5Ko_gA2Fg0kv0jW9MeF9E2uC1O2Kbra9/exec';
  var qs=new URLSearchParams(location.search),src=qs.get('s')?'https://script.google.com/macros/s/'+encodeURIComponent(qs.get('s'))+'/exec':DEF;
  var MODE={D:'ダブルス',S:'シングルス',X:'ダブルス＋シングルス'};
  var data=null,updatedAt=null,err='',lastOk=0,q='';
  try{q=localStorage.getItem('kumiawase-view-q')||'';}catch(e){}
  document.getElementById('q').value=q;
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function hm(t){var d=new Date(t);return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);}
  function isMe(p){return q&&p&&p.n.indexOf(q)>=0;}
  function pl(p){if(!p)return '—';var t='<span class="pl"><span'+(isMe(p)?' class="hit"':'')+'>'+esc(p.n)+'</span>'+(p.t?'<small>'+esc(p.t)+'</small>':'')+'</span>';return t;}
  function plain(p){return p?p.n+(p.t?'（'+p.t+'）':''):'—';}
  function round(r,i,label){
    var s='<section class="card"><h2>第'+(i+1)+'ラウンド <span class="tag">'+(MODE[r.mode]||'')+'</span>'+(label==='cur'?'<span class="tag now">進行中</span>':label==='next'?'<span class="tag wait">このあと</span>':'')+'</h2>';
    r.matches.forEach(function(m){
      var res=m.r,sc=res?'<div class="sc">'+res.ga+'-'+res.gb+'<small>'+res.s.map(function(g){return g[0]+'-'+g[1];}).join(' ')+'</small></div>':'<div class="sc"><small>vs</small></div>';
      var rf=(m.u?'主審 '+pl(m.u):'')+(m.l&&m.l.length?(m.u?'　':'')+'線審 '+m.l.map(pl).join('・'):'');
      s+='<div class="match"><div class="court"><small>コート</small><b>'+m.c+'</b><em>'+(m.k==='S'?'単':'複')+'</em></div>'
        +'<div class="side'+(res&&res.w==='a'?' win':'')+'">'+m.a.map(pl).join('')+'</div>'+sc
        +'<div class="side r'+(res&&res.w==='b'?' win':'')+'">'+m.b.map(pl).join('')+'</div>'
        +(rf?'<div class="refs">'+rf+'</div>':'')+'</div>';
    });
    if(r.rest&&r.rest.length)s+='<div class="rest">休み：'+r.rest.map(pl).join('、')+'</div>';
    return s+'</section>';
  }
  function mine(){
    if(!q||!data)return '';
    var out=[],c=data.cur;
    for(var i=c;i<data.rounds.length&&out.length<3;i++){
      var r=data.rounds[i],line='';
      r.matches.forEach(function(m){
        var inA=m.a.some(isMe),inB=m.b.some(isMe);
        if(inA||inB){var opp=inA?m.b:m.a;line='コート<b>'+m.c+'</b>　'+(m.k==='S'?'シングルス':'ダブルス')+'　相手：'+esc(opp.map(plain).join('・'));}
        else if(m.u&&isMe(m.u))line=line||'コート<b>'+m.c+'</b>の主審';
        else if(m.l&&m.l.some(isMe))line=line||'コート<b>'+m.c+'</b>の線審';
      });
      if(!line&&r.rest&&r.rest.some(isMe))line='休み';
      if(line)out.push('<p>第'+(i+1)+'ラウンド'+(i===c?'（進行中）':'')+'：'+line+'</p>');
    }
    return '<section class="card me"><h2>「'+esc(q)+'」の予定</h2>'+(out.length?out.join(''):'<p>見つかりませんでした。苗字の一部で探してください。</p>')+'</section>';
  }
  function render(){
    var meta=document.getElementById('meta'),main=document.getElementById('main');
    if(data){document.getElementById('title').textContent=data.name||'対戦表';document.title=(data.name||'')+' 対戦表';}
    var m=[];
    if(data)m.push(data.points+'点 × '+data.games+'ゲーム');
    if(updatedAt)m.push('最終更新 '+hm(updatedAt));
    if(lastOk)m.push(hm(lastOk)+'に確認');
    meta.innerHTML=m.map(function(x){return '<span>'+esc(x)+'</span>';}).join('')||'読み込み中…';
    var s=err?'<div class="note">'+esc(err)+'</div>':'';
    if(!data){main.innerHTML=s+(err?'':'<p class="empty">まだ対戦表が公開されていません。始まるまでお待ちください。</p>')+'<p class="foot"><button class="btn" id="re">読み直す</button></p>';bind();return;}
    var n=data.rounds.length,c=data.cur,i;
    if(!n){main.innerHTML=s+'<p class="empty">まだ組み合わせが出ていません。</p>';return;}
    s+=mine();
    s+=round(data.rounds[c],c,'cur');
    for(i=c+1;i<n;i++)s+=round(data.rounds[i],i,'next');
    if(c>0){s+='<details class="card"><summary>終了したラウンド（'+c+'）</summary>';for(i=c-1;i>=0;i--)s+=round(data.rounds[i],i,'past');s+='</details>';}
    s+='<p class="foot">20秒ごとに自動で最新にします。<button class="btn" id="re">今すぐ読み直す</button></p>';
    main.innerHTML=s;bind();
  }
  function bind(){var b=document.getElementById('re');if(b)b.onclick=load;}
  var busy=false;
  function load(){
    if(busy)return;busy=true;
    fetch(src+'?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){
      busy=false;err='';lastOk=Date.now();
      if(j&&j.data&&j.data.rounds){data=j.data;updatedAt=j.updatedAt?Date.parse(j.updatedAt):null;}else{data=null;updatedAt=null;}
      render();
    }).catch(function(){busy=false;err='読み込めませんでした。電波の良い場所で「読み直す」を押してください。'+(data?'（下は前回読み込んだ対戦表です）':'');render();});
  }
  document.getElementById('find').addEventListener('submit',function(e){e.preventDefault();q=document.getElementById('q').value.trim();try{localStorage.setItem('kumiawase-view-q',q);}catch(x){}render();});
  load();
  setInterval(function(){if(document.visibilityState==='visible')load();},20000);
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')load();});
})();
