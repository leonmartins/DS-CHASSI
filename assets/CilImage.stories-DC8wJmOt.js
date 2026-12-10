import{u as s}from"./iframe-f2lP7eFx.js";import{_ as o}from"./CilImage-DOZwOumF.js";import"./preload-helper-PPVm8Dsz.js";import"./index-7NRXg0PY.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-CYCYrHGz.js";import"./index-EmzAx6SE.js";import"./index-KP84dxIY.js";import"./index-Cf4zEUCD.js";const i={"pt-BR":{description:"Fotos do laudo técnico SIN-2026-0042 — clique para ampliar."},en:{description:"Technical survey photos SIN-2026-0042 — click to enlarge."},"es-MX":{description:"Fotos del informe técnico SIN-2026-0042 — haz clic para ampliar."}},w={title:"Ui/Media/Image",component:o,tags:["autodocs"],argTypes:{preview:{control:"boolean",description:"When true, clicking the image opens a full-screen preview overlay."},alt:{control:"text",description:"Accessible alt text for the image."},width:{control:"text",description:"Width of the image (px or %)."},height:{control:"text",description:"Height of the image (px or %)."}}},t={args:{src:"https://picsum.photos/seed/carauto1/800/500",alt:"Foto de vistoria — dano frontal Honda Civic 2023 (SIN-2026-0042)",width:"320"}},e={args:{src:"https://picsum.photos/seed/carauto3/640/480",alt:"Laudo fotografico — clique para visualizar em tela cheia",width:"240",preview:!0}},a={render:()=>({components:{CilImage:o},setup(){const{t:r}=s({useScope:"local",messages:i});return{t:r}},template:`
      <div>
        <p style="font-size:13px;color:var(--p-text-muted-color,#888);margin-bottom:12px">{{ t('description') }}</p>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
          <CilImage src="https://picsum.photos/seed/carauto1/400/300" alt="Dano frontal — para-choque" width="100%" preview />
          <CilImage src="https://picsum.photos/seed/carauto2/400/300" alt="Dano lateral esquerdo" width="100%" preview />
          <CilImage src="https://picsum.photos/seed/carauto3/400/300" alt="Dano traseiro — tampa" width="100%" preview />
          <CilImage src="https://picsum.photos/seed/carauto4/400/300" alt="Farol dianteiro quebrado" width="100%" preview />
          <CilImage src="https://picsum.photos/seed/carauto5/400/300" alt="Lataria amassada" width="100%" preview />
          <CilImage src="https://picsum.photos/seed/carauto6/400/300" alt="Vidro lateral danificado" width="100%" preview />
        </div>
      </div>
    `})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    src: 'https://picsum.photos/seed/carauto1/800/500',
    alt: 'Foto de vistoria — dano frontal Honda Civic 2023 (SIN-2026-0042)',
    width: '320'
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    src: 'https://picsum.photos/seed/carauto3/640/480',
    alt: 'Laudo fotografico — clique para visualizar em tela cheia',
    width: '240',
    preview: true
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilImage
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        t
      };
    },
    template: \`
      <div>
        <p style="font-size:13px;color:var(--p-text-muted-color,#888);margin-bottom:12px">{{ t('description') }}</p>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
          <CilImage src="https://picsum.photos/seed/carauto1/400/300" alt="Dano frontal — para-choque" width="100%" preview />
          <CilImage src="https://picsum.photos/seed/carauto2/400/300" alt="Dano lateral esquerdo" width="100%" preview />
          <CilImage src="https://picsum.photos/seed/carauto3/400/300" alt="Dano traseiro — tampa" width="100%" preview />
          <CilImage src="https://picsum.photos/seed/carauto4/400/300" alt="Farol dianteiro quebrado" width="100%" preview />
          <CilImage src="https://picsum.photos/seed/carauto5/400/300" alt="Lataria amassada" width="100%" preview />
          <CilImage src="https://picsum.photos/seed/carauto6/400/300" alt="Vidro lateral danificado" width="100%" preview />
        </div>
      </div>
    \`
  })
}`,...a.parameters?.docs?.source}}};const f=["Default","WithPreview","Grid"];export{t as Default,a as Grid,e as WithPreview,f as __namedExportsOrder,w as default};
