/* Captura de leads (pedido da coordenação na reunião de 09/12/2026).
   1. Guarda a origem da visita (UTMs e ids de clique do Google e da Meta) na chegada ao site, por 90 dias.
   2. window.Lead.enviar manda cada contato ao webhook do Make (planilha do comercial e planilha de backup com as UTMs)
      e ao dataLayer (generate_lead, com user_data para as conversões otimizadas do Google e da Meta).
   Quem chama: o pop-up do WhatsApp e da calculadora (wa-widget.js) e o formulário de orçamento (main.js).
   WEBHOOK vazio: nada é enviado, e o WhatsApp abre do mesmo jeito. */
(function () {
  'use strict';
  var WEBHOOK = ''; // colar aqui a URL do webhook do Make (ex.: https://hook.us2.make.com/xxxx)
  var FONTE = 'Famaplás';
  var PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid'];
  var K_ORIGEM = 'fp_origem', K_CONTATO = 'fp_contato', VALIDADE = 90 * 864e5;
  window.dataLayer = window.dataLayer || [];

  function ler(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* modo privado */ } }
  function digitos(t) { return String(t || '').replace(/\D/g, ''); }
  function emailOk(t) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(t || '').trim()); }

  /* origem da visita: chegada com campanha sobrescreve; sem campanha, guarda só a primeira entrada */
  (function () {
    var q = new URLSearchParams(location.search), o = {}, tem = false;
    PARAMS.forEach(function (p) { var v = q.get(p); if (v) { o[p] = v.slice(0, 200); tem = true; } });
    var salvo = ler(K_ORIGEM);
    var externo = document.referrer && document.referrer.indexOf(location.host) === -1 ? document.referrer : '';
    if (tem || !salvo || Date.now() - (salvo.ts || 0) > VALIDADE) {
      o.landing_page = location.origin + location.pathname;
      o.referrer = externo;
      o.ts = Date.now();
      gravar(K_ORIGEM, o);
    }
  })();

  function origem() {
    var s = ler(K_ORIGEM) || {}, o = {};
    PARAMS.forEach(function (p) { o[p] = s[p] || ''; });
    o.landing_page = s.landing_page || '';
    o.referrer = s.referrer || '';
    return o;
  }

  /* envio: sempre as mesmas colunas, na mesma ordem, para a planilha */
  function enviar(d) {
    var agora = new Date(), o = origem();
    var tel = digitos(d.telefone);
    var reg = {
      data_hora: agora.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
      fonte: FONTE,
      origem_clique: d.origem_clique || '',
      nome: (d.nome || '').trim(),
      telefone: d.telefone || '',
      email: (d.email || '').trim(),
      empresa_cliente: (d.empresa_cliente || '').trim(),
      cidade: (d.cidade || '').trim(),
      mensagem: d.mensagem || '',
      pagina: location.origin + location.pathname
    };
    Object.keys(o).forEach(function (k) { reg[k] = o[k]; });
    reg.data_iso = agora.toISOString();

    gravar(K_CONTATO, { nome: reg.nome, telefone: reg.telefone, email: reg.email, empresa: reg.empresa_cliente });
    window.dataLayer.push({
      event: 'generate_lead', form_id: reg.origem_clique, fonte: FONTE, page_path: location.pathname,
      user_data: { email: reg.email || undefined, phone_number: tel ? '+55' + tel : undefined }
    });
    if (!WEBHOOK) { if (window.console) console.info('[lead] webhook não configurado; contato não enviado', reg); return false; }
    var corpo = new URLSearchParams();
    Object.keys(reg).forEach(function (k) { corpo.append(k, reg[k]); });
    try { if (navigator.sendBeacon && navigator.sendBeacon(WEBHOOK, corpo)) return true; } catch (e) { /* segue */ }
    try { fetch(WEBHOOK, { method: 'POST', body: corpo, mode: 'no-cors', keepalive: true }); return true; } catch (e) { return false; }
  }

  window.Lead = { enviar: enviar, origem: origem, fonte: FONTE, emailOk: emailOk, contato: function () { return ler(K_CONTATO) || {}; } };
})();
