function $(id){return document.getElementById(id);}
function esc(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML;}
var Store={
  ok:(function(){try{sessionStorage.setItem('t','1');sessionStorage.removeItem('t');return true;}catch(e){return false;}})(),
  get:function(k){try{return sessionStorage.getItem(k);}catch(e){return null;}},
  set:function(k,v){try{sessionStorage.setItem(k,v);}catch(e){}}
};
function shake(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');}
