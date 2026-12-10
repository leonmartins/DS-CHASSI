import{_ as t}from"./CilTag-DVcLGDEN.js";import"./iframe-f2lP7eFx.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";import"./index-ZhWAdK_X.js";const v={title:"Ui/DataDisplay/Tag",component:t,tags:["autodocs"],argTypes:{value:{control:"text"},severity:{control:"select",options:["secondary","success","info","warn","danger","contrast"]},rounded:{control:"boolean"},icon:{control:"text"}}},e={args:{value:"Novo"}},a={args:{value:"Aprovado",severity:"success",rounded:!0}},r={args:{value:"Urgente",severity:"warn",icon:"pi pi-exclamation-triangle"}},n={render:()=>({components:{CilTag:t},template:`
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <CilTag value="Novo" severity="primary" />
        <CilTag value="Arquivado" severity="secondary" />
        <CilTag value="Aprovado" severity="success" />
        <CilTag value="Em Analise" severity="info" />
        <CilTag value="Urgente" severity="warn" />
        <CilTag value="Recusado" severity="danger" />
        <CilTag value="Concluido" severity="contrast" />
      </div>
    `})},s={render:()=>({components:{CilTag:t},template:`
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <CilTag value="Novo" severity="primary" :rounded="true" />
        <CilTag value="Arquivado" severity="secondary" :rounded="true" />
        <CilTag value="Aprovado" severity="success" :rounded="true" />
        <CilTag value="Em Analise" severity="info" :rounded="true" />
        <CilTag value="Rascunho" severity="warn" :rounded="true" />
        <CilTag value="Expirado" severity="danger" :rounded="true" />
      </div>
    `})},i={render:()=>({components:{CilTag:t},template:`
      <div style="display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;align-items:center;gap:12px">
          <span style="width:140px;font-size:14px">Em Regulacao</span>
          <CilTag value="Em Regulacao" severity="info" :rounded="true" />
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <span style="width:140px;font-size:14px">Aprovado</span>
          <CilTag value="Aprovado" severity="success" :rounded="true" />
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <span style="width:140px;font-size:14px">Urgente</span>
          <CilTag value="Urgente" severity="warn" :rounded="true" />
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <span style="width:140px;font-size:14px">Recusado</span>
          <CilTag value="Recusado" severity="danger" :rounded="true" />
        </div>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'Novo'
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'Aprovado',
    severity: 'success',
    rounded: true
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'Urgente',
    severity: 'warn',
    icon: 'pi pi-exclamation-triangle'
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilTag
    },
    template: \`
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <CilTag value="Novo" severity="primary" />
        <CilTag value="Arquivado" severity="secondary" />
        <CilTag value="Aprovado" severity="success" />
        <CilTag value="Em Analise" severity="info" />
        <CilTag value="Urgente" severity="warn" />
        <CilTag value="Recusado" severity="danger" />
        <CilTag value="Concluido" severity="contrast" />
      </div>
    \`
  })
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilTag
    },
    template: \`
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <CilTag value="Novo" severity="primary" :rounded="true" />
        <CilTag value="Arquivado" severity="secondary" :rounded="true" />
        <CilTag value="Aprovado" severity="success" :rounded="true" />
        <CilTag value="Em Analise" severity="info" :rounded="true" />
        <CilTag value="Rascunho" severity="warn" :rounded="true" />
        <CilTag value="Expirado" severity="danger" :rounded="true" />
      </div>
    \`
  })
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilTag
    },
    template: \`
      <div style="display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;align-items:center;gap:12px">
          <span style="width:140px;font-size:14px">Em Regulacao</span>
          <CilTag value="Em Regulacao" severity="info" :rounded="true" />
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <span style="width:140px;font-size:14px">Aprovado</span>
          <CilTag value="Aprovado" severity="success" :rounded="true" />
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <span style="width:140px;font-size:14px">Urgente</span>
          <CilTag value="Urgente" severity="warn" :rounded="true" />
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <span style="width:140px;font-size:14px">Recusado</span>
          <CilTag value="Recusado" severity="danger" :rounded="true" />
        </div>
      </div>
    \`
  })
}`,...i.parameters?.docs?.source}}};const c=["Default","Rounded","WithIcon","AllSeverities","RoundedSeverities","ClaimStatus"];export{n as AllSeverities,i as ClaimStatus,e as Default,a as Rounded,s as RoundedSeverities,r as WithIcon,c as __namedExportsOrder,v as default};
