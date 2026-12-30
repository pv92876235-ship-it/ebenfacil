/* =====================================================================
   EbenFacil · DADOS DO SITE
   Este arquivo é PÚBLICO (qualquer pessoa pode abrir). Não coloque aqui
   anotações internas, nomes de clientes ou custos.
   Para mudar preço, modelo, WhatsApp ou endereço, edite só este arquivo.
   ===================================================================== */
window.EBEN = {
  // ---- Fase -------------------------------------------------------------
  // false = pré-lançamento: botões viram "Entrar na lista de espera"
  // true  = lançado: botões viram "Criar minha conta" (precisa da área do cliente ligada)
  lancado: true,

  // ---- Lista de espera (leads) -----------------------------------------
  // Endereço do "App da Web" do Apps Script da planilha de leads
  // (passo a passo em ferramentas/planilha-leads-LEIA.md).
  // OBRIGATÓRIO antes de publicar: vazio = os cadastros NÃO são salvos.
  leadsUrl: "https://script.google.com/macros/s/AKfycbwdlOdf2kV4MODdcSfXhfsBzTfyjSLyug9T_dBBsLUn8oLZFo9i0XqVKi9b0Px2LNuwrw/exec",
  site: "https://ebenfacil.com.br",

  // ---- Anúncios ---------------------------------------------------------
  // Número do Pixel da Meta (Gerenciador de Eventos). Só números. Vazio = desligado.
  pixel: "2581170859058667",

  // ---- Área do cliente (Supabase) --------------------------------------
  // Project URL e "publishable key" (começa com sb_publishable_). Essa chave pode
  // ser pública. NUNCA coloque aqui a secret key nem nada do Mercado Pago.
  // Vazio = as páginas de login mostram "em preparação".
  supabaseUrl: "https://fhifxilzmquexvrkdqte.supabase.co",
  supabaseChave: "sb_publishable_kAkW3zTZsk4lAYYUFGQ_TA_wIIiQ6TD",

  // ---- Loja ---------------------------------------------------------------
  // Campo vazio = o site esconde o que depende dele.
  // Sem whatsapp, o botão de contato vai para o Instagram (ou para o e-mail).
  // Sem endereco, a seção "Loja" some. Sem cnpj, o CNPJ some do rodapé.
  // Para lançar (lancado: true), o whatsapp precisa estar preenchido.
  whatsapp: "5569992394453",                         // só números: 55 + DDD + número, ex.: "5569999990000"
  whatsappTexto: "(69) 99239-4453",                    // como aparece no site, ex.: "(69) 99999-0000"
  endereco: "Rua Madressilva, 3648, Loja 01, Conceição · Porto Velho, RO · CEP 76808-330",                         // ex.: "Av. Jorge Teixeira, 1000 · Porto Velho, RO"
  horario: "Seg a sáb, 9h às 19h",
  cnpj: "70.833.247/0001-74",                             // ex.: "00.000.000/0001-00"
  razaoSocial: "J G A Rodrigues Comércio de Telefonia e Comunicação",
  email: "ebenfacil.adm@gmail.com",     // aparece na política de privacidade
  instagram: "ebenfacil",               // sem @. Vazio = esconde
  dadosDeExemplo: false,                // true = avisa que os preços são de exemplo

  // ---- Regras do plano --------------------------------------------------
  entrada: 0,           // Pix de entrada (R$). 0 = sem entrada: o primeiro Pix já ativa o plano
  pixMinimo: 3,         // menor depósito aceito (R$)
  prazoDias: 730,       // 24 meses
  bonus: 100,           // bônus no primeiro depósito (R$). O valor que vale é o do Supabase: bonus_valor()

  // ---- iPhones à venda ----------------------------------------------------
  // [nome, armazenamento, preço em R$, foto, "lacrado" ou "seminovo"]
  // foto = nome do arquivo em img/modelos/ (sem o .webp). Vazio = desenho genérico.
  // Seminovo: escrever só "seminovo", sem porcentagem de bateria.
  // Mudou aqui? Mude também a tabela "modelos" no Supabase (área do cliente).
  modelos: [
    ["iPhone 12", "128GB", 1900, "12", "seminovo"],
    ["iPhone 12 Pro", "128GB", 2400, "12-pro-max", "seminovo"],
    ["iPhone 12 Pro Max", "128GB", 2800, "12-pro-max", "seminovo"],
    ["iPhone 13", "128GB", 2600, "13", "seminovo"],
    ["iPhone 13 Pro", "128GB", 3200, "13-pro-max", "seminovo"],
    ["iPhone 13 Pro", "256GB", 3200, "13-pro-max", "seminovo"],
    ["iPhone 13 Pro Max", "128GB", 3500, "13-pro-max", "seminovo"],
    ["iPhone 13 Pro Max", "256GB", 3500, "13-pro-max", "seminovo"],
    ["iPhone 14", "128GB", 2800, "14", "seminovo"],
    ["iPhone 14", "256GB", 2800, "14", "seminovo"],
    ["iPhone 14 Pro", "128GB", 4100, "14-pro-max", "seminovo"],
    ["iPhone 14 Pro", "256GB", 4100, "14-pro-max", "seminovo"],
    ["iPhone 14 Pro Max", "128GB", 4400, "14-pro-max", "seminovo"],
    ["iPhone 14 Pro Max", "256GB", 4400, "14-pro-max", "seminovo"],
    ["iPhone 15", "128GB", 3800, "15", "seminovo"],
    ["iPhone 15", "256GB", 3800, "15", "seminovo"],
    ["iPhone 15 Pro", "256GB", 4600, "15-pro-max", "seminovo"],
    ["iPhone 15 Pro Max", "256GB", 4800, "15-pro-max", "seminovo"],
    ["iPhone 16", "128GB", 4400, "16", "seminovo"],
    ["iPhone 16 Pro", "256GB", 5200, "16-pro", "seminovo"],
    ["iPhone 16 Pro Max", "256GB", 5600, "16-pro-max", "seminovo"],
    ["iPhone 17", "256GB", 6200, "17", "seminovo"],
    ["iPhone 17", "256GB", 6800, "17", "lacrado"],
    ["iPhone 17 Pro", "256GB", 6999, "17-pro", "lacrado"],
    ["iPhone 17 Pro Max", "256GB", 7399, "17-pro-max", "lacrado"],
    ["iPhone 18 Pro Max", "256GB", 9799, "18-pro-max", "lacrado"],
    ["iPhone 18 Pro Max", "512GB", 11800, "18-pro-max", "lacrado"]
  ],
  modeloInicial: 22,    // posição na lista acima (0 = primeiro)

  // ---- Upgrade: quanto vale o usado (estado "Ótimo") ---------------------
  usados: [
    ["iPhone 11", 900],
    ["iPhone 12", 1200],
    ["iPhone 13", 1600],
    ["iPhone 14", 2000],
    ["iPhone 15", 2600],
    ["iPhone 15 Pro Max", 3600],
    ["iPhone 16 Pro Max", 4800]
  ],
  // [estado, quanto do valor acima vale]
  estados: [["Ótimo", 1], ["Bom", 0.85], ["Com marcas", 0.65]]
};

// endereço sem ".html" na barra do navegador (/painel.html vira /painel)
if (/\.html$/.test(location.pathname) && location.protocol !== "file:") history.replaceState(null, "", location.pathname.replace(/(index)?\.html$/, "") + location.search + location.hash);
