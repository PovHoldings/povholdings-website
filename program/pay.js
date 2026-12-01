/* POV Program checkout panel: renders into every [data-pov-pay] element.
   Paystack payment links go in window.POV_PROGRAM_PAY = {launch:'',accelerate:'',dominate:''} */
(function(){
  var T={launch:{n:'Launch',w:'unlimited salespeople',r:'Unlimited salespeople',p:1999}};
  var fmt=function(n){return 'R'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')};
  var AP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.9-3-.8C6.9 7.3 5.5 8.2 4.7 9.6c-1.6 2.8-.4 7 1.2 9.2.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.3-2.5 1.3-2.6 0 0-2.5-1-2.5-3.7zM14.1 5.6c.6-.8 1.1-1.8 1-2.9-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2.1-.5 2.7-1.3z"/></svg>';
  var G='<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"/><path fill="#FBBC05" d="M6.4 14a6 6 0 0 1 0-3.9V7.5H3.1a10 10 0 0 0 0 9z"/><path fill="#EA4335" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.7 9.4 5.9 12 5.9z"/></svg>';
  var MC='<svg viewBox="0 0 38 24" class="mc"><circle cx="14" cy="12" r="9" fill="#EB001B"/><circle cx="24" cy="12" r="9" fill="#F79E1B"/><path fill="#FF5F00" d="M19 4.5a9 9 0 0 1 0 15 9 9 0 0 1 0-15z"/></svg>';
  var css='.pvp{max-width:540px;margin:0 auto;border-radius:28px;background:#141417;box-shadow:0 0 0 1px rgba(255,255,255,.1),0 40px 90px -40px rgba(255,140,26,.35);padding:22px 18px 20px;font-family:Manrope,system-ui,-apple-system,sans-serif;color:#f5f2ea;text-align:left}'
  +'.pvp-h{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.pvp-h b{font:800 28px/1.1 Manrope,system-ui,sans-serif!important;letter-spacing:-.02em}.pvp-h span{color:#8d8980;font:700 10.5px/1.3 Manrope,sans-serif;letter-spacing:.16em;text-transform:uppercase;text-align:right}'
  +'.pvp-t{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:18px}'
  +'.pvp-t button{display:grid;gap:7px;justify-items:center;padding:14px 4px;border-radius:18px;border:0;background:#1b1b1f;color:#cfcbc2;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);font:700 13px/1 Manrope,sans-serif!important;transition:box-shadow .2s,background .2s;-webkit-tap-highlight-color:transparent}'
  +'.pvp-t button b{font:800 clamp(19px,5.2vw,24px)/1 Manrope,system-ui,sans-serif!important;letter-spacing:-.02em;color:#f5f2ea;white-space:nowrap}'
  +'.pvp-t button[aria-pressed=true]{color:#fff;box-shadow:inset 0 0 0 2px #ff8c1a;background:rgba(255,140,26,.12)}'
  +'.pvp-s{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}'
  +'.pvp-s button{height:50px;border-radius:16px;border:0;background:#0f0f12;color:#cfcbc2;font:700 15px Manrope,sans-serif;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);cursor:pointer;-webkit-tap-highlight-color:transparent}'
  +'.pvp-s button[aria-pressed=true]{color:#fff;box-shadow:inset 0 0 0 2px #ff8c1a}'
  +'.pvp form{display:grid;gap:10px;margin-top:10px}'
  +'.pvp input{height:54px;border-radius:16px;border:1px solid rgba(255,255,255,.1);background:#0f0f12;color:#f5f2ea;padding:0 16px;font:500 16px Manrope,sans-serif;outline:none;width:100%;box-sizing:border-box}'
  +'.pvp input:focus{border-color:#ff8c1a}'
  +'.pvp-m{min-height:1.1em;margin:0;color:#f2a08a;font-size:13.5px}'
  +'.pvp-go{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:60px;border-radius:999px;border:0;background:#ff8c1a;color:#0d0d0f;font:800 17px/1 Manrope,sans-serif;cursor:pointer;box-shadow:0 16px 40px -12px rgba(255,140,26,.7);transition:transform .15s}'
  +'.pvp-go:active{transform:scale(.98)}.pvp-go svg{width:19px;height:19px;fill:currentColor;position:relative;top:-1px}'
  +'.pvp-l{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin-top:14px}'
  +'.pvp-l span{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 10px;border-radius:8px;background:#fff;color:#111;font:600 13.5px/1 Manrope,sans-serif}'
  +'.pvp-l svg{height:16px;width:auto}.pvp-l .ap path{fill:#000}.pvp-l .mc{height:17px}.pvp-l em{font:600 11px/1 Manrope,sans-serif;font-style:normal;color:#111}'
  +'.pvp-l .stl{font:800 14px/1 Manrope,sans-serif;letter-spacing:-.03em;color:#111}.pvp-l .visa{font:italic 900 15px/1 Arial,Helvetica,sans-serif;color:#1A1F71}.pvp-l .st{font:800 14px/1 Manrope,sans-serif;letter-spacing:-.02em}'
  +'@media (max-width:480px){.pvp-h{display:block}.pvp-h span{display:block;text-align:left;margin-top:8px}.pvp-h span br{display:none}}'
  +'.pvp-f{color:#8d8980;font-size:12px;text-align:center;margin:12px 0 0}.pvp-f a{color:#cfcbc2}'
  +'.pvp-2[hidden],.pvp-1[hidden]{display:none}.pvp-2 .pvp-h{display:flex!important;justify-content:space-between;align-items:center}'
  +'.pvp-back{border:0;background:none;color:#cfcbc2;font:700 13px/1 Manrope,sans-serif;cursor:pointer;padding:6px 0;text-decoration:underline;text-underline-offset:3px}'
  +'.pvp-sum{margin-top:16px;border-radius:18px;background:#0f0f12;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);padding:6px 16px}'
  +'.pvp-sum div{display:flex;justify-content:space-between;gap:14px;padding:11px 0;border-top:1px solid rgba(255,255,255,.07);font-size:14px;line-height:1.35}.pvp-sum div:first-child{border-top:0}'
  +'.pvp-sum span{color:#8d8980;white-space:nowrap}.pvp-sum b{font-weight:700;text-align:right;color:#f5f2ea}'
  +'.pvp-sum .tot{padding:14px 0}.pvp-sum .tot span{color:#f5f2ea;font-weight:800}.pvp-sum .tot b{font:800 22px/1 Manrope,sans-serif;color:#ff8c1a}'
  +'.pvp-lbl{margin:18px 0 10px;font:800 11px/1 Manrope,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#8d8980}'
  +'.pvp-pm{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
  +'.pvp-pm button{display:flex;align-items:center;gap:10px;min-height:58px;padding:10px 14px;border-radius:16px;border:0;background:#0f0f12;color:#f5f2ea;font:700 14.5px/1.2 Manrope,sans-serif;text-align:left;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);-webkit-tap-highlight-color:transparent}'
  +'.pvp-pm button i{flex:none;width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,255,255,.3)}'
  +'.pvp-pm button[aria-checked=true]{box-shadow:inset 0 0 0 2px #ff8c1a;background:rgba(255,140,26,.1)}.pvp-pm button[aria-checked=true] i{box-shadow:inset 0 0 0 5px #ff8c1a}'
  +'.pvp-pm small{display:block;color:#8d8980;font:600 11.5px/1.2 Manrope,sans-serif;margin-top:3px}.pvp-pm svg{width:15px;height:15px;fill:currentColor;position:relative;top:2px}'
  +'.pvp-2 .pvp-go{margin-top:16px}.pvp-pm .pvp-sg{display:inline-block;margin-top:7px;padding:4px 8px;border-radius:999px;background:rgba(255,140,26,.14);color:#ffb066;font:800 10px/1.2 Manrope,sans-serif;font-style:normal;letter-spacing:.04em}'
  +'.pvp-inv{margin-top:14px;border-radius:16px;background:#0f0f12;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}'
  +'.pvp-inv summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 16px;font:700 14px/1.3 Manrope,sans-serif;color:#cfcbc2}.pvp-inv summary::-webkit-details-marker{display:none}'
  +'.pvp-inv summary b{color:#ff8c1a;white-space:nowrap}.pvp-inv[open] summary b{color:#8d8980}'
  +'.pvp-inv .in{display:grid;gap:10px;padding:0 16px 16px}.pvp-inv button{height:48px;border-radius:999px;border:0;background:#f5f2ea;color:#0d0d0f;font:800 14.5px/1 Manrope,sans-serif;cursor:pointer}'
  +'.pvp-inv p{margin:0;font-size:13px;color:#8d8980}'
  +'@media (max-width:380px){.pvp-pm{grid-template-columns:1fr}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var root=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/program\/pay\.js.*$/,''):'/';
  var attr={};try{var q=new URLSearchParams(location.search);['utm_source','utm_medium','utm_campaign','utm_content','fbclid'].forEach(function(k){if(q.get(k))attr[k]=q.get(k)})}catch(_){}
  function ev(name,params,fb){try{if(window.gtag)gtag('event',name,params)}catch(_){}try{if(window.fbq&&fb)fbq('track',fb,params)}catch(_){}}
  var started=false;
  function mount(box){
    var cur=box.getAttribute('data-tier')||'launch',dep='New vehicles';
    try{var bq=new URLSearchParams(location.search).get('buy');if(T[bq])cur=bq}catch(_){}
    box.innerHTML='<div class="pvp"><div class="pvp-1"><div class="pvp-h"><b>Choose &amp; pay</b><span>Per department<br> · per month</span></div>'
      +'<div class="pvp-t" role="group" aria-label="Package" style="grid-template-columns:repeat('+Object.keys(T).length+',1fr)">'+Object.keys(T).map(function(k){return '<button type="button" data-t="'+k+'">'+T[k].n+'<b>'+fmt(T[k].p)+'</b>'+T[k].r+'</button>'}).join('')+'</div>'
      +'<div class="pvp-s" role="group" aria-label="Department"><button type="button" data-d="New vehicles">New vehicles</button><button type="button" data-d="Pre-owned">Pre-owned</button></div>'
      +'<form novalidate><input data-f="dl" autocomplete="organization" placeholder="Dealership" maxlength="80" aria-label="Dealership"><input data-f="nm" autocomplete="name" placeholder="Your name" maxlength="60" aria-label="Your name"><input data-f="ph" type="tel" autocomplete="tel" placeholder="Mobile number" maxlength="20" aria-label="Mobile number">'
      +'<p class="pvp-m" aria-live="polite"></p><button class="pvp-go" type="submit">Continue to checkout · <span class="pvp-a"></span></button></form>'
      +'<div class="pvp-l" aria-label="Payment methods"><span>'+AP.replace('<svg ','<svg class="ap" ')+'Pay</span><span class="stl">stitch</span><span class="visa">VISA</span><span>'+MC+'<em>mastercard</em></span><span class="st">paystack</span></div>'
      +'<p class="pvp-f">Monthly · <a href="'+root+'legal.html#refunds">Terms &amp; cancellations</a></p></div><div class="pvp-2" hidden></div></div>';
    var $=function(s){return box.querySelector(s)};
    function pick(t){cur=t;$('.pvp-a').textContent=fmt(T[t].p);box.querySelectorAll('.pvp-t button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===t)})}
    function setDep(d){dep=d;box.querySelectorAll('.pvp-s button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.d===d)})}
    function begin(){if(started)return;started=true;ev('begin_checkout',{item_name:'POV Program '+T[cur].n,value:T[cur].p,currency:'ZAR'},'InitiateCheckout')}
    box.querySelectorAll('.pvp-t button').forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.t);begin()})});
    box.querySelectorAll('.pvp-s button').forEach(function(b){b.addEventListener('click',function(){setDep(b.dataset.d)})});
    box.querySelectorAll('input').forEach(function(i){i.addEventListener('focus',begin)});
    if(!T[cur])cur=Object.keys(T)[0];pick(cur);setDep(dep);
    box._pick=pick;
    var PM=[{k:'paystack',n:'Paystack',d:'Card · Apple Pay · Instant EFT',sg:'Suggested: monthly subscription'},{k:'stitch',n:'Stitch',d:'Pay by bank',sg:'Suggested: 12 months upfront'}];
    var YEAR=function(p){return Math.round(p*12*0.8)};
    var pm='paystack',info={};
    function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
    function step2(){var x=T[cur],two=$('.pvp-2');
      two.innerHTML='<div class="pvp-h"><b>Checkout</b><button type="button" class="pvp-back">Edit details</button></div>'
        +'<div class="pvp-sum"><div><span>Package</span><b>POV Program · '+x.n+'<br><small style="color:#8d8980;font-weight:600">'+x.r+' · per department</small></b></div>'
        +'<div><span>Department</span><b>'+esc(dep)+'</b></div><div><span>Dealership</span><b>'+esc(info.dl)+'</b></div><div><span>Contact</span><b>'+esc(info.nm)+' · '+esc(info.ph)+'</b></div>'
        +'<div><span>Billing</span><b class="pvp-bil">Monthly · no setup fee</b></div><div class="tot"><span>Total today</span><b class="pvp-tot">'+fmt(x.p)+'</b></div></div>'
        +'<p class="pvp-lbl">Payment method</p><div class="pvp-pm" role="radiogroup" aria-label="Payment method">'
        +PM.map(function(o){return '<button type="button" role="radio" data-pm="'+o.k+'"><i></i><span>'+o.n+'<small>'+o.d+'</small><em class="pvp-sg">'+o.sg+'</em></span></button>'}).join('')+'</div>'
        +'<button class="pvp-go pvp-pay" type="button">Pay '+fmt(x.p)+' securely</button>'
        +'<p class="pvp-f"><span class="pmn"></span> · <a href="'+root+'legal.html#refunds">Terms &amp; cancellations</a></p>'
        +'<details class="pvp-inv"><summary><span>Prefer to pay by EFT on invoice?</span><b>Request invoice</b></summary><div class="in"><input data-f="em" type="email" autocomplete="email" placeholder="Email for the invoice" maxlength="80" aria-label="Email for the invoice"><button type="button" class="pvp-ib">Send invoice request</button><p class="pvp-im" aria-live="polite">We email your invoice within one working day.</p></div></details>';
      function setPm(k){pm=k;two.querySelectorAll('[data-pm]').forEach(function(b){b.setAttribute('aria-checked',b.dataset.pm===k)});
        var yr=k==='stitch',amt=yr?YEAR(x.p):x.p;
        two.querySelector('.pvp-bil').textContent=yr?'12 months upfront · save 20%':'Monthly · no setup fee';
        two.querySelector('.pvp-tot').textContent=fmt(amt);
        two.querySelector('.pvp-pay').textContent=yr?'Pay '+fmt(amt)+' with Stitch':'Subscribe · '+fmt(amt)+'/month';
        two.querySelector('.pmn').textContent=yr?'Secure bank payment by Stitch. Covers 12 months':'Secure monthly subscription by Paystack. Cancel anytime'}
      two.querySelectorAll('[data-pm]').forEach(function(b){b.addEventListener('click',function(){setPm(b.dataset.pm)})});setPm(pm);
      two.querySelector('.pvp-back').addEventListener('click',function(){two.hidden=true;$('.pvp-1').hidden=false;box.scrollIntoView({block:'center'})});
      two.querySelector('.pvp-pay').addEventListener('click',function(){
        ev('add_payment_info',{item_name:'POV Program '+x.n,value:pm==='stitch'?YEAR(x.p):x.p,currency:'ZAR',payment_type:pm},'AddPaymentInfo');
        var L=window.POV_PROGRAM_PAY||{},link=pm==='stitch'?L.stitch12:L[cur];
        if(link){location.href=link;return}
        var tag=attr.utm_campaign?'\n[ad: '+attr.utm_campaign+']':'';
        var txt='Hi POV, I want POV Program.\n\n'+x.n+' ('+x.w+') '+fmt(x.p)+'/month\n'+dep+'\nDealership: '+info.dl+'\nName: '+info.nm+'\nMobile: '+info.ph+'\nPay with: '+(pm==='stitch'?'Stitch, 12 months upfront '+fmt(YEAR(x.p)):'Paystack, monthly subscription')+tag;
        ev('generate_lead',{method:'program_checkout',value:x.p,currency:'ZAR'},'Lead');
        window.open('https://wa.me/27786880944?text='+encodeURIComponent(txt),'_blank','noopener')});
      two.querySelector('.pvp-ib').addEventListener('click',function(){var em=two.querySelector('[data-f=em]').value.trim(),im=two.querySelector('.pvp-im');
        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){im.style.color='#f2a08a';im.textContent='Please enter a valid email address.';return}
        var body='Please send an invoice for POV Program.\n\nPackage: '+x.n+' ('+x.w+') '+fmt(x.p)+' per month\nDepartment: '+dep+'\nDealership: '+info.dl+'\nName: '+info.nm+'\nMobile: '+info.ph+'\nInvoice email: '+em;
        ev('generate_lead',{method:'invoice_request',value:x.p,currency:'ZAR'},'Lead');
        location.href='mailto:info@povholdings.co.za?subject='+encodeURIComponent('Invoice request: POV Program, '+info.dl)+'&body='+encodeURIComponent(body);
        im.style.color='#9be3b4';im.textContent='Your email app has opened with the request. Press send and we will email your invoice within one working day.'});
      $('.pvp-1').hidden=true;two.hidden=false;
      var r=box.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.4)box.scrollIntoView({behavior:'smooth',block:'start'});
    }
    $('form').addEventListener('submit',function(e){e.preventDefault();var g=function(f){return $('[data-f='+f+']').value.trim()},m=$('.pvp-m');
      if(!g('dl')||!g('nm')||!g('ph')){m.style.color='#f2a08a';m.textContent='Please fill in all three.';return}
      m.textContent='';info={dl:g('dl'),nm:g('nm'),ph:g('ph')};begin();step2();
    });
  }
  function init(){document.querySelectorAll('[data-pov-pay]').forEach(mount);
    // any element with data-pick="tier" selects that tier and scrolls to the panel
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-pick]');if(!a)return;var box=document.querySelector('[data-pov-pay]');if(!box)return;e.preventDefault();box._pick&&box._pick(a.getAttribute('data-pick'));box.scrollIntoView({behavior:'smooth',block:'center'})});
    try{if(new URLSearchParams(location.search).get('buy')){var b=document.querySelector('[data-pov-pay]');if(b)setTimeout(function(){b.scrollIntoView({block:'center'})},300)}}catch(_){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
