(function(){
function go(){
  if(!$('gk').checked){$('gm').textContent='You have to promise to smile first 😤';shake($('card'));return;}
  Store.set('who',$('gn').value.trim()||CONFIG.name);
  location.href='quiz.html';
}
$('gs').onclick=go;
$('gn').addEventListener('keydown',function(e){if(e.key==='Enter')go();});
})();
