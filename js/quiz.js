(function(){
var card=$('card'),who=Store.get('who')||CONFIG.name,Q=CONFIG.quiz;
function q1(){
  card.innerHTML="<div class='big'>🔒</div><h2>Quick security check</h2><p>Are you <b>"+esc(CONFIG.from)+"’s</b> girlfriend?</p><div class='row'><button id='y'>Yes 💕</button><button id='n' class='alt'>No</button></div>";
  $('y').onclick=q2;
  $('n').onclick=function(){
    card.innerHTML="<div class='big'>🕵️</div><h2>Hmm, suspicious…</h2><p>Only "+esc(CONFIG.from)+"’s girl can come in. I think you’re just shy, "+esc(who)+"! 😂</p><button id='y2'>Okay, it’s me 🙈</button>";
    shake(card);$('y2').onclick=q2;
  };
}
function q2(){
  var opts=Q.options.slice();
  for(var i=opts.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=opts[i];opts[i]=opts[j];opts[j]=t;}
  var h="<div class='big'>💭</div><h2>Last question!</h2><p>"+esc(Q.question)+"</p><div class='opts'>";
  opts.forEach(function(o,i){h+="<button data-i='"+i+"'>"+esc(o.text)+"</button>";});
  card.innerHTML=h+"</div><div class='msg' id='gm'></div>";
  Array.prototype.forEach.call(card.querySelectorAll('.opts button'),function(b){
    b.onclick=function(){
      var o=opts[+b.getAttribute('data-i')];
      if(o.correct){win();return;}
      b.disabled=true;$('gm').textContent=o.msg||'Nope! Try again 😄';shake(card);
    };
  });
}
function win(){
  card.innerHTML="<div class='big'>✅</div><h2>Verified!</h2><p>Welcome, "+esc(who)+" 💖<br>Your garden is ready…</p>";
  Garden.burst(8);
  Store.set('verified','1');
  setTimeout(function(){location.href='garden.html';},1800);
}
q1();
})();
