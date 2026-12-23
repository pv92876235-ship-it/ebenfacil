/* EbenFacil · Pixel da Meta (anúncios do Instagram e Facebook).
   O número fica em dados.js (pixel). Vazio = nada carrega e nenhum aviso aparece.
   Só liga depois que a pessoa aceita. Não envia nome, telefone, e-mail, CPF nem renda. */
(function(){
  const ID=String((window.EBEN||{}).pixel||"").replace(/\D/g,"");
  const K="eben_cookies",ler=()=>{try{return localStorage.getItem(K)}catch(e){return null}},gravar=v=>{try{localStorage.setItem(K,v)}catch(e){}};
  const fila=[];let ligado=false;
  window.ebenEvento=(nome,dados)=>{if(!ID)return;if(ligado)window.fbq("track",nome,dados||{});else if(ler()!=="nao")fila.push([nome,dados])};
  if(!ID)return;
  function liga(){
    if(ligado)return;ligado=true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
    (window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    fbq("set","autoConfig",false,ID);          // sem leitura automática de botões e campos
    fbq("init",ID);fbq("track","PageView");
    fila.splice(0).forEach(x=>fbq("track",x[0],x[1]||{}));
  }
  function avisa(){
    if(document.getElementById("ck"))return;
    const st=document.createElement("style");
    st.textContent=`#ck{position:fixed;z-index:90;left:16px;right:16px;bottom:16px;max-width:460px;padding:18px 20px;border-radius:20px;background:#fff;color:#0f231d;border:1px solid #e3eae6;box-shadow:0 22px 44px -18px rgba(15,35,29,.45);font:15px/1.5 Inter,system-ui,sans-serif}
#ck p{margin:0 0 14px}#ck a{color:#003d30}#ck div{display:flex;gap:10px}#ck button{flex:1;min-height:46px;border-radius:999px;border:1.5px solid #003d30;background:#fff;color:#003d30;font:600 15px Poppins,sans-serif;cursor:pointer}#ck button[data-c=sim]{background:#003d30;color:#fff}`;
    document.head.appendChild(st);
    const d=document.createElement("div");d.id="ck";d.setAttribute("role","region");d.setAttribute("aria-label","Aviso de cookies");
    d.innerHTML=`<p>Podemos usar cookies da Meta para saber quais anúncios funcionam? <a href="privacidade.html#cookies">Saiba mais</a></p><div><button type="button" data-c="nao">Recusar</button><button type="button" data-c="sim">Aceitar</button></div>`;
    d.addEventListener("click",e=>{const c=e.target.dataset.c;if(!c)return;const antes=ler();gravar(c);d.remove();if(c==="sim")liga();else{fila.length=0;if(antes==="sim")location.reload()}});
    document.body.appendChild(d);
  }
  const r=ler();if(r==="sim")liga();else if(r!=="nao")avisa();
  document.addEventListener("click",e=>{if(e.target.closest("[data-cookies]")){e.preventDefault();avisa()}});
})();
