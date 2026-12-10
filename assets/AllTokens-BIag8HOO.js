import{u as x,j as e,r as h,M as w}from"./blocks-CblX3omo.js";import{t as i}from"./iframe-f2lP7eFx.js";import"./preload-helper-PPVm8Dsz.js";import"./_commonjsHelpers-Cpj98o6Y.js";const N=()=>{const[n,r]=h.useState("primitive"),[l,m]=h.useState(""),c=(o,a="")=>{let s={};for(const[t,d]of Object.entries(o)){const p=a?`${a}.${t}`:t;typeof d=="object"&&d!==null&&!Array.isArray(d)?s={...s,...c(d,p)}:s[p]=d}return s},v=o=>o.charAt(0).toUpperCase()+o.slice(1),f=o=>o.replace(/([A-Z])/g," $1").replace(/^./,a=>a.toUpperCase()).trim(),b=o=>Object.keys(c(o)).length,{borderRadius:g,...k}=i.primitive,{colorScheme:C,...j}=i.semantic,y=Object.entries(i.components).filter(([o])=>o.toLowerCase().includes(l.toLowerCase()));return e.jsxs("div",{className:"tokens-container",children:[e.jsxs("div",{className:"tabs",children:[e.jsx("button",{className:`tab ${n==="primitive"?"active":""}`,onClick:()=>r("primitive"),children:"Primitivos"}),e.jsx("button",{className:`tab ${n==="semantic"?"active":""}`,onClick:()=>r("semantic"),children:"Semânticos"}),e.jsx("button",{className:`tab ${n==="components"?"active":""}`,onClick:()=>r("components"),children:"Componentes"}),i.chassi&&e.jsx("button",{className:`tab ${n==="chassi"?"active":""}`,onClick:()=>r("chassi"),children:"Cilia Custom"})]}),n==="primitive"&&e.jsxs("div",{children:[e.jsxs("div",{className:"section-header",children:[e.jsx("h2",{children:"Tokens Primitivos"}),e.jsx("p",{className:"description",children:"Valores fundamentais do sistema. Cores base e medidas que não referenciam outros tokens."})]}),e.jsxs("div",{className:"token-group",children:[e.jsx("h3",{children:"Border Radius"}),e.jsx("div",{className:"border-radius-grid",children:Object.entries(g).map(([o,a])=>e.jsxs("div",{className:"border-radius-item",children:[e.jsx("div",{className:"border-preview",style:{borderRadius:a}}),e.jsxs("div",{className:"token-label",children:[e.jsxs("div",{className:"token-name",children:["borderRadius.",o]}),e.jsx("div",{className:"token-value",children:a})]})]},o))})]}),Object.entries(k).map(([o,a])=>e.jsxs("div",{className:"token-group",children:[e.jsx("h3",{children:v(o)}),e.jsx("div",{className:"color-palette",children:e.jsx("div",{className:"color-swatches",children:Object.entries(a).map(([s,t])=>e.jsxs("div",{className:"color-swatch",children:[e.jsx("div",{className:"color-block",style:{background:t}}),e.jsxs("div",{className:"color-info",children:[e.jsxs("div",{className:"color-shade",children:[o,".",s]}),e.jsx("div",{className:"color-hex",children:t})]})]},s))})})]},o))]}),n==="semantic"&&e.jsxs("div",{children:[e.jsxs("div",{className:"section-header",children:[e.jsx("h2",{children:"Tokens Semânticos"}),e.jsxs("p",{className:"description",children:["Tokens que atribuem significado contextual aos valores primitivos. Usam a sintaxe ",e.jsx("code",{children:"{token.path}"})," para referenciar outros tokens."]})]}),Object.entries(j).map(([o,a])=>e.jsxs("div",{className:"token-group",children:[e.jsx("h3",{children:f(o)}),e.jsx("div",{className:"semantic-grid",children:Object.entries(c(a,o)).map(([s,t])=>e.jsxs("div",{className:"semantic-row",children:[e.jsx("code",{className:"semantic-key",children:s}),e.jsx("code",{className:"semantic-value",children:String(t)})]},s))})]},o))]}),n==="components"&&e.jsxs("div",{children:[e.jsxs("div",{className:"section-header",children:[e.jsx("h2",{children:"Tokens de Componentes"}),e.jsx("p",{className:"description",children:"Tokens específicos para cada componente PrimeVue. Cada componente possui suas próprias variações e estados."})]}),e.jsxs("div",{className:"search-box",children:[e.jsxs("svg",{className:"search-icon",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("circle",{cx:"11",cy:"11",r:"8"}),e.jsx("path",{d:"m21 21-4.35-4.35"})]}),e.jsx("input",{className:"search-input",type:"search",placeholder:"Buscar componente...",value:l,onChange:o=>m(o.target.value)}),e.jsx("button",{className:`search-clear ${l?"visible":""}`,onClick:()=>m(""),"aria-label":"Limpar busca",children:"×"})]}),y.map(([o,a])=>e.jsxs("details",{className:"component-details",children:[e.jsxs("summary",{className:"component-summary",children:[e.jsx("div",{className:"component-name-wrapper",children:e.jsx("span",{className:"component-name",children:o})}),e.jsx("div",{className:"component-meta",children:e.jsxs("span",{className:"token-count",children:[b(a)," tokens"]})})]}),e.jsx("div",{className:"component-tokens",children:e.jsx("div",{className:"semantic-grid",children:Object.entries(c(a,o)).map(([s,t])=>e.jsxs("div",{className:"semantic-row",children:[e.jsx("code",{className:"semantic-key",children:s}),e.jsx("code",{className:"semantic-value",children:String(t)})]},s))})})]},o))]}),n==="chassi"&&i.chassi&&e.jsxs("div",{children:[e.jsxs("div",{className:"section-header",children:[e.jsx("h2",{children:"Tokens Customizados Cilia"}),e.jsx("p",{className:"description",children:"Tokens específicos do Design System Cilia, incluindo cores dos produtos, sistema de feedback e variações para light/dark mode."})]}),["light","dark"].map(o=>e.jsxs("div",{className:"token-group",children:[e.jsx("h3",{children:o==="light"?"Light Mode":"Dark Mode"}),i.chassi.semantic&&i.chassi.semantic[o]&&e.jsx("div",{className:"semantic-grid",children:Object.entries(c(i.chassi.semantic[o],`chassi.${o}`)).map(([a,s])=>e.jsxs("div",{className:"semantic-row",children:[e.jsx("code",{className:"semantic-key",children:a}),e.jsx("code",{className:"semantic-value",children:String(s)})]},a))})]},o))]})]})};function u(n){const r={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",ul:"ul",...x(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(w,{title:"Tokens/Todos os Tokens"}),`
`,e.jsx("style",{children:`
.tokens-container {
  font-family: var(--p-font-family);
  max-width: 100%;
}

/* Tabs */
.tabs {
  display: flex;
  gap: 0;
  margin-bottom: 3rem;
  border-bottom: 1px solid var(--p-surface-200);
  flex-wrap: wrap;
}
.tab {
  padding: 1rem 2rem;
  border: none;
  background: transparent;
  cursor: pointer;
  font-weight: 500;
  font-size: 0.95rem;
  color: var(--p-text-secondary-color);
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  transition: all 0.2s;
  position: relative;
}
.tab:hover {
  color: var(--p-text-color);
  background: var(--p-surface-50);
}
.tab.active {
  color: var(--p-primary-color);
  border-bottom-color: var(--p-primary-color);
  background: transparent;
}

/* Section Header */
.section-header {
  margin-bottom: 2.5rem;
}
.section-header h2 {
  font-size: 1.75rem;
  margin: 0 0 0.5rem 0;
  color: var(--p-text-color);
  font-weight: 600;
}
.description {
  color: var(--p-text-secondary-color);
  margin: 0;
  line-height: 1.6;
  font-size: 1rem;
}
.description code {
  background: var(--p-surface-100);
  padding: 0.2em 0.4em;
  border-radius: 4px;
  font-size: 0.9em;
  color: var(--p-primary-color);
}

/* Token Groups */
.token-group {
  margin-bottom: 2rem;
}
.token-group h3 {
  margin: 0 0 1rem 0;
  color: var(--p-text-color);
  font-size: 1.125rem;
  font-weight: 600;
  text-transform: capitalize;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--p-surface-200);
}
.token-group-content {
  margin-top: 1rem;
}

/* Border Radius Preview */
.border-radius-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}
.border-radius-item {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0; /* Permite que o flex-item encolha */
}
.border-preview {
  width: 100%;
  aspect-ratio: 1;
  background: linear-gradient(135deg, var(--p-primary-400) 0%, var(--p-primary-600) 100%);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}
