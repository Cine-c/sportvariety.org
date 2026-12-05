/* ========== SEARCH ========== */
function doSearch(e){
  e.preventDefault();
  var q=(document.getElementById('nav-search-input')||{}).value||'';
  q=q.trim().toLowerCase();
  if(!q)return false;
  var searchable=[
    {sel:'.news-card',textSel:'.news-card-title,.news-card-tag'},
    {sel:'.ath',textSel:'.ath-name,.ath-sport'},
    {sel:'.car',textSel:'.car-name,.car-desc'},
    {sel:'.vid-card',textSel:'h4,.vmeta-tag'},
    {sel:'.sc',textSel:'.sc-name,.sc-sport'},
    {sel:'.ni',textSel:'.ni-title,.ni-tag'},
    {sel:'.news-item',textSel:'h3,.nm-tag'}
  ];
  var found=0;
  searchable.forEach(function(s){
    document.querySelectorAll(s.sel).forEach(function(el){
      var text='';
      el.querySelectorAll(s.textSel.split(',').join(',')).forEach(function(t){text+=t.textContent+' ';});
      text=text.toLowerCase();
      var show=text.includes(q);
      el.style.display=show?'':'none';
      if(show)found++;
    });
  });
  return false;
}
/* Clear search filter when input is empty */
(function(){
  document.addEventListener('input',function(e){
    if(e.target&&e.target.id==='nav-search-input'&&!e.target.value){
      ['.news-card','.ath','.car','.vid-card','.sc','.ni'].forEach(function(sel){
        document.querySelectorAll(sel).forEach(function(el){el.style.display='';});
      });
    }
  });
})();

function filterSc(sp,btn){
  document.querySelectorAll('.stab').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  document.querySelectorAll('.sc').forEach(c=>{c.style.display=(sp==='all'||c.dataset.sp===sp)?'':'none'});
}
function loadVid(id,title){
  document.getElementById('main-iframe').src='https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0&modestbranding=1';
  document.getElementById('main-title').textContent=title;
}
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.style.animationPlayState='running';io.unobserve(e.target)}})},{threshold:.1});
document.querySelectorAll('.anim').forEach(el=>{el.style.animationPlayState='paused';io.observe(el)});
setInterval(()=>document.querySelectorAll('.s-live').forEach(el=>{el.style.opacity=el.style.opacity==='0.5'?'1':'0.5'}),1500);
function toggleMenu(){const h=document.getElementById('hamburger'),m=document.getElementById('mobile-menu');h.classList.toggle('open');m.classList.toggle('open')}

