(function(){
if(Store.ok&&!Store.get('verified')){location.replace('index.html');return;}
$('nm').textContent=CONFIG.name;
$('sub').textContent=CONFIG.subtitle;
var L=$('letter');
function reveal(){
  Array.prototype.forEach.call(L.querySelectorAll('p'),function(p,k){setTimeout(function(){p.classList.add('in');},250+k*800);});
  L.scrollTop=0;
}
$('open').onclick=function(){
  $('hero').style.display='none';
  L.style.display='block';
  var h='<p>Dear '+esc(CONFIG.name)+',</p>';
  CONFIG.lines.forEach(function(l){h+='<p>'+esc(l)+'</p>';});
  h+='<p class="sig">Yours always,<br>'+esc(CONFIG.from)+' 🌹</p>';
  h+='<p class="center"><button id="more">Things I love about you ✨</button></p>';
  L.innerHTML=h;reveal();Garden.burst(8);
  $('more').onclick=function(){
    var r='<p>Things I love about you, '+esc(CONFIG.name)+':</p>';
    CONFIG.reasons.forEach(function(x){r+='<p>🌸 '+esc(x)+'</p>';});
    r+='<p class="sig">Happy birthday, '+esc(CONFIG.name)+' 💖</p>';
    L.innerHTML=r;reveal();Garden.burst(10);
  };
};
})();