.border-preview:hover {
  transform: scale(1.05);
}
.token-label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  overflow: hidden; /* Evita overflow */
}
.token-name {
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', 'Courier New', monospace;
  font-size: 0.875rem;
  color: var(--p-text-color);
  font-weight: 500;
  word-break: break-word; /* Quebra palavras longas */
  line-height: 1.3;
}
.token-value {
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', 'Courier New', monospace;
  font-size: 0.8125rem;
  color: var(--p-text-secondary-color);
  word-break: break-word; /* Quebra palavras longas */
}

/* Color Palettes */
.color-palette {
  background: var(--p-surface-0);
  border: 2px solid var(--p-surface-200);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}
.color-swatches {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
}
.color-swatch {
  display: flex;
  flex-direction: column;
  cursor: default;
  transition: all 0.2s;
  position: relative;
  min-width: 0; /* Permite que o flex-item encolha abaixo do tamanho do conteúdo */
}
.color-swatch:hover {
  z-index: 1;
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}
.color-block {
  width: 100%;
  height: 100px;
  position: relative;
}
.color-info {
  padding: 0.875rem 0.75rem;
  background: var(--p-surface-0);
  border-top: 1px solid var(--p-surface-100);
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  min-height: 88px;
  overflow: hidden; /* Evita overflow */
}
.color-shade {
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', 'Courier New', monospace;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--p-text-color);
  word-break: break-word; /* Quebra palavras longas */
  overflow-wrap: break-word; /* Fallback */
  line-height: 1.3;
}
.color-hex {
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', 'Courier New', monospace;
  font-size: 0.75rem;
  color: var(--p-text-secondary-color);
  text-transform: lowercase;
  word-break: break-all; /* Força quebra em qualquer ponto */
}

