/* TutorCall: scene dividers injected outside React (keeps arena grid intact) */
(function(){
  var DIVS=[
    ["d1","Девочка с журналом у закрытой двери и светящиеся песочные часы, рядом прозрачная тень-мальчик","Дверь закрылась раньше…"],
    ["d2","Девочка с журналом смотрит в зеркало, где отражаются две одинаковые голубые тени","Две одинаковые тени"],
    ["d3","Девочка показывает на себя, а тень-мальчик повторяет жест, повернувшись спиной","Тень копирует не того"],
    ["d4","Девочка с фонарём и журналом идёт по коридору, который становится всё темнее","Какой коридор темнее?"],
    ["d5","Вечером девочка пишет в журнале при свече, а тень-мальчик машет ей из окна","Запись закрыта"]
  ];
  function mk(i){var d=DIVS[i];var f=document.createElement("figure");f.className="kl-divider mx-auto my-10 max-w-3xl";f.setAttribute("data-divider",d[0]);
    var fr=document.createElement("div");fr.className="kl-divframe";
    var im=document.createElement("img");im.src="images/"+d[0]+".webp";im.alt=d[1];im.loading="lazy";im.width=1280;im.height=720;
    var c=document.createElement("figcaption");c.className="kl-divcap font-hand";c.textContent=d[2];
    fr.appendChild(im);fr.appendChild(c);f.appendChild(fr);return f;}
  function has(n){return document.querySelector('[data-divider="'+n+'"]');}
  function place(){
    var main=document.querySelector("main"); if(!main) return;
    var grid=null; main.querySelectorAll("div.grid").forEach(function(g){ if(!grid && g.querySelector(":scope > * ") && /Миссия 1/.test(g.textContent) && g.children.length>=4 && g.className.indexOf("lg:grid-cols-2")>=0) grid=g; });
    if(grid){
      var cards=[].filter.call(grid.children,function(c){return !c.hasAttribute("data-divider");});
      var sec=grid.parentElement;
      if(!has("d1")) sec.parentElement.insertBefore(mk(0),sec);
      if(cards.length>=4 && !has("d2")) grid.insertBefore(mk(1),cards[2]);
      if(!has("d3")) sec.parentElement.insertBefore(mk(2),sec.nextSibling);
    }
    var main2=main;
    var refl=null; main2.querySelectorAll(":scope > div").forEach(function(d){ if(!refl && /Рефлексия/.test(d.textContent) && d.textContent.length<3000) refl=d; });
    var code=document.getElementById("klCode");
    if(code && !has("d4")) main2.insertBefore(mk(3),code);
    var foot=main2.querySelector(":scope > footer");
    if(foot && !has("d5")) main2.insertBefore(mk(4),foot);
  }
  var pending=false;
  function schedule(){ if(pending) return; pending=true; requestAnimationFrame(function(){pending=false; place();}); }
  new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
  schedule();
})();
