import{u as o,j as e,M as r}from"./blocks-CblX3omo.js";import"./preload-helper-PPVm8Dsz.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-f2lP7eFx.js";function i(s){const n={a:"a",br:"br",code:"code",h1:"h1",h2:"h2",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...o(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Introdução"}),`
`,e.jsx(n.h1,{id:"chassi---design-system-cilia",children:"Chassi - Design System Cilia"}),`
`,e.jsx(n.p,{children:"Bem-vindo à documentação do Chassi, a biblioteca de componentes e Design System da Cilia."}),`
`,e.jsx(n.h2,{id:"visão-geral",children:"Visão Geral"}),`
`,e.jsx(n.p,{children:"O Chassi é o resultado de uma estratégia de unificação da experiência de usuário em todos os produtos da Cilia. Desenvolvido em Vue 3 com TypeScript, o projeto centraliza componentes, padrões visuais e decisões arquiteturais que garantem consistência e qualidade em todo o ecossistema de produtos."}),`
`,e.jsx(n.h2,{id:"objetivo",children:"Objetivo"}),`
`,e.jsx(n.p,{children:"Fornecer uma biblioteca de componentes reutilizáveis, documentados e testados que:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Acelera o desenvolvimento"})," - Componentes prontos para uso reduzem tempo de implementação"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Garante consistência"})," - Experiência uniforme entre todos os produtos Cilia"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Facilita manutenção"})," - Código centralizado e versionado reduz duplicação"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Melhora qualidade"})," - Componentes testados e validados aumentam confiabilidade"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Padroniza decisões"})," - ADRs documentam escolhas arquiteturais importantes"]}),`
`]}),`
`,e.jsx(n.h2,{id:"tecnologias",children:"Tecnologias"}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Stack Principal:"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Vue 3.5+ (Composition API)"}),`
`,e.jsx(n.li,{children:"TypeScript 5+"}),`
`,e.jsx(n.li,{children:"Vite 7+ (Build tool)"}),`
`,e.jsx(n.li,{children:"PrimeVue (Biblioteca base)"}),`
`,e.jsx(n.li,{children:"Storybook 10+ (Documentação)"}),`
`]}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Ferramentas:"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"PNPM (Gerenciador de pacotes)"}),`
`,e.jsx(n.li,{children:"Vitest (Testes)"}),`
`,e.jsx(n.li,{children:"ESLint + Prettier (Code Quality)"}),`
`]}),`
`,e.jsx(n.h2,{id:"estrutura-do-projeto",children:"Estrutura do Projeto"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`packages/chassi/
├── src/
│   ├── components/      # Componentes Vue
│   ├── ui/              # Exports públicos de UI
│   ├── layout/          # Componentes de layout
│   ├── plugins/         # Plugins Vue/Nuxt
│   ├── styles/          # Estilos globais e CSS
│   └── index.ts         # Entry point principal
├── doc/
│   └── pages/           # Documentação (você está aqui)
└── public/              # Assets estáticos
`})}),`
`,e.jsx(n.h2,{id:"como-usar",children:"Como Usar"}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Instalação:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`pnpm add @paddock/chassi
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Uso Básico:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<script setup>
import { CilButton, CilCard } from '@paddock/chassi/ui';
import '@paddock/chassi/style.css';
<\/script>

<template>
  <CilCard>
    <CilButton variant="primary">Clique aqui</CilButton>
  </CilCard>
</template>
`})}),`
`,e.jsx(n.h2,{id:"documentação",children:"Documentação"}),`
`,e.jsx(n.p,{children:"Esta documentação está organizada nas seguintes seções:"}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"General:"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Identity"})," - Sistema de cores, tipografia e ícones"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Layout"})," - Grid, containers e breakpoints"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Code Style"})," - Padrões de HTML, CSS, JavaScript e Vue"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Design System"})," - Visão geral da biblioteca"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"ADRs e Setup"})," - Consulte as docs do monorepo"]}),`
`]}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Onboarding:"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Guia de boas-vindas para novos desenvolvedores"}),`
`,e.jsx(n.li,{children:"Checklist de primeiros passos"}),`
`,e.jsx(n.li,{children:"Contatos e referências do time"}),`
`]}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Products:"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Documentação específica de cada produto (Cilia Crédito, Oficinas, Web)"}),`
`]}),`
`,e.jsx(n.h2,{id:"contribuindo",children:"Contribuindo"}),`
`,e.jsx(n.p,{children:"Para contribuir com o Chassi:"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:["Configure o ambiente local seguindo o ",e.jsx(n.a,{href:"https://github.com/cilia/paddock/blob/main/apps/docs/docs/guides/getting-started.md",rel:"nofollow",children:"guia do monorepo"})]}),`
`,e.jsxs(n.li,{children:["Consulte os padrões de código em ",e.jsx(n.strong,{children:"Code Style"})]}),`
`,e.jsxs(n.li,{children:["Revise ",e.jsx(n.a,{href:"https://github.com/cilia/paddock/tree/main/apps/docs/docs/adrs",rel:"nofollow",children:"ADRs relevantes"})," antes de grandes mudanças"]}),`
`,e.jsx(n.li,{children:"Crie componentes seguindo a estrutura existente"}),`
`,e.jsx(n.li,{children:"Documente com Storybook stories"}),`
`,e.jsx(n.li,{children:"Adicione testes unitários"}),`
`]}),`
`,e.jsx(n.h2,{id:"suporte",children:"Suporte"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Canal Slack:"})," #cilia-front-end",e.jsx(n.br,{}),`
`,e.jsx(n.strong,{children:"Time Frontend:"})," Consulte a seção Onboarding para contatos",e.jsx(n.br,{}),`
`,e.jsx(n.strong,{children:"Issues:"})," Reporte problemas no Jira (projeto BDCV)"]}),`
`,e.jsx(n.h2,{id:"links-úteis",children:"Links Úteis"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Figma:"})," ",e.jsx(n.a,{href:"https://www.figma.com/design/vU9XSB8or6m3Uhc06uUbFV/Chassi---Cilia-DS-2.0",rel:"nofollow",children:"Chassi - Cilia DS 2.0"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Repositório:"})," Frontend Paddock Monorepo"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Projeto Jira:"})," ",e.jsx(n.a,{href:"https://sistemacilia.atlassian.net/browse/BDCV",rel:"nofollow",children:"BDCV"})]}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Versão:"})," 2.0",e.jsx(n.br,{}),`
`,e.jsx(n.strong,{children:"Última atualização:"})," Abril 2026"]})]})}function c(s={}){const{wrapper:n}={...o(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(i,{...s})}):i(s)}export{c as default};
