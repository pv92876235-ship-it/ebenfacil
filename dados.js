/* =====================================================================
   EbenFacil · DADOS DO SITE
   Este arquivo é PÚBLICO (qualquer pessoa pode abrir). Não coloque aqui
   anotações internas, nomes de clientes ou custos.
   Para mudar preço, modelo, WhatsApp ou endereço, edite só este arquivo.
   ===================================================================== */
window.EBEN = {
  // ---- Fase -------------------------------------------------------------
  // false = pré-lançamento: botões viram "Entrar na lista de espera"
  // true  = lançado: botões viram "Começar pelo WhatsApp"
  lancado: false,

  // ---- Lista de espera (leads) -----------------------------------------
  // Endereço do "App da Web" do Apps Script da planilha de leads
  // (passo a passo em ferramentas/planilha-leads-LEIA.md).
  // OBRIGATÓRIO antes de publicar: vazio = os cadastros NÃO são salvos.
  leadsUrl: "https://script.google.com/macros/s/AKfycbwdlOdf2kV4MODdcSfXhfsBzTfyjSLyug9T_dBBsLUn8oLZFo9i0XqVKi9b0Px2LNuwrw/exec",
  site: "https://ebenfacil.com.br",

  // ---- Loja ---------------------------------------------------------------
  // Campo vazio = o site esconde o que depende dele.
  // Sem whatsapp, o botão de contato vai para o Instagram (ou para o e-mail).
  // Sem endereco, a seção "Loja" some. Sem cnpj, o CNPJ some do rodapé.
  // Para lançar (lancado: true), o whatsapp precisa estar preenchido.
  whatsapp: "",                         // só números: 55 + DDD + número, ex.: "5569999990000"
  whatsappTexto: "",                    // como aparece no site, ex.: "(69) 99999-0000"
  endereco: "",                         // ex.: "Av. Jorge Teixeira, 1000 · Porto Velho, RO"
  horario: "Seg a sáb, 9h às 19h",
  cnpj: "70.833.247/0001-74",                             // ex.: "00.000.000/0001-00"
  razaoSocial: "J G A Rodrigues Comércio de Telefonia e Comunicação",
  email: "ebenfacil.adm@gmail.com",     // aparece na política de privacidade
  instagram: "ebenfacil",               // sem @. Vazio = esconde
  dadosDeExemplo: true,                 // true = avisa que os preços são de exemplo

  // ---- Regras do plano --------------------------------------------------
  entrada: 50,          // Pix de entrada que ativa o plano (R$)
  pixMinimo: 5,         // menor depósito aceito (R$)
  prazoDias: 730,       // 24 meses

  // ---- iPhones novos à venda ---------------------------------------------
  // [nome, armazenamento, preço em R$, foto]
  // foto = nome do arquivo em img/modelos/ (sem o .webp). Vazio = desenho genérico.
  modelos: [
    ["iPhone 12", "128GB", 2599, "12"],
    ["iPhone 12 Pro Max", "128GB", 3299, "12-pro-max"],
    ["iPhone 13", "128GB", 2999, "13"],
    ["iPhone 13 Pro Max", "128GB", 3999, "13-pro-max"],
    ["iPhone 14", "128GB", 3499, "14"],
    ["iPhone 14 Pro Max", "256GB", 4499, "14-pro-max"],
    ["iPhone 15", "128GB", 4199, "15"],
    ["iPhone 15 Pro Max", "256GB", 5499, "15-pro-max"],
    ["iPhone 16", "128GB", 4899, "16"],
    ["iPhone 16 Pro", "256GB", 5799, "16-pro"],
    ["iPhone 16 Pro Max", "256GB", 6499, "16-pro-max"],
    ["iPhone 17", "256GB", 5499, "17"],
    ["iPhone 17 Pro", "256GB", 6999, "17-pro"],
    ["iPhone 17 Pro Max", "256GB", 7499, "17-pro-max"]
  ],
  modeloInicial: 13,    // posição na lista acima (0 = primeiro)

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
