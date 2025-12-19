function abrirPix(){document.getElementById('modalPix').style.display='flex'}
function fecharPix(){document.getElementById('modalPix').style.display='none'}
function copiarPixFallback(){
  const t=document.createElement('textarea');
  t.value=document.getElementById('pixKey').innerText;
  document.body.appendChild(t);
  t.select();
  document.execCommand('copy');
  document.body.removeChild(t);
  alert('Chave copiada (simulação)');
}
function abrirPix(){
  document.getElementById('modalPix').style.display='flex';
}

function fecharPix(){
  document.getElementById('modalPix').style.display='none';
}

function copiarPixFallback(){
  const t=document.createElement('textarea');
  t.value=document.getElementById('pixKey').innerText;
  document.body.appendChild(t);
  t.select();
  document.execCommand('copy');
  document.body.removeChild(t);
  alert('Chave copiada (simulação)');
}
