(function(){var b=document.querySelector(".menubtn"),m=document.getElementById("mobilemenu");if(!b||!m)return;
function set(o){m.hidden=!o;b.setAttribute("aria-expanded",o?"true":"false");b.textContent=o?"Close":"Menu";document.documentElement.style.overflow=o?"hidden":""}
b.addEventListener("click",function(){set(m.hidden)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!m.hidden){set(false);b.focus()}});
m.addEventListener("click",function(e){if(e.target.tagName==="A"){set(false)}});
window.addEventListener("resize",function(){if(window.innerWidth>900&&!m.hidden){set(false)}});})();
