/* City of Bellgrave: theme switch (Auto / Light / Dark, remembered) and the phone menu. */
(function(){
  var root=document.documentElement, KEY="bellgrave-theme";
  var ICON={auto:'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 2a6 6 0 0 1 0 12z" fill="currentColor"/></svg>',
            light:'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3.2" fill="currentColor"/><g stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M3 13l1.4-1.4M11.6 4.4 13 3"/></g></svg>',
            dark:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 1.8A6.3 6.3 0 1 0 14.2 10 5.2 5.2 0 0 1 10.5 1.8z" fill="currentColor"/></svg>'};
  var NAME={auto:"Auto",light:"Light",dark:"Dark"}, NEXT={auto:"light",light:"dark",dark:"auto"};
  function get(){try{return localStorage.getItem(KEY)||"auto"}catch(e){return "auto"}}
  function set(m){
    if(m==="auto") root.removeAttribute("data-theme"); else root.setAttribute("data-theme",m);
    try{ m==="auto"?localStorage.removeItem(KEY):localStorage.setItem(KEY,m) }catch(e){}
    document.querySelectorAll(".theme").forEach(function(b){
      b.innerHTML=ICON[m]+"<span>Theme: "+NAME[m]+"</span>";
      b.setAttribute("aria-label","Colour theme: "+NAME[m]+". Switch to "+NAME[NEXT[m]]);
    });
  }
  document.querySelectorAll(".theme").forEach(function(b){ b.addEventListener("click",function(){ set(NEXT[get()]) }) });
  set(get());

  var btn=document.querySelector(".navbtn"), bar=document.getElementById("nav");
  if(btn&&bar){
    btn.addEventListener("click",function(){
      var open=!bar.classList.contains("open");
      bar.classList.toggle("open",open); btn.setAttribute("aria-expanded",String(open));
    });
    bar.addEventListener("click",function(e){ if(e.target.closest("a")){ bar.classList.remove("open"); btn.setAttribute("aria-expanded","false") } });
  }
})();
