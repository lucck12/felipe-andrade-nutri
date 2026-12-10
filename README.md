# Landing page · Felipe Andrade Nutricionista

React + TypeScript + Tailwind CSS + Lucide. Sem outras dependências.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/ para publicar
```

## Onde editar o conteúdo

Tudo fica em `src/data/content.ts`. Campos `PENDENTE` aparecem na página com um selo tracejado
"a inserir / a confirmar" até serem preenchidos:

- CRN-4 (`profile.crn`) e anos de atuação (`profile.yearsOfPractice`)
- Fotos extras: coloque os arquivos em `public/images/` e informe o caminho
- Depoimentos reais e autorizados (`testimonials`)
- O que cada plano inclui e a modalidade (`plans[].includes`, `plans[].modality`)
- Formas de pagamento (`paymentMethods`)

Também revisar: frase de filosofia e história pessoal em `src/components/sections/About.tsx`,
domínio e imagem Open Graph em `index.html`.

## Estrutura

- `src/components/sections/` uma seção por arquivo, na ordem do briefing
- `src/components/ui/` botão, foto com espaço reservado, modal, cabeçalho de seção
- `public/video/` vídeo de apresentação (comprimido, 3 MB) e poster
- `src/lib/whatsapp.ts` links do WhatsApp com mensagens contextualizadas
- `scripts/build-preview.mjs` gera um HTML único para prévia
