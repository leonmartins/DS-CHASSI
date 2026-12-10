import{u as o}from"./iframe-f2lP7eFx.js";import{_ as s}from"./CilIftaLabel-AYEm7G5a.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";const p={"pt-BR":{lblCpf:"CPF do Segurado",lblPassword:"Senha de Acesso"},en:{lblCpf:"Insured Tax ID",lblPassword:"Access Password"},"es-MX":{lblCpf:"RFC del Asegurado",lblPassword:"Contraseña de Acceso"}},d={title:"Ui/Form/IftaLabel",component:s,tags:["autodocs"],parameters:{docs:{description:{component:"IftaLabel (In-field Top-Aligned Label) places the label inside the input at the top, giving a compact, material-style appearance. Use it together with native inputs or PrimeVue form components."}}}},l="width:100%;padding:20px 12px 6px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box;outline:none",e={render:()=>({components:{CilIftaLabel:s},setup(){const{t:a}=o({useScope:"local",messages:p});return{t:a}},template:`
      <CilIftaLabel style="max-width:300px">
        <input id="ifta-cpf" type="text" style="${l}" />
        <label for="ifta-cpf">{{ t('lblCpf') }}</label>
      </CilIftaLabel>
    `})},t={render:()=>({components:{CilIftaLabel:s},setup(){const{t:a}=o({useScope:"local",messages:p});return{t:a}},template:`
      <div style="display:flex;flex-direction:column;gap:16px;max-width:320px">
        <CilIftaLabel>
          <input id="cpf" type="text" placeholder=" " style="${l}" />
          <label for="cpf">{{ t('lblCpf') }}</label>
        </CilIftaLabel>
        <CilIftaLabel>
          <input id="senha" type="password" placeholder=" " style="${l}" />
          <label for="senha">{{ t('lblPassword') }}</label>
        </CilIftaLabel>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilIftaLabel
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
      <CilIftaLabel style="max-width:300px">
        <input id="ifta-cpf" type="text" style="\${inputStyle}" />
        <label for="ifta-cpf">{{ t('lblCpf') }}</label>
      </CilIftaLabel>
    \`
  })
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilIftaLabel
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
      <div style="display:flex;flex-direction:column;gap:16px;max-width:320px">
        <CilIftaLabel>
          <input id="cpf" type="text" placeholder=" " style="\${inputStyle}" />
          <label for="cpf">{{ t('lblCpf') }}</label>
        </CilIftaLabel>
        <CilIftaLabel>
          <input id="senha" type="password" placeholder=" " style="\${inputStyle}" />
          <label for="senha">{{ t('lblPassword') }}</label>
        </CilIftaLabel>
      </div>
    \`
  })
}`,...t.parameters?.docs?.source}}};const f=["Default","LoginForm"];export{e as Default,t as LoginForm,f as __namedExportsOrder,d as default};
