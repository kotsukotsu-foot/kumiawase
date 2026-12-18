(function(){
  var DEF='https://script.google.com/macros/s/AKfycbw_8vV4imUoW3ExRPHGYqoH66Qkq5PsGNgG5Ko_gA2Fg0kv0jW9MeF9E2uC1O2Kbra9/exec';
  var qs=new URLSearchParams(location.search),src=qs.get('s')?'https://script.google.com/macros/s/'+encodeURIComponent(qs.get('s'))+'/exec':DEF;
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}return null;}
  var hk=(location.hash.match(/k=([A-Za-z0-9_-]+)/)||[])[1];
  if(hk){ls('kumiawase-ref-k',hk);try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}}
  var sk=ls('kumiawase-ref-k')||'',court=+(ls('kumiawase-ref-c')||0)||0;
  var sent={};try{sent=JSON.parse(ls('kumiawase-ref-sent')||'{}')||{};}catch(e){sent={};}
  var data=null,err='',lastOk=0,edit=null,busy=false,keyBad=false;
  function saveSent(){ls('kumiawase-ref-sent',JSON.stringify(sent));}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function hm(t){var d=new Date(t);return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);}
  function nm(side){return side.map(function(p){return p.n;}).join('・');}
  function pl(p){return '<span class="pl">'+esc(p.n)+(p.t?'<small>'+esc(p.t)+'</small>':'')+'</span>';}
  function key(ri,m){return ri+'|'+nm(m.a)+'|'+nm(m.b);}
  function sentFor(ri,m){var k=key(ri,m),best=null;for(var id in sent){var x=sent[id];if(x.k===k&&(!best||x.at>best.at))best=x;}return best;}
  function courts(){var s={};if(data)data.rounds.forEach(function(r){r.matches.forEach(function(m){s[m.c]=1;});});return Object.keys(s).map(Number).sort(function(a,b){return a-b;});}
  function myMatches(){
    var out=[];if(!data||!court)return out;
    var from=Math.max(0,data.cur-1);
    for(var ri=from;ri<data.rounds.length;ri++)data.rounds[ri].matches.forEach(function(m,mi){if(m.c===court)out.push({ri:ri,mi:mi,m:m});});
    return out;
  }
  function winText(s,m){
    var ga=0,gb=0;s.forEach(function(g){if(g[0]>g[1])ga++;else if(g[1]>g[0])gb++;});
    var need=Math.floor((+data.games||3)/2)+1,w=ga>=need?'a':gb>=need?'b':'';
    return {ga:ga,gb:gb,w:w,txt:w?(nm(w==='a'?m.a:m.b)+' の勝ち（'+Math.max(ga,gb)+'-'+Math.min(ga,gb)+'）'):'勝ち負けがまだ決まっていません'};
  }
  function render(){
    var meta=document.getElementById('meta'),main=document.getElementById('main');
    var mt=[];if(data)mt.push(data.points+'点 × '+data.games+'ゲーム');if(lastOk)mt.push(hm(lastOk)+'に確認');
    meta.innerHTML=mt.map(function(x){return '<span>'+esc(x)+'</span>';}).join('')||'読み込み中…';
    var s=err?'<div class="note">'+esc(err)+'</div>':'';
    if(!sk){main.innerHTML='<div class="note">このページは、運営から配られた「コート係用のQR」から開いてください。</div>';return;}
    if(keyBad)s+='<div class="note">合言葉が古くなっています。運営から新しい「コート係用のQR」を読み直してください。</div>';
    if(!data){main.innerHTML=s+'<p class="empty">'+(err?'':'まだ対戦表が公開されていません。始まるまでお待ちください。')+'</p>';return;}
    if(edit){main.innerHTML=s+formHtml();bindForm();return;}
    var cs=courts();
    s+='<section class="card"><h2>担当のコート</h2><div class="pick">'+cs.map(function(c){return '<button type="button" data-c="'+c+'" class="'+(c===court?'on':'')+'">'+c+'</button>';}).join('')+'</div>'
      +(court?'':'<p class="small">自分が担当するコートの番号を押してください。</p>')+'</section>';
    if(court){
      var list=myMatches();
      s+='<section class="card"><h2>コート'+court+'の試合</h2>';
      if(!list.length)s+='<p class="small">このコートの試合はまだありません。</p>';
      list.forEach(function(x){
        var m=x.m,cur=x.ri===data.cur,st=sentFor(x.ri,m),badge;
        if(m.r)badge='<span class="st ok">記録済み '+m.r.ga+'-'+m.r.gb+'</span>';
        else if(st&&st.state==='sent')badge='<span class="st wait">送信済み・運営の確認待ち</span>';
        else if(st&&st.state==='err')badge='<span class="st wait">⚠ まだ届いていません</span>';
        else if(st&&st.state==='sending')badge='<span class="st wait">送っています…</span>';
        else badge=cur?'<span class="st ok">いまの試合</span>':x.ri<data.cur?'<span class="st wait">点数が未記録</span>':'<span class="small">このあと</span>';
        s+='<div class="m2"><div class="hd"><span>第'+(x.ri+1)+'ラウンド　'+(m.k==='S'?'シングルス':'ダブルス')+'</span>'+badge+'</div>'
          +'<div class="vs"><div>'+m.a.map(pl).join('')+'</div><div class="small">vs</div><div class="r">'+m.b.map(pl).join('')+'</div></div>'
          +(m.r?'<div class="small">'+m.r.s.map(function(g){return g[0]+'-'+g[1];}).join('　')+'</div>':'');
        if(!m.r&&x.ri<=data.cur+1){
          if(st&&st.state==='err')s+='<button type="button" class="big" data-resend="'+st.id+'">もう一度送る</button>';
          else s+='<button type="button" class="'+(st?'btn wide':'big')+'" data-ri="'+x.ri+'" data-mi="'+x.mi+'">'+(st?'点数を直して送り直す':'点数を入れる')+'</button>';
        }
        s+='</div>';
      });
      s+='</section>';
    }
    s+='<p class="foot">20秒ごとに自動で最新にします。<button class="btn" id="re">今すぐ読み直す</button></p>';
    main.innerHTML=s;bind();
  }
  function formHtml(){
    var m=data.rounds[edit.ri].matches[edit.mi],g=+data.games||3,s='';
    s+='<section class="card"><h2>コート'+m.c+'　第'+(edit.ri+1)+'ラウンド</h2>';
    if(edit.confirm){
      var w=winText(edit.s,m);
      s+='<p>この点数で送ります。よろしいですか？</p><div class="vs"><div>'+m.a.map(pl).join('')+'</div><div class="small">vs</div><div class="r">'+m.b.map(pl).join('')+'</div></div>'
        +'<div class="sum">'+edit.s.map(function(x){return x[0]+'-'+x[1];}).join('　')+'</div><p class="'+(w.w?'small':'note')+'" style="text-align:center">'+esc(w.txt)+'</p>'
        +'<button type="button" class="big" id="send">送る</button><p></p><button type="button" class="btn wide" id="back">直す</button>';
      return s+'</section>';
    }
    s+='<div class="names"><div></div><div>'+esc(nm(m.a))+'</div><div></div><div>'+esc(nm(m.b))+'</div></div>';
    for(var i=0;i<g;i++){var v=edit.s[i]||['',''];
      s+='<div class="gm"><span class="lab">第'+(i+1)+'ゲーム</span><input inputmode="numeric" pattern="[0-9]*" maxlength="2" id="a'+i+'" value="'+esc(v[0])+'" aria-label="第'+(i+1)+'ゲーム '+esc(nm(m.a))+'の点"><span>-</span><input inputmode="numeric" pattern="[0-9]*" maxlength="2" id="b'+i+'" value="'+esc(v[1])+'" aria-label="第'+(i+1)+'ゲーム '+esc(nm(m.b))+'の点"></div>';}
    s+='<p class="small">行わなかったゲームは空欄のままにします。</p><div class="note" id="fe" style="display:none"></div><button type="button" class="big" id="next">確認へ</button><p></p><button type="button" class="btn wide" id="cancel">やめる</button>';
    return s+'</section>';
  }
  function bindForm(){
    var $=function(id){return document.getElementById(id);};
    if($('cancel'))$('cancel').onclick=function(){edit=null;render();};
    if($('back'))$('back').onclick=function(){edit.confirm=false;render();};
    if($('send'))$('send').onclick=function(){send();};
    if($('next'))$('next').onclick=function(){
      var g=+data.games||3,sc=[],i,a,b,bad='';
      for(i=0;i<g;i++){a=$('a'+i).value.trim();b=$('b'+i).value.trim();
        if(a===''&&b===''){sc.push(null);continue;}
        if(a===''||b===''||!/^\d{1,2}$/.test(a)||!/^\d{1,2}$/.test(b)){bad='第'+(i+1)+'ゲームの点数を、両方とも数字で入れてください。';break;}
        sc.push([+a,+b]);}
      while(sc.length&&sc[sc.length-1]===null)sc.pop();
      if(!bad&&!sc.length)bad='点数を入れてください。';
      if(!bad&&sc.some(function(x){return x===null;}))bad='途中のゲームが空欄です。';
      if(bad){$('fe').textContent=bad;$('fe').style.display='block';return;}
      edit.s=sc;edit.confirm=true;render();window.scrollTo(0,0);
    };
    var f=$('a0');if(f&&!edit.confirm)f.focus();
  }
  function post(rec){
    var body=JSON.stringify({act:'score',sk:sk,id:rec.id,ri:rec.ri,mi:rec.mi,c:rec.c,rev:rec.rev,a:rec.a,b:rec.b,s:rec.s});
    rec.state='sending';saveSent();render();
    var done=function(st){rec.state=st;saveSent();render();};
    var check=function(){
      setTimeout(function(){
        fetch(src+'?st='+encodeURIComponent(rec.id)+'&t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json();})
          .then(function(j){done(j&&j.got?'sent':'err');if(j&&!j.got)err='送れませんでした。電波の良い場所で「もう一度送る」を押してください。（合言葉が古い場合も届きません）';render();})
          .catch(function(){done('err');err='送れませんでした。電波の良い場所で「もう一度送る」を押してください。';render();});
      },1500);
    };
    fetch(src,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:body}).then(function(r){return r.json();})
      .then(function(j){if(j&&j.ok){keyBad=false;done('sent');}else if(j&&j.error==='sk'){keyBad=true;done('err');}else done('err');})
      .catch(function(){fetch(src,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:body}).then(check).catch(check);});
  }
  function send(){
    var m=data.rounds[edit.ri].matches[edit.mi];
    var id='s'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
    var rec={id:id,k:key(edit.ri,m),ri:edit.ri,mi:edit.mi,c:m.c,rev:data.rev,a:nm(m.a),b:nm(m.b),s:edit.s,at:Date.now(),state:'sending'};
    sent[id]=rec;edit=null;err='';post(rec);window.scrollTo(0,0);
  }
  function bind(){
    var b=document.getElementById('re');if(b)b.onclick=load;
    Array.prototype.forEach.call(document.querySelectorAll('[data-c]'),function(el){el.onclick=function(){court=+el.dataset.c;ls('kumiawase-ref-c',String(court));render();};});
    Array.prototype.forEach.call(document.querySelectorAll('[data-ri]'),function(el){el.onclick=function(){
      var ri=+el.dataset.ri,mi=+el.dataset.mi,st=sentFor(ri,data.rounds[ri].matches[mi]);
      edit={ri:ri,mi:mi,s:st?st.s.map(function(g){return [g[0],g[1]];}):[],confirm:false};render();window.scrollTo(0,0);};});
    Array.prototype.forEach.call(document.querySelectorAll('[data-resend]'),function(el){el.onclick=function(){var r=sent[el.dataset.resend];if(r){err='';post(r);}};});
  }
  function load(){
    if(busy||edit)return;busy=true;
    fetch(src+'?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){
      busy=false;err=err&&/送れません/.test(err)?err:'';lastOk=Date.now();
      data=j&&j.data&&j.data.rounds?j.data:null;
      // 1日以上前の送信記録は消す
      var now=Date.now(),ch=false;for(var id in sent)if(now-sent[id].at>864e5){delete sent[id];ch=true;}if(ch)saveSent();
      render();
    }).catch(function(){busy=false;err='読み込めませんでした。電波の良い場所で「読み直す」を押してください。';render();});
  }
  render();load();
  setInterval(function(){if(document.visibilityState==='visible')load();},20000);
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')load();});
})();
