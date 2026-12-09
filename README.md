# Site da Famaplás

Site da Famaplás (fábrica de pedestais para piso elevado), refeito em 03/12/2026. Publicado em https://famaplas-modelo.vercel.app

HTML, CSS e JS, sem framework. Páginas: Início, Sobre, Produtos (com uma página por peça em `produtos/`), Aplicações, Calculadora, Orçamento e Contato.

## O que falta para publicar

- Publicar no domínio atual, famaplas.com.br. O acesso ao domínio e à hospedagem é pedido à diretora.
- Ao publicar no domínio, liberar o `robots.txt`, que hoje bloqueia os buscadores (`Disallow: /`). O `sitemap.xml` já aponta para www.famaplas.com.br.
- Validar os textos com a diretora.
- Colar a URL do webhook do Make em `js/lead.js` (constante `WEBHOOK`). Sem ela, os contatos não vão para a planilha; o WhatsApp abre do mesmo jeito.
- Montar o rastreio com o gestor de mídia paga: o código da campanha nos links e o evento `generate_lead` (dataLayer) contando como resultado. Os anúncios só ligam depois disso.

## Captura de leads (09/12/2026)

Pedido da coordenação na reunião de 09/12/2026: nenhum contato vai ao WhatsApp sem antes deixar os dados.

- **Onde:** o botão flutuante e todo link de WhatsApp (pop-up de pré-qualificação, `js/wa-widget.js`), o "Enviar" da calculadora (o mesmo pop-up, só com o passo de contato) e o formulário de orçamento (`js/main.js`).
- **O que pede:** nome, WhatsApp e e-mail (obrigatórios) e empresa (opcional). O e-mail entrou também no formulário de orçamento.
- **Para onde vai:** `js/lead.js` manda cada contato ao webhook do Make (POST `application/x-www-form-urlencoded`), que grava na planilha do comercial e na planilha de backup do time. Colunas, sempre nesta ordem: `data_hora`, `fonte` (Famaplás), `origem_clique`, `nome`, `telefone`, `email`, `empresa_cliente`, `cidade`, `mensagem`, `pagina`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `gbraid`, `wbraid`, `fbclid`, `landing_page`, `referrer`, `data_iso`.
- **UTMs:** guardadas no navegador na chegada com campanha, por 90 dias, e enviadas mesmo se o contato acontecer em outra página.
- **dataLayer:** `generate_lead` com `user_data` (e-mail e telefone +55), para as conversões otimizadas do Google e da Meta. O site da Office Home manda as mesmas colunas, com `fonte` = Office Home.

## Cuidados

- Nada de credencial no repositório: `.env*` e `.vercel/` ficam fora (`.gitignore`).