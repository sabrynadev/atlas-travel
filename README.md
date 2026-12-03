# ATLAS — Travel & Experiences

Site conceitual de uma agência de viagens premium para o portfólio da Nyx Studio. O projeto reúne destinos, experiências, um diário de viagem, um quiz e um formulário de planejamento.

## Executar

Use Node.js 22.12 ou superior e npm. Na raiz do projeto, execute:

```sh
npm ci
npm run dev
```

Para compilar e abrir a versão de produção localmente:

```sh
npm run build
npm run preview
```

## Testar

```sh
npx playwright install chromium
npm run build
npm run test:e2e
```

A suíte executa no Chromium e verifica 320, 375, 390, 768, 1024, 1440, 1920 e 2560 px, além de navegação, slides, modais, quiz e formulário. Defina `ATLAS_CHROMIUM_PATH` para usar um executável do Chromium ou Chrome já instalado.

## Publicar na Vercel

1. Importe o repositório como projeto Vite e mantenha a raiz padrão.
2. Use o comando de build `npm run build` e o diretório de saída `dist`. O arquivo `vercel.json` já define essas opções.
3. Configure `SITE_URL` com a origem HTTPS de produção, sem caminho. O build usa esse valor para URLs canônicas, Open Graph e sitemap. Se a origem estiver vazia, o sitemap fica sem entradas.
4. Defina `SITE_NOINDEX=false` apenas no ambiente que deve aparecer em mecanismos de busca. O padrão mantém `noindex, nofollow`. Para restringir o acesso, configure a proteção de implantação da Vercel.
5. Copie `.env.example` para `.env.local` para experimentar a configuração no seu computador. Na Vercel, cadastre as mesmas variáveis no painel do projeto.

### Contato da agência

Os dados públicos da agência são centralizados em `src/config/site.ts` e alimentados por `VITE_CONTACT_WHATSAPP`, `VITE_CONTACT_EMAIL` e `VITE_CONTACT_PHONE`. O número de WhatsApp deve conter o código do país, o DDD e o número, somente com dígitos. A versão de portfólio gera um resumo local e copiável do formulário. Quando há WhatsApp ou e-mail configurado, o site também oferece um link com o texto preenchido, e o visitante decide se deseja enviá-lo no aplicativo de destino.

## Organização

- `src/sections/` organiza as seções da página.
- `src/components/` reúne a navegação e os componentes reutilizáveis.
- `src/data/` centraliza destinos, artigos, categorias e a lógica de recomendação.
- `src/hooks/` contém a integração entre GSAP, ScrollTrigger e Lenis.
- `public/images/` guarda as imagens WebP e a capa de compartilhamento.
- [Créditos de imagens](CREDITOS-IMAGENS.md) lista a origem dos arquivos locais. Cormorant Garamond e Manrope são distribuídas sob a SIL Open Font License.

As sugestões do quiz consideram estilo de viagem, companhia, prazo de planejamento e faixa de orçamento. São indicações editoriais. Tarifas, disponibilidade e logística dependem da origem, das datas e do roteiro.