function filterNews(cat,btn){
  document.querySelectorAll('.news-filter-btn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  document.querySelectorAll('.news-card').forEach(c=>{c.style.display=(cat==='all'||c.dataset.cat===cat)?'':'none'});
}
/* Auto-filter news page from ?cat= URL param */
(function(){
  var p=new URLSearchParams(window.location.search).get('cat');
  if(p){
    var btn=document.querySelector('.news-filter-btn');
    document.querySelectorAll('.news-filter-btn').forEach(function(b){
      if(b.textContent.trim().toLowerCase()===p){btn=b;}
    });
    if(btn)filterNews(p,btn);
  }
})();
function filterVids(cat,btn){
  document.querySelectorAll('.vid-filter-btn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  document.querySelectorAll('.vid-card').forEach(c=>{c.style.display=(cat==='all'||c.dataset.cat===cat)?'':'none'});
}
function filterCars(type,btn){
  document.querySelectorAll('.car-filter-btn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  document.querySelectorAll('.car').forEach(c=>{c.style.display=(type==='all'||c.dataset.type===type)?'':'none'});
}
function filterAth(sport,btn){
  document.querySelectorAll('.ath-filter-btn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  document.querySelectorAll('.ath').forEach(c=>{c.style.display=(sport==='all'||c.dataset.sport===sport)?'':'none'});
}
function toggleF1Tab(tab,btn){
  document.querySelectorAll('.f1-tab-btn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  document.querySelectorAll('.f1-tab-content').forEach(c=>c.classList.remove('active'));
  document.getElementById(tab).classList.add('active');
}

/* ========== CONTACT FORM ========== */
// To activate: sign up free at formspree.io, create a form, and replace YOUR_FORM_ID below.
var FORMSPREE_ID='xykbyywb';
function handleContact(e){
  e.preventDefault();
  var btn=document.querySelector('.form-submit');
  var form=document.getElementById('contact-form');
  btn.classList.add('loading');
  btn.textContent='Sending...';
  var data={
    name:document.getElementById('name').value,
    email:document.getElementById('email').value,
    subject:document.getElementById('subject').value,
    message:document.getElementById('message').value
  };
  fetch('https://formspree.io/f/'+FORMSPREE_ID,{
    method:'POST',
    headers:{'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify(data)
  }).then(function(r){
    if(r.ok){
      form.style.display='none';
      document.getElementById('contact-confirm').style.display='block';
    } else {
      btn.classList.remove('loading');
      btn.textContent='Send Message';
      alert('Something went wrong. Please email us at hello@sportvariety.org');
    }
  }).catch(function(){
    btn.classList.remove('loading');
    btn.textContent='Send Message';
    alert('Network error. Please email us at hello@sportvariety.org');
  });
}

/* ========== ESCAPE KEY — CLOSE MOBILE MENU ========== */
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){
    var h=document.getElementById('hamburger');
    var m=document.getElementById('mobile-menu');
    if(h&&m&&m.classList.contains('open')){
      h.classList.remove('open');
      m.classList.remove('open');
    }
  }
});

/* ========== COOKIE CONSENT BANNER ========== */
(function(){
  if(localStorage.getItem('cookie-consent'))return;
  var banner=document.createElement('div');
  banner.className='cookie-banner';
  banner.innerHTML='<p>We use cookies to improve your experience and for analytics. By continuing to browse, you agree to our use of cookies. <a href="privacy.html">Privacy Policy</a></p><div class="cookie-btns"><button class="cookie-accept">Accept</button><button class="cookie-decline">Decline</button></div>';
  document.body.appendChild(banner);
  setTimeout(function(){banner.classList.add('show')},500);
  banner.querySelector('.cookie-accept').addEventListener('click',function(){
    localStorage.setItem('cookie-consent','accepted');
    banner.classList.remove('show');
    setTimeout(function(){banner.remove()},300);
  });
  banner.querySelector('.cookie-decline').addEventListener('click',function(){
    localStorage.setItem('cookie-consent','declined');
    banner.classList.remove('show');
    setTimeout(function(){banner.remove()},300);
  });
})();

/* ========== BACK TO TOP BUTTON ========== */
(function(){
  var btn=document.createElement('button');
  btn.className='back-to-top';
  btn.setAttribute('aria-label','Back to top');
  btn.innerHTML='&#8593;';
  document.body.appendChild(btn);
  window.addEventListener('scroll',function(){
    btn.classList.toggle('visible',window.scrollY>600);
  });
  btn.addEventListener('click',function(){
    window.scrollTo({top:0,behavior:'smooth'});
  });
})();

/* ========== TRENDING FEED (ESPN) ========== */
(function(){
  var el=document.getElementById('trending-feed');
  if(!el)return;
  var cached=sessionStorage.getItem('sv-trending');
  if(cached){try{renderTrending(JSON.parse(cached),el);return}catch(e){}}
  fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/news?limit=6')
    .then(function(r){return r.json()})
    .then(function(data){
      if(data.articles){sessionStorage.setItem('sv-trending',JSON.stringify(data.articles));renderTrending(data.articles,el)}
    })
    .catch(function(){el.closest('.section').style.display='none'});
  function renderTrending(articles,container){
    container.innerHTML=articles.map(function(a){
      var url=(a.links&&a.links.web&&a.links.web.href)||'#';
      var time=a.published?new Date(a.published).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'';
      return '<a class="trending-card" href="'+url+'" target="_blank" rel="noopener">'
        +'<div class="trending-source">ESPN</div>'
        +'<div class="trending-headline">'+a.headline+'</div>'
        +(a.description?'<div class="trending-desc">'+a.description+'</div>':'')
        +'<div class="trending-time">'+time+'</div>'
        +'</a>';
    }).join('');
  }
})();

/* ========== CHANGELOG WIDGET ========== */
(function(){
  var el=document.getElementById('changelog-list');
  if(!el)return;
  fetch('content-report.json')
    .then(function(r){return r.json()})
    .then(function(data){
      if(!data.articles||!data.articles.length){el.closest('.section').style.display='none';return}
      var sorted=data.articles.filter(function(a){return a.datePublished}).sort(function(a,b){return b.datePublished.localeCompare(a.datePublished)}).slice(0,5);
      el.innerHTML=sorted.map(function(a){
        var badge=a.status==='new'?'badge-new':a.status==='modified'?'badge-updated':'badge-unchanged';
        var label=a.status==='new'?'NEW':a.status==='modified'?'UPDATED':'';
        return '<div class="changelog-item">'
          +(label?'<span class="changelog-badge '+badge+'">'+label+'</span>':'')
          +'<div class="changelog-item-body">'
          +'<div class="changelog-item-title"><a href="'+a.file+'">'+a.title+'</a></div>'
          +'<div class="changelog-item-meta">'
          +(a.author?'<span>By '+a.author+'</span>':'')
          +(a.datePublished?'<span>'+a.datePublished+'</span>':'')
          +(a.wordCount?'<span>'+a.wordCount+' words</span>':'')
          +'</div></div></div>';
      }).join('');
    })
    .catch(function(){el.closest('.section').style.display='none'});
})();

/* ========== NEWSLETTER SIGNUP ========== */
function handleNewsletter(e){
  e.preventDefault();
  var input=e.target.querySelector('input');
  var btn=e.target.querySelector('button');
  var msg=document.querySelector('.newsletter-msg');
  if(!input||!input.value)return;
  var email=input.value;
  btn.textContent='Subscribing...';
  btn.style.opacity='0.6';
  btn.style.pointerEvents='none';
  fetch('https://formspree.io/f/'+FORMSPREE_ID,{
    method:'POST',
    headers:{'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify({email:email,_subject:'Newsletter Signup — Sport Variety'})
  }).then(function(r){
    btn.textContent='Get Free Weekly Digest';
    btn.style.opacity='';
    btn.style.pointerEvents='';
    if(r.ok){
      input.value='';
      if(msg){msg.style.color='var(--green)';msg.style.display='block';msg.textContent="You're in! Check your inbox every Friday.";}
    } else {
      if(msg){msg.style.color='var(--red)';msg.style.display='block';msg.textContent='Something went wrong — please try again.';}
    }
  }).catch(function(){
    btn.textContent='Get Free Weekly Digest';
    btn.style.opacity='';
    btn.style.pointerEvents='';
    if(msg){msg.style.color='var(--red)';msg.style.display='block';msg.textContent='Network error — please try again.';}
  });
}

/* ========== LIVE FEED HELPERS ========== */
function svEsc(s){
  return String(s==null?'':s).replace(/[&<>"']/g,function(c){
    return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
}
function svJSON(url){
  return fetch(url).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});
}
/* Fetch several ESPN news feeds, merge, de-duplicate and sort newest first. */
function svNews(feeds){
  return Promise.all(feeds.map(function(f){
    return svJSON(f.url)
      .then(function(d){return(d.articles||[]).map(function(a){a._league=f.league;return a;});})
      .catch(function(){return[];});
  })).then(function(all){
    var seen={},out=[];
    all.forEach(function(list){list.forEach(function(a){
      if(!a.headline||seen[a.headline])return;
      seen[a.headline]=1;out.push(a);
    });});
    out.sort(function(a,b){return(b.published||'').localeCompare(a.published||'');});
    return out;
  });
}
var SV_NEWS_FEEDS=[
  {url:'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/news?limit=6',league:'NBA'},
  {url:'https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/news?limit=6',league:'Premier League'},
  {url:'https://site.api.espn.com/apis/site/v2/sports/football/nfl/news?limit=5',league:'NFL'},
  {url:'https://site.api.espn.com/apis/site/v2/sports/racing/f1/news?limit=5',league:'Formula 1'},
  {url:'https://site.api.espn.com/apis/site/v2/sports/soccer/uefa.champions/news?limit=4',league:'Champions League'},
];

/* ========== LIVE SCORES WIDGET ========== */
(function(){
  var grid=document.getElementById('sc-grid');
  if(!grid)return;
  var SPORTS=[
    {url:'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard',sp:'basketball',league:'NBA'},
    {url:'https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard',sp:'football',league:'Premier League'},
    {url:'https://site.api.espn.com/apis/site/v2/sports/soccer/esp.1/scoreboard',sp:'football',league:'La Liga'},
    {url:'https://site.api.espn.com/apis/site/v2/sports/soccer/uefa.champions/scoreboard',sp:'football',league:'UCL'},
    {url:'https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard',sp:'nfl',league:'NFL'},
    {url:'https://site.api.espn.com/apis/site/v2/sports/racing/f1/scoreboard',sp:'f1',league:'Formula 1'},
  ];
  var LIVE_ST=['STATUS_IN_PROGRESS','STATUS_HALFTIME','STATUS_EXTRA_TIME','STATUS_PENALTIES','STATUS_END_PERIOD','STATUS_FIRST_HALF','STATUS_SECOND_HALF'];
  var FT_ST=['STATUS_FINAL','STATUS_FULL_TIME','STATUS_FINAL_PEN','STATUS_FULL_TIME_OT','STATUS_FINAL_AET'];
  function stName(c){return c&&c.status&&c.status.type&&c.status.type.name||'STATUS_SCHEDULED';}
  function rank(n){return LIVE_ST.indexOf(n)>-1?0:FT_ST.indexOf(n)>-1?1:2;}
  function nameOf(c){
    if(!c)return'';
    if(c.team)return c.team.shortDisplayName||c.team.displayName||'';
    if(c.athlete)return c.athlete.shortName||c.athlete.displayName||'';
    return'';
  }
  /* Team sports: one card per game. F1: one card for the current/most recent session. */
  function toItems(ev,s){
    var comps=ev.competitions||[];
    if(s.sp==='f1'){
      var pick=null;
      comps.forEach(function(c){
        var n=stName(c);
        if(LIVE_ST.indexOf(n)>-1)pick=c;
        else if(!pick||LIVE_ST.indexOf(stName(pick))<0){if(FT_ST.indexOf(n)>-1&&c.competitors&&c.competitors.length)pick=c;}
      });
      if(!pick)pick=comps[comps.length-1];
      if(!pick)return[];
      return[{s:s,ev:ev,comp:pick,f1:true}];
    }
    return comps.slice(0,1).map(function(c){return{s:s,ev:ev,comp:c};});
  }
  function card(it){
    var c=it.comp,n=stName(c);
    var detail=c.status&&c.status.type&&c.status.type.shortDetail||'';
    var isLive=LIVE_ST.indexOf(n)>-1,isFt=FT_ST.indexOf(n)>-1,isUp=!isLive&&!isFt;
    var sCls=isLive?'s-live':isFt?'s-ft':'s-up';
    var sLbl=n==='STATUS_HALFTIME'?'HT':isLive?'LIVE':isFt?'FT':'UPCOMING';
    var top=it.s.league;
    var rows='';
    if(it.f1){
      var sess=c.type&&c.type.abbreviation||'';
      var gp=(it.ev.shortName||it.ev.name||'').replace(/^.*?(\w+(\s\w+)?\sGrand Prix)$/,'$1');
      top='F1 — '+gp+(sess?' '+sess:'');
      var drivers=(c.competitors||[]).slice().sort(function(a,b){return(a.order||99)-(b.order||99);});
      if(isUp||drivers.length<2){
        var when=it.ev.date||c.date;
        var d=new Date(c.date||when);
        rows='<div class="sc-row"><span class="sc-name">'+svEsc(sess||'Session')+'</span><span class="sc-score" style="color:var(--muted);font-size:16px">'
          +svEsc(isNaN(d)?'TBC':d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}))+'</span></div>'
          +'<div class="sc-div"></div><div class="sc-row"><span class="sc-name" style="color:var(--muted)">'
          +svEsc(isNaN(d)?'':d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}))+'</span></div>';
      } else {
        rows='<div class="sc-row"><span class="sc-name">'+svEsc(nameOf(drivers[0]))+'</span><span class="sc-score">P1</span></div>'
          +'<div class="sc-div"></div><div class="sc-row"><span class="sc-name">'+svEsc(nameOf(drivers[1]))+'</span><span class="sc-score sc-score-2">P2</span></div>';
      }
    } else {
      var cs=c.competitors||[];
      if(cs.length<2)return'';
      var home=cs.find(function(x){return x.homeAway==='home';})||cs[0];
      var away=cs.find(function(x){return x.homeAway==='away';})||cs[1];
      if(isLive&&detail)top+=' — '+detail;
      else if(isUp){var d2=new Date(c.date||it.ev.date);if(!isNaN(d2))top+=' — '+d2.toLocaleString('en-US',{weekday:'short',hour:'numeric',minute:'2-digit'});}
      rows='<div class="sc-row"><span class="sc-name">'+svEsc(nameOf(home))+'</span>'
        +(isUp?'<span class="sc-score" style="color:var(--muted);font-size:20px">VS</span>'
              :'<span class="sc-score'+(isLive?'':' sc-score-2')+'">'+svEsc(home.score||'0')+'</span>')
        +'</div><div class="sc-div"></div>'
        +'<div class="sc-row"><span class="sc-name">'+svEsc(nameOf(away))+'</span>'
        +(isUp?'':'<span class="sc-score sc-score-2">'+svEsc(away.score||'0')+'</span>')
        +'</div>';
    }
    return'<div class="sc" data-sp="'+it.s.sp+'">'
      +'<div class="sc-top"><span class="sc-sport">'+svEsc(top)+'</span>'
      +'<span class="sc-status '+sCls+'">'+sLbl+'</span></div>'
      +'<div class="sc-teams">'+rows+'</div></div>';
  }
  function render(items){
    var live=0;
    items.forEach(function(it){if(LIVE_ST.indexOf(stName(it.comp))>-1)live++;});
    var hf=document.getElementById('hf-live');if(hf)hf.textContent=live;
    /* Keep a mix of leagues: at most 2 cards per league among the 6 shown. */
    var full=grid.classList.contains('scores-page-grid');
    var MAX=full?30:6,CAP=full?8:2;
    var per={},picked=[];
    items.forEach(function(it){
      if(picked.length>=MAX)return;
      per[it.s.league]=(per[it.s.league]||0)+1;
      if(per[it.s.league]<=CAP)picked.push(it);
    });
    var html=picked.map(function(it){try{return card(it);}catch(e){return'';}}).join('');
    grid.innerHTML=html||'<div class="sc-empty">No games scheduled right now — check back soon</div>';
    var on=document.querySelector('.stab.on');
    if(on)on.click();
  }
  function fetchAll(){
    Promise.all(SPORTS.map(function(s){
      return svJSON(s.url)
        .then(function(d){var out=[];(d.events||[]).forEach(function(ev){out=out.concat(toItems(ev,s));});return out;})
        .catch(function(){return[];});
    })).then(function(all){
      var flat=[];
      all.forEach(function(a){flat=flat.concat(a);});
      flat.sort(function(a,b){
        var r=rank(stName(a.comp))-rank(stName(b.comp));
        if(r)return r;
        var da=new Date(a.comp.date||a.ev.date),db=new Date(b.comp.date||b.ev.date);
        /* finished: most recent first; upcoming: soonest first */
        return rank(stName(a.comp))===1?db-da:da-db;
      });
      render(flat);
    });
  }
  fetchAll();
  setInterval(fetchAll,60000);
})();

