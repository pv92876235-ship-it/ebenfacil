/* EbenFacil · o que as páginas de login, conta e painel usam em comum */
const D=window.EBEN||{},$=i=>document.getElementById(i);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const brl=c=>(c/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:c%100?2:0});
const quando=t=>new Date(t).toLocaleString("pt-BR",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}).replace(".","");
const pronto=()=>{$("espera").hidden=true};
const parado=t=>{$("espera").hidden=false;$("esperaTxt").textContent=t};
const sb=D.supabaseUrl&&D.supabaseChave&&window.supabase?window.supabase.createClient(D.supabaseUrl,D.supabaseChave):null;
let avisoT;
function aviso(t){$("toast").firstElementChild.textContent=t;$("toast").hidden=false;clearTimeout(avisoT);avisoT=setTimeout(()=>$("toast").hidden=true,6000)}
function erroPt(e){
  const c=(e&&e.code)||"",m=(e&&e.message)||"";
  return {invalid_credentials:"E-mail ou senha não conferem.",email_not_confirmed:"Confirme seu e-mail pelo link que enviamos.",user_already_exists:"Já existe uma conta com esse e-mail. Tente entrar.",
    weak_password:"Escolha uma senha mais forte, com letras e números.",same_password:"Escolha uma senha diferente da atual.",over_email_send_rate_limit:"Muitos e-mails em pouco tempo. Espere um pouco e tente de novo.",
    over_request_rate_limit:"Muitas tentativas. Espere um pouco.",email_address_invalid:"Confira o e-mail.",user_banned:"Esta conta foi encerrada. Fale com a gente pelo WhatsApp."}[c]||(c==="P0001"?m:"Não deu certo agora. Confira sua internet e tente de novo.");
}
/* abre a página só para quem está logado */
async function logado(){
  if(!sb){parado("A área do cliente está em preparação. Volte em breve.");return null}
  const {data,error}=await sb.auth.getUser();
  if(error||!data.user){if(error&&error.name==="AuthRetryableFetchError"){parado("Sem conexão. Confira sua internet e recarregue a página.");return null}location.replace("entrar.html");return null}
  return data.user;
}
if($("sair"))$("sair").onclick=async()=>{if(sb)await sb.auth.signOut({scope:"local"});location.replace("entrar.html")};