/* Semantic Tokens */
.semantic-grid {
  background: var(--p-surface-0);
  border: 2px solid var(--p-surface-200);
  border-radius: 10px;
  overflow: hidden;
}
.semantic-row {
  display: grid;
  grid-template-columns: minmax(300px, 2fr) minmax(200px, 1fr);
  gap: 1rem;
  padding: 0.875rem 1.25rem;
  background: var(--p-surface-0);
  border-bottom: 1px solid var(--p-surface-200);
  align-items: center;
  transition: all 0.15s;
}
.semantic-row:last-child {
  border-bottom: none;
}
.semantic-row:hover {
  background: var(--p-surface-50);
}
.semantic-key {
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', 'Courier New', monospace;
  font-size: 0.875rem;
  color: var(--p-primary-600);
  font-weight: 500;
}
.semantic-value {
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', 'Courier New', monospace;
  font-size: 0.8125rem;
  color: var(--p-text-secondary-color);
  text-align: right;
}

/* Search */
.search-box {
  margin-bottom: 1.5rem;
  position: relative;
  max-width: 500px;
}
.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--p-text-secondary-color);
  pointer-events: none;
  font-size: 1.125rem;
}
.search-clear {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  background: var(--p-surface-300);
  border: none;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  transition: all 0.2s;
  color: var(--p-text-color);
  font-size: 0.75rem;
  padding: 0;
}
.search-clear.visible {
  opacity: 1;
}
.search-clear:hover {
  background: var(--p-surface-400);
}
.search-input {
  width: 100%;
  padding: 0.875rem 3rem 0.875rem 3rem;
  border: 2px solid var(--p-surface-300);
  border-radius: 25px;
  font-size: 1rem;
  font-family: var(--p-font-family);
  transition: all 0.2s;
  background: var(--p-surface-50);
}
.search-input:focus {
  outline: none;
  border-color: var(--p-primary-color);
  box-shadow: 0 0 0 3px var(--p-primary-50);
  background: var(--p-surface-0);
}
.search-input:hover {
  border-color: var(--p-surface-400);
}
.search-input::placeholder {
  color: var(--p-text-secondary-color);
}
html.dark-mode .search-input {
  background: var(--p-surface-800);
  border-color: var(--p-surface-600);
}
html.dark-mode .search-input:focus {
  background: var(--p-surface-900);
  border-color: var(--p-primary-500);
  box-shadow: 0 0 0 3px var(--p-primary-950);
}
html.dark-mode .search-input:hover {
  border-color: var(--p-surface-500);
}
html.dark-mode .search-clear {
  background: var(--p-surface-600);
}
html.dark-mode .search-clear:hover {
  background: var(--p-surface-500);
}

