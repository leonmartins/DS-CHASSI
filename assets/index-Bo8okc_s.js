import{u as i,j as e,M as r}from"./blocks-CblX3omo.js";import"./preload-helper-PPVm8Dsz.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-f2lP7eFx.js";function o(s){const n={a:"a",br:"br",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...i(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Tokens/Visão Geral"}),`
`,e.jsx(n.h1,{id:"design-tokens",children:"Design Tokens"}),`
`,e.jsx(n.h2,{id:"o-que-são-design-tokens",children:"O que são Design Tokens?"}),`
`,e.jsx(n.p,{children:'Design Tokens são decisões de design traduzidas em dados. São os valores fundamentais que definem a aparência visual de um sistema, como cores, tipografia, espaçamentos, bordas e outros atributos visuais. Eles funcionam como uma "fonte única de verdade" para todas as decisões de design do sistema.'}),`
`,e.jsx(n.h3,{id:"por-que-usar-design-tokens",children:"Por que usar Design Tokens?"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Consistência"}),": Garante que os mesmos valores sejam usados em toda a aplicação"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Manutenibilidade"}),": Facilita mudanças globais alterando apenas os tokens"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Escalabilidade"}),": Permite criar temas e variações de forma sistemática"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Comunicação"}),": Estabelece uma linguagem comum entre designers e desenvolvedores"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Automação"}),": Possibilita sincronização entre ferramentas de design (Figma) e código"]}),`
`]}),`
`,e.jsx(n.h2,{id:"design-tokens-no-primevue",children:"Design Tokens no PrimeVue"}),`
`,e.jsxs(n.p,{children:["O PrimeVue utiliza um sistema de tokens baseado no ",e.jsx(n.a,{href:"https://primevue.org/theming/",rel:"nofollow",children:"@primeuix/themes"}),", que oferece três níveis de abstração:"]}),`
`,e.jsx(n.h3,{id:"1-tokens-primitivos-primitive-tokens",children:"1. Tokens Primitivos (Primitive Tokens)"}),`
`,e.jsx(n.p,{children:"São os valores mais básicos e imutáveis do sistema. Representam cores brutas, tamanhos específicos e outros valores fundamentais."}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Exemplo:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`{
  blue: {
    '50': '#eff6ff',
    '100': '#dbeafe',
    '500': '#3b82f6',
    '900': '#1e3a8a'
  },
  borderRadius: {
    sm: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem'
  }
}
`})}),`
`,e.jsx(n.h3,{id:"2-tokens-semânticos-semantic-tokens",children:"2. Tokens Semânticos (Semantic Tokens)"}),`
`,e.jsxs(n.p,{children:["Atribuem significado aos tokens primitivos, criando referências contextuais. Eles usam a sintaxe ",e.jsx(n.code,{children:"{token.path}"})," para referenciar outros tokens."]}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Exemplo:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`{
  primary: {
    '500': '{cilia.500}',  // Referencia o token primitivo cilia.500
    '600': '{cilia.600}'
  },
  formField: {
    borderRadius: '{border.radius.lg}',  // Referencia border.radius.lg
    paddingX: '1em',
    paddingY: '0.5em'
  }
}
`})}),`
`,e.jsx(n.h3,{id:"3-tokens-de-componentes-component-tokens",children:"3. Tokens de Componentes (Component Tokens)"}),`
`,e.jsx(n.p,{children:"Definem a aparência específica de cada componente, usando tanto tokens semânticos quanto primitivos."}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Exemplo:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`{
  button: {
    root: {
      borderRadius: '{border.radius.md}',
      paddingX: '{form.field.padding.x}',
      paddingY: '{form.field.padding.y}'
    },
    colorScheme: {
      light: {
        primary: {
          background: '{primary.500}',
          color: '{surface.0}'
        }
      }
    }
  }
}
`})}),`
`,e.jsx(n.h2,{id:"como-implementamos-no-chassi",children:"Como Implementamos no Chassi"}),`
`,e.jsxs(n.p,{children:["Nossa implementação segue a estrutura recomendada pelo PrimeVue, organizada em arquivos TypeScript dentro de ",e.jsx(n.code,{children:"src/plugins/chassi/tokens/"}),":"]}),`
`,e.jsx(n.h3,{id:"estrutura-de-pastas",children:"Estrutura de Pastas"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`tokens/
├── index.ts           # Exporta todos os tokens
├── primitive.ts       # Cores base, tamanhos, bordas
├── semantic.ts        # Referencias semânticas (primary, formField, etc.)
├── chassi.ts          # Tokens customizados Cilia (light/dark modes)
└── components/        # Tokens específicos por componente
    ├── index.ts
    ├── button.ts
    ├── badge.ts
    ├── input.ts
    └── ... (90+ componentes)
`})}),`
`,e.jsx(n.h3,{id:"fluxo-de-configuração",children:"Fluxo de Configuração"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Definição dos Tokens"}),": Tokens são definidos em arquivos TypeScript organizados por nível"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Composição"}),": O arquivo ",e.jsx(n.code,{children:"index.ts"})," combina todos os tokens em um objeto único"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Preset PrimeVue"}),": Os tokens são transformados em um preset usando ",e.jsx(n.code,{children:"definePreset()"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Aplicação no PrimeVue"}),": O preset é passado na configuração do PrimeVue"]}),`
`]}),`
`,e.jsx(n.p,{children:e.jsxs(n.strong,{children:["Implementação em ",e.jsx(n.code,{children:"src/plugins/chassi/index.ts"}),":"]})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`import { definePreset } from '@primeuix/themes';
import tokens from './tokens';

const theme = {
  preset: definePreset(tokens),
  options: {
    prefix: 'p',
    darkModeSelector: '.dark-mode',
    cssLayer: false,
  },
};

app.use(PrimeVue, { theme });
`})}),`
`,e.jsx(n.h3,{id:"suporte-a-dark-mode",children:"Suporte a Dark Mode"}),`
`,e.jsxs(n.p,{children:["Utilizamos o seletor de classe ",e.jsx(n.code,{children:".dark-mode"})," para alternar entre temas. Cada esquema de cores possui suas definições específicas:"]}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Estrutura:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`{
  colorScheme: {
    light: {
      // Tokens para modo claro
      primary: { background: '{blue.500}' }
    },
    dark: {
      // Tokens para modo escuro
      primary: { background: '{blue.400}' }
    }
  }
}
`})}),`
`,e.jsx(n.h3,{id:"tokens-customizados-cilia",children:"Tokens Customizados Cilia"}),`
`,e.jsxs(n.p,{children:["Além dos tokens padrão do PrimeVue, criamos tokens específicos da Cilia em ",e.jsx(n.code,{children:"chassi.ts"}),", que incluem:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Cores dos produtos"})," (Crédito, Oficinas, Peças, Sinistros)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Paleta Cilia"})," (nossa cor primária)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Sistema de feedback"})," customizado (info, success, warn, danger)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Tokens específicos"})," para backgrounds, textos, bordas e ações"]}),`
`]}),`
`,e.jsx(n.h2,{id:"usando-tokens-em-componentes",children:"Usando Tokens em Componentes"}),`
`,e.jsx(n.p,{children:"Os tokens são automaticamente aplicados aos componentes PrimeVue. Para componentes customizados, você pode acessar os tokens via CSS:"}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"No template:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<template>
  <div class="custom-component">
    Conteúdo
  </div>
</template>

<style scoped>
.custom-component {
  background: var(--p-primary-500);
  border-radius: var(--p-border-radius-md);
  padding: var(--p-form-field-padding-y) var(--p-form-field-padding-x);
}
</style>
`})}),`
`,e.jsx(n.h2,{id:"benefícios-da-nossa-implementação",children:"Benefícios da Nossa Implementação"}),`
`,e.jsxs(n.p,{children:["✅ ",e.jsx(n.strong,{children:"Centralização"}),": Todos os tokens em uma única fonte de verdade",e.jsx(n.br,{}),`
`,"✅ ",e.jsx(n.strong,{children:"Type-safe"}),": TypeScript garante tipagem dos tokens",e.jsx(n.br,{}),`
`,"✅ ",e.jsx(n.strong,{children:"Modular"}),": Organização por nível de abstração facilita manutenção",e.jsx(n.br,{}),`
`,"✅ ",e.jsx(n.strong,{children:"Dark Mode"}),": Suporte nativo a múltiplos temas",e.jsx(n.br,{}),`
`,"✅ ",e.jsx(n.strong,{children:"Documentado"}),": Cada token tem seu contexto e propósito claro",e.jsx(n.br,{}),`
`,"✅ ",e.jsx(n.strong,{children:"Escalável"}),": Fácil adicionar novos tokens ou componentes"]}),`
`,e.jsx(n.h2,{id:"próximos-passos",children:"Próximos Passos"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"[ ] Sincronização com Figma Design Tokens"}),`
`,e.jsx(n.li,{children:"[ ] Geração automática de documentação de tokens"}),`
`,e.jsx(n.li,{children:"[ ] Validação de contraste para acessibilidade"}),`
`,e.jsx(n.li,{children:"[ ] Tokens de animação e transição"}),`
`]}),`
`,e.jsx(n.h2,{id:"referências",children:"Referências"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://primevue.org/theming/",rel:"nofollow",children:"PrimeVue Theming"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://atlassian.design/tokens/design-tokens",rel:"nofollow",children:"Design Tokens - Atlassian"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://www.w3.org/community/design-tokens/",rel:"nofollow",children:"Design Tokens Community Group"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://github.com/cilia/paddock/blob/main/apps/docs/docs/adrs/adr-0002-primevue.md",rel:"nofollow",children:"ADR 0002 - Uso do PrimeVue (Docs do monorepo)"})}),`
`]})]})}function l(s={}){const{wrapper:n}={...i(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(o,{...s})}):o(s)}export{l as default};