/* ========== LIVE TICKER + MOTORSPORT BAR + TOP STORY ========== */
(function(){
  var wrap=document.querySelector('.ticker-items');
  var motor=document.getElementById('motor-items');
  var top=document.getElementById('top-story');
  if(!wrap&&!motor&&!top)return;
  svNews(SV_NEWS_FEEDS).then(function(articles){
    if(wrap&&articles.length>=4){
      var items=articles.slice(0,14).map(function(a){return svEsc(a._league+': '+a.headline);});
      wrap.style.animation='none';
      wrap.offsetHeight;
      wrap.innerHTML=[].concat(items,items).map(function(h){
        return'<span class="tick">'+h+'</span><span class="tick-sep">|</span>';
      }).join('');
      wrap.style.animation='';
    }
    if(motor){
      var f1=articles.filter(function(a){return a._league==='Formula 1';}).slice(0,4);
      if(f1.length){
        var parts=f1.map(function(a){return'<span class="mb-item">'+svEsc(a.headline)+'</span>';});
        var seq=parts.join('<span class="mb-item">|</span>');
        motor.innerHTML=seq+'<span class="mb-item">|</span>'+seq;
      } else {
        var bar=motor.closest('.motor-bar');if(bar)bar.style.display='none';
      }
    }
    if(top){
      var lead=articles.find(function(a){return a.images&&a.images[0]&&a.images[0].url&&a.links&&a.links.web&&a.links.web.href;});
      if(lead){
        top.href=lead.links.web.href;
        top.target='_blank';
        top.rel='noopener';
        var img=document.getElementById('top-story-img');
        if(img){img.src=lead.images[0].url;img.alt=lead.images[0].alt||lead.headline;}
        document.getElementById('top-story-tag').textContent=lead._league+' — via ESPN';
        document.getElementById('top-story-title').textContent=lead.headline;
        document.getElementById('top-story-desc').textContent=lead.description||'';
        var when=lead.published?new Date(lead.published):null;
        document.getElementById('top-story-byline').textContent=
          (lead.byline?'By '+lead.byline+' — ':'')+(when?when.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'');
      }
    }
  });
})();