/* Components */
.component-details {
  border: 2px solid var(--p-surface-200);
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 0.75rem;
  background: var(--p-surface-0);
  transition: all 0.2s;
}
.component-details:hover {
  border-color: var(--p-primary-300);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}
.component-summary {
  padding: 1.25rem 1.5rem;
  background: linear-gradient(to right, var(--p-surface-0) 0%, var(--p-surface-50) 100%);
  cursor: pointer;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 1rem;
  font-size: 1rem;
  user-select: none;
  list-style: none;
  transition: all 0.2s;
  position: relative;
}
.component-summary::before {
  content: '▶';
  position: absolute;
  left: 1rem;
  color: var(--p-text-secondary-color);
  font-size: 0.625rem;
  transition: transform 0.2s;
  opacity: 0.6;
}
.component-details[open] .component-summary::before {
  transform: rotate(90deg);
}
.component-summary::-webkit-details-marker {
  display: none;
}
.component-summary:hover {
  background: linear-gradient(to right, var(--p-surface-50) 0%, var(--p-surface-100) 100%);
}
.component-name-wrapper {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding-left: 1.25rem;
}
.component-name {
  font-weight: 600;
  color: var(--p-text-color);
  font-size: 1rem;
  letter-spacing: -0.01em;
}
.component-meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.token-count {
  background: var(--p-primary-50);
  color: var(--p-primary-700);
  padding: 0.375rem 0.875rem;
  border-radius: 20px;
  font-size: 0.8125rem;
  font-weight: 600;
  border: 1px solid var(--p-primary-100);
}
.component-details[open] .component-summary {
  background: linear-gradient(to right, var(--p-primary-50) 0%, var(--p-surface-50) 100%);
  border-bottom: 1px solid var(--p-surface-200);
}
.component-details[open] .token-count {
  background: var(--p-primary-600);
  color: white;
  border-color: var(--p-primary-600);
}
.component-tokens {
  padding: 0;
  background: var(--p-surface-50);
}
.component-tokens .semantic-grid {
  border: none;
  border-radius: 0;
  background: transparent;
}
.component-tokens .semantic-row:first-child {
  border-top: none;
}

/* Dark mode adjustments */
html.dark-mode .color-info {
  background: var(--p-surface-900);
  border-top-color: var(--p-surface-800);
}
html.dark-mode .color-swatch:hover {
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
}
html.dark-mode .semantic-grid {
  background: var(--p-surface-900);
  border-color: var(--p-surface-600);
}
html.dark-mode .semantic-row {
  background: var(--p-surface-900);
  border-bottom-color: var(--p-surface-700);
}
html.dark-mode .semantic-row:hover {
  background: var(--p-surface-800);
}
html.dark-mode .semantic-key {
  color: var(--p-primary-400);
}
html.dark-mode .token-count {
  background: var(--p-primary-900);
  color: var(--p-primary-200);
  border-color: var(--p-primary-800);
}
html.dark-mode .component-details[open] .token-count {
  background: var(--p-primary-500);
  color: white;
  border-color: var(--p-primary-500);
}
html.dark-mode .component-summary {
  background: linear-gradient(to right, var(--p-surface-900) 0%, var(--p-surface-800) 100%);
}
html.dark-mode .component-summary:hover {
  background: linear-gradient(to right, var(--p-surface-800) 0%, var(--p-surface-700) 100%);
}
html.dark-mode .component-details[open] .component-summary {
  background: linear-gradient(to right, var(--p-primary-950) 0%, var(--p-surface-800) 100%);
}
html.dark-mode .component-tokens {
  background: var(--p-surface-900);
}
html.dark-mode .component-tokens .semantic-grid {
  background: transparent;
}
html.dark-mode .component-details:hover {
  border-color: var(--p-primary-700);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}
html.dark-mode .component-details {
  border-color: var(--p-surface-700);
}
html.dark-mode .color-palette {
  border-color: var(--p-surface-700);
}
html.dark-mode .token-group h3 {
  border-bottom-color: var(--p-surface-700);
}

