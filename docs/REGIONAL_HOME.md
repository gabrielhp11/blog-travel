# Home regional

A entrada `/` usa o país informado pela Vercel. Os países europeus compartilham a coleção `/regions/europe`. Na entrada, a seleção considera o país exato e prioriza o idioma do navegador. Os EUA recebem a coleção `/regions/us` e o Brasil mantém `/regions/br`. Locais sem cobertura documentada recebem a página internacional.

## Cobertura

As fontes e os países de cada oferta estão em `lib/market-availability.js`. A página europeia reúne ofertas com cobertura em pelo menos um país europeu. A disponibilidade na entrada depende da lista de países da oferta. Os links para Reino Unido, Alemanha e França redirecionam para a coleção europeia.

A revisão de 25 de dezembro de 2026 encontrou 23 guias de produtos físicos com EUA, Reino Unido e Irlanda nas políticas consultadas. Dez usam tabelas individuais dos vendedores e 13 usam a lista de destinos da Advanced Bionutritionals. A mesma lista não estabelece entrega em toda a Europa. Os guias digitais Canva Pro, Skillshare e Coursera Plus são tratados como acesso digital, com condições próprias.

HeroSana Caliber tem uma lista europeia publicada pelo vendedor. GlucoSana e SlimSana anunciam envio à UE e à Suíça. QBX Chlorella e QBX Kräuteressenz têm cobertura alemã registrada. SelfPlus AGE+ informa entrega apenas nos EUA. Para outras ofertas americanas, a ausência de países europeus significa que não foi encontrada uma lista específica na fonte consultada.

As políticas podem mudar. Não foram feitos pedidos nem testes de pagamento ou de entrega a endereços reais. A seleção não substitui a confirmação no checkout. A lista brasileira anterior permanece baseada no contexto editorial dos guias.

## Atualização

Revise a fonte e os países em `lib/market-availability.js`. Execute `node scripts/regional-home.js`, `node scripts/generate-sitemap.js` e `node scripts/run-task.js regions:test seo:check`. O gerador atualiza o catálogo usado pela função e as páginas estáticas. A função em `api/home.js` responde sem cache compartilhado para preservar a seleção por país.
