import{u as o,j as e,M as a}from"./blocks-CblX3omo.js";import"./preload-helper-PPVm8Dsz.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-f2lP7eFx.js";function i(n){const s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",ul:"ul",...o(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{title:"Visão Geral"}),`
`,e.jsx(s.h1,{id:"chassi-no-ecossistema-paddock",children:"Chassi no Ecossistema Paddock"}),`
`,e.jsx(s.p,{children:`Chassi e o pacote compartilhado de Design System do ecossistema Paddock.
Ele concentra componentes Vue, tokens, tema e plugins de integracao para manter consistencia visual e acelerar entrega entre apps.`}),`
`,e.jsx(s.h2,{id:"o-que-o-pacote-entrega-hoje",children:"O que o pacote entrega hoje"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"Biblioteca de componentes Vue para UI reutilizavel."}),`
`,e.jsx(s.li,{children:"Camada de layout e branding compartilhada."}),`
`,e.jsx(s.li,{children:"Plugin de integracao com PrimeVue e i18n."}),`
`,e.jsx(s.li,{children:"Estilos e tokens centralizados para tema."}),`
`,e.jsx(s.li,{children:"Documentacao de uso e exemplos no Storybook."}),`
`]}),`
`,e.jsx(s.h2,{id:"stack-tecnica",children:"Stack tecnica"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"Vue 3"}),`
`,e.jsx(s.li,{children:"TypeScript"}),`
`,e.jsx(s.li,{children:"PrimeVue / PrimeUIX (base de componentes e tema)"}),`
`,e.jsx(s.li,{children:"Vite"}),`
`,e.jsx(s.li,{children:"Storybook"}),`
`]}),`
`,e.jsx(s.h2,{id:"superficie-publica-imports",children:"Superficie publica (imports)"}),`
`,e.jsxs(s.p,{children:["No pacote ",e.jsx(s.code,{children:"@paddock/chassi"}),", os imports principais sao:"]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"@paddock/chassi"})," -> plugin combinado para bootstrap rapido."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"@paddock/chassi/ui"})," -> componentes de UI (ex.: ",e.jsx(s.code,{children:"CilButton"}),", ",e.jsx(s.code,{children:"CilCard"}),", ",e.jsx(s.code,{children:"CilInputText"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"@paddock/chassi/layout"})," -> componentes de layout."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"@paddock/chassi/branding"})," -> componentes de branding."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"@paddock/chassi/plugins"})," -> plugins granulares (",e.jsx(s.code,{children:"Chassi"}),", ",e.jsx(s.code,{children:"i18n"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"@paddock/chassi/style.css"})," -> estilo global do design system."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"@paddock/chassi/theme"})," e ",e.jsx(s.code,{children:"@paddock/chassi/tokens"})," -> acesso a tema/tokens."]}),`
`]}),`
`,e.jsx(s.h2,{id:"formas-de-consumo",children:"Formas de consumo"}),`
`,e.jsx(s.h3,{id:"1-plugin-combinado-rapido",children:"1) Plugin combinado (rapido)"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-ts",children:`import { createApp } from 'vue';
import { Chassi } from '@paddock/chassi';
import '@paddock/chassi/style.css';

const app = createApp(App);
app.use(Chassi);
`})}),`
`,e.jsx(s.h3,{id:"2-plugins-granulares-controle-fino",children:"2) Plugins granulares (controle fino)"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-ts",children:`import { createApp } from 'vue';
import { Chassi, i18n } from '@paddock/chassi/plugins';
import '@paddock/chassi/style.css';

const app = createApp(App);
app.use(Chassi).use(i18n);
`})}),`
`,e.jsx(s.h3,{id:"3-uso-por-componente",children:"3) Uso por componente"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-vue",children:`<script setup>
import { CilButton, CilCard } from '@paddock/chassi/ui';
import '@paddock/chassi/style.css';
<\/script>

<template>
  <CilCard>
    <CilButton severity="primary">Clique aqui</CilButton>
  </CilCard>
</template>
`})}),`
`,e.jsx(s.h2,{id:"referencias-oficiais",children:"Referencias oficiais"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["Figma: ",e.jsx(s.a,{href:"https://www.figma.com/design/vU9XSB8or6m3Uhc06uUbFV/Chassi---Cilia-DS-2.0--em-constru%C3%A7%C3%A3o-",rel:"nofollow",children:"Chassi - Cilia DS 2.0"})]}),`
`,e.jsxs(s.li,{children:["Jira: ",e.jsx(s.a,{href:"https://sistemacilia.atlassian.net/jira/software/c/projects/FPD/",rel:"nofollow",children:"FPD"})]}),`
`,e.jsxs(s.li,{children:["ADRs no monorepo: ",e.jsx(s.a,{href:"https://github.com/cilia/paddock/tree/main/apps/docs/docs/adrs",rel:"nofollow",children:"apps/docs/docs/adrs"})]}),`
`,e.jsxs(s.li,{children:["Guia de setup no monorepo: ",e.jsx(s.a,{href:"https://github.com/cilia/paddock/blob/main/apps/docs/docs/guides/getting-started.md",rel:"nofollow",children:"getting-started.md"})]}),`
`]}),`
`,e.jsx(s.h2,{id:"proximos-passos",children:"Proximos passos"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"Explorar os componentes e exemplos no Storybook."}),`
`,e.jsx(s.li,{children:"Consultar a pagina de tokens para entender customizacao de tema."}),`
`,e.jsx(s.li,{children:"Validar padroes arquiteturais nas ADRs antes de mudancas estruturais."}),`
`]})]})}function t(n={}){const{wrapper:s}={...o(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(i,{...n})}):i(n)}export{t as default};