/* Responsive */
@media (max-width: 1200px) {
  .color-swatches {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .border-radius-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .search-box {
    max-width: 100%;
  }
  .color-swatches {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .color-block {
    height: 70px;
  }
  .color-info {
    padding: 0.75rem 0.5rem;
    min-height: 82px;
  }
  .color-shade {
    font-size: 0.75rem;
  }
  .color-hex {
    font-size: 0.6875rem;
  }
  .border-radius-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .semantic-row {
    grid-template-columns: 1fr;
    gap: 0.5rem;
    padding: 0.875rem 1rem;
  }
  .semantic-value {
    text-align: left;
  }
  .component-tokens .semantic-row {
    padding: 0.875rem 1.25rem;
  }
  .tab {
    padding: 0.875rem 1.25rem;
    font-size: 0.9rem;
  }
  .component-summary {
    grid-template-columns: 1fr;
    gap: 0.75rem;
    padding: 1rem 1.25rem 1rem 2.5rem;
  }
  .component-summary::before {
    left: 0.875rem;
  }
  .component-name-wrapper {
    padding-left: 0;
  }
  .component-meta {
    justify-content: flex-start;
  }
}

@media (max-width: 480px) {
  .color-swatches {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .color-block {
    height: 60px;
  }
  .color-info {
    padding: 0.625rem 0.375rem;
    min-height: 75px;
  }
  .border-radius-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .component-summary {
    padding: 0.875rem 1rem 0.875rem 2.25rem;
  }
  .component-name {
    font-size: 0.9375rem;
  }
}
`}),`
`,`
`,e.jsx(r.h1,{id:"referência-completa-de-tokens",children:"Referência Completa de Tokens"}),`
`,e.jsx(N,{}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"-como-usar-os-tokens",children:"📖 Como usar os tokens"}),`
`,e.jsx(r.h3,{id:"em-estilos-cssscss",children:"Em estilos CSS/SCSS"}),`
`,e.jsxs(r.p,{children:["Os tokens são convertidos em variáveis CSS com o prefixo ",e.jsx(r.code,{children:"--p-"}),":"]}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-css",children:`.my-component {
  /* Cores */
  background: var(--p-primary-500);
  color: var(--p-surface-0);
  
  /* Espaçamentos e bordas */
  border-radius: var(--p-border-radius-md);
  padding: var(--p-form-field-padding-y) var(--p-form-field-padding-x);
  
  /* Transições */
  transition: all var(--p-transition-duration);
}
`})}),`
`,e.jsx(r.h3,{id:"em-componentes-vue",children:"Em componentes Vue"}),`
`,e.jsx(r.p,{children:"Para referenciar tokens em valores JavaScript:"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-vue",children:`<script setup lang="ts">
import { computed } from 'vue';

const buttonStyle = computed(() => ({
  backgroundColor: 'var(--p-primary-500)',
  borderRadius: 'var(--p-border-radius-lg)',
}));
<\/script>

<template>
  <button :style="buttonStyle">
    Meu botão customizado
  </button>
</template>
`})}),`
`,e.jsx(r.h3,{id:"tokens-de-referência",children:"Tokens de Referência"}),`
`,e.jsxs(r.p,{children:["Tokens podem referenciar outros tokens usando a sintaxe ",e.jsx(r.code,{children:"{token.path}"}),":"]}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-typescript",children:`{
  formField: {
    borderRadius: '{border.radius.lg}',  // ← Referencia outro token
    background: '{surface.0}',           // ← Referencia outro token
  }
}
`})}),`
`,e.jsx(r.p,{children:"Esta referência é resolvida automaticamente pelo PrimeVue durante a compilação do tema."}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"-referências",children:"🔗 Referências"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"./index",children:"Documentação de Tokens"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"https://primevue.org/theming/",rel:"nofollow",children:"PrimeVue Theming"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"https://www.w3.org/community/design-tokens/",rel:"nofollow",children:"Design Tokens - W3C"})}),`
`]})]})}function F(n={}){const{wrapper:r}={...x(),...n.components};return r?e.jsx(r,{...n,children:e.jsx(u,{...n})}):u(n)}export{N as TokensDisplay,F as default};
