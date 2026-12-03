# Site da Famaplás

Site da Famaplás (fábrica de pedestais para piso elevado), refeito em 03/12/2026. Publicado em https://famaplas-modelo.vercel.app

HTML, CSS e JS, sem framework. Páginas: Início, Sobre, Produtos (com uma página por peça em `produtos/`), Aplicações, Calculadora, Orçamento e Contato.

## O que falta para publicar

- Publicar no domínio atual, famaplas.com.br. O acesso ao domínio e à hospedagem é pedido à diretora.
- Ao publicar no domínio, liberar o `robots.txt`, que hoje bloqueia os buscadores (`Disallow: /`). O `sitemap.xml` já aponta para www.famaplas.com.br.
- Validar os textos com a diretora.
- Montar o rastreio com o gestor de mídia paga: o código da campanha nos links e cada orçamento e clique no WhatsApp contando como resultado. Os anúncios só ligam depois disso.

## Cuidados

- Nada de credencial no repositório: `.env*` e `.vercel/` ficam fora (`.gitignore`).