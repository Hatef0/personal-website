(function(){
  function setLang(l){
    if(!T[l]) l='en';
    var t=T[l], d=document.documentElement;
    d.lang=l; d.dir=(l==='fa')?'rtl':'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function(e){e.textContent=t[e.dataset.i18n]});
    document.querySelectorAll('[data-alt]').forEach(function(e){e.alt=t[e.dataset.alt]});
    document.title=t.title;
    document.querySelector('meta[name=description]').content=t.desc;
    document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.l===l))});
    try{localStorage.setItem('lang',l)}catch(e){}
  }
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.l)})});
  var q=new URLSearchParams(location.search).get('lang'), s=null;
  try{s=localStorage.getItem('lang')}catch(e){}
  setLang(q||s||'en');
})();
