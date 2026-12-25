# Home regional

A entrada `/` usa o país informado pela Vercel para redirecionar temporariamente à coleção regional. As páginas são HTML estático e funcionam sem JavaScript. Países sem coleção e visitas sem país identificado recebem a página internacional, sem uma seleção de produtos.

As regiões iniciais são Brasil, Estados Unidos, Reino Unido, Alemanha e França. O idioma é definido pela coleção do país. As notas de mercado dos guias indicam o público editorial e não garantem disponibilidade, entrega ou cobrança. A confirmação continua no fornecedor.

Para adicionar uma região, atualize `scripts/regional-home.js` e a regra correspondente em `vercel.json`. A seleção exige idioma compatível e uma referência explícita ao mercado. Execute `node scripts/regional-home.js`, `node scripts/generate-sitemap.js` e `node scripts/run-task.js regions:test seo:check`.

As condições de país dependem da hospedagem. A documentação da Vercel informa que condições `has` não funcionam no `vercel dev` local. Valide os redirecionamentos em uma implantação na Vercel.