/* ========== F1: LATEST RESULT + STANDINGS (Jolpi/Ergast API) ========== */
(function(){
  var stand=document.getElementById('f1-standings');
  var title=document.getElementById('f1-race-title');
  if(!stand&&!title)return;
  var COLORS={
    'Mercedes':'#27F4D2','Red Bull':'#3671C6','McLaren':'#FF8000','Ferrari':'#E8002D',
    'Aston Martin':'#358C75','Alpine F1 Team':'#FF87BC','Alpine':'#FF87BC','Williams':'#64C4FF',
    'Haas F1 Team':'#B6BABD','Haas':'#B6BABD',
    'Sauber':'#00E48F','Kick Sauber':'#00E48F','Audi':'#C00000','Cadillac':'#B5A36A','Cadillac F1 Team':'#B5A36A',
    'RB':'#6692FF','RB F1 Team':'#6692FF','Racing Bulls':'#6692FF','Visa Cash App RB':'#6692FF','VCARB':'#6692FF',
  };
  var PC={1:'p1',2:'p2',3:'p3'};
  function setSeason(y){
    ['f1-season','hf-season'].forEach(function(id){var e=document.getElementById(id);if(e)e.textContent=y;});
  }
  if(stand){
    svJSON('https://api.jolpi.ca/ergast/f1/current/driverStandings.json').then(function(data){
      var lists=data.MRData&&data.MRData.StandingsTable&&data.MRData.StandingsTable.StandingsLists;
      if(!lists||!lists.length)throw new Error('empty');
      var list=lists[0];
      setSeason(list.season);
      var hd='<div class="stand-hd">'+svEsc(list.season)+' Drivers Championship — After Rnd '+svEsc(list.round)+'</div>';
      var leader=parseFloat(list.DriverStandings[0]&&list.DriverStandings[0].points)||0;
      var rows=list.DriverStandings.slice(0,10).map(function(s){
        var pos=parseInt(s.position,10);
        var con=s.Constructors&&s.Constructors[0];
        var team=con?con.name:'';
        var col=COLORS[team]||'#888';
        var gap=pos===1?'—':'-'+(leader-parseFloat(s.points));
        return'<div class="srow">'
          +'<div class="spos'+(PC[pos]?' '+PC[pos]:'')+'">'+pos+'</div>'
          +'<div><div class="sdrv-n">'+svEsc(s.Driver.givenName+' '+s.Driver.familyName)+'</div>'
          +'<div class="sdrv-t"><span class="tdot" style="background:'+col+'"></span>'+svEsc(team)+'</div></div>'
          +'<div class="spts">'+svEsc(s.points)+'</div>'
          +'<div class="schg same">'+gap+'</div></div>';
      }).join('');
      stand.innerHTML=hd+rows;
    }).catch(function(){
      stand.innerHTML='<div class="stand-hd">Drivers Championship</div><div class="sc-empty">Standings unavailable — try again shortly</div>';
    });
  }
  if(title){
    svJSON('https://api.jolpi.ca/ergast/f1/current/last/results.json').then(function(data){
      var rt=data.MRData&&data.MRData.RaceTable;
      var race=rt&&rt.Races&&rt.Races[0];
      if(!race||!race.Results||!race.Results.length)throw new Error('empty');
      var r=race.Results,w=r[0],p2=r[1],p3=r[2];
      var wn=w.Driver.givenName+' '+w.Driver.familyName;
      var d=new Date(race.date+'T12:00:00Z');
      document.getElementById('f1-race-label').textContent=
        'Round '+race.round+' — '+race.raceName+', '+race.Circuit.Location.locality+' — '
        +d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
      title.textContent=w.Driver.familyName+' Wins the '+race.raceName;
      var desc=wn+' ('+(w.Constructor&&w.Constructor.name||'')+') took victory from P'+w.grid+' on the grid';
      if(p2)desc+=', ahead of '+p2.Driver.givenName+' '+p2.Driver.familyName;
      if(p3)desc+=' and '+p3.Driver.givenName+' '+p3.Driver.familyName;
      document.getElementById('f1-race-desc').textContent=desc+'.';
      var cell=function(v,k){return'<div><div class="f1-nv">'+svEsc(v)+'</div><div class="f1-nk">'+k+'</div></div>';};
      document.getElementById('f1-race-nums').innerHTML=
        cell(w.Driver.code||w.Driver.familyName,'Winner')
        +cell(w.Time&&w.Time.time?w.Time.time.replace(/\.\d+$/,''):'—','Race Time')
        +cell(p2&&p2.Time&&p2.Time.time?p2.Time.time:'—','Gap to P2');
    }).catch(function(){
      title.textContent='Formula 1 — Results & Standings';
    });
  }
})();
