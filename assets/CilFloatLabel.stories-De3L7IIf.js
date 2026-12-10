import{u as r}from"./iframe-f2lP7eFx.js";import{_ as o}from"./CilFloatLabel-U1MMSnDw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";const i={"pt-BR":{lblPlate:"Placa do Veículo",lblClaim:"Número do Sinistro",lblName:"Nome do Segurado",lblInsurer:"Seguradora"},en:{lblPlate:"Vehicle Plate",lblClaim:"Claim Number",lblName:"Insured Name",lblInsurer:"Insurer"},"es-MX":{lblPlate:"Placa del Vehículo",lblClaim:"Número de Siniestro",lblName:"Nombre del Asegurado",lblInsurer:"Aseguradora"}},d={title:"Ui/Form/FloatLabel",component:o,tags:["autodocs"],argTypes:{variant:{control:"select",options:["over","in","on"]}}},t="width:100%;padding:16px 12px 6px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box;outline:none",e={args:{variant:"over"},render:a=>({components:{CilFloatLabel:o},setup(){const{t:s}=r({useScope:"local",messages:i});return{args:a,t:s}},template:`
      <CilFloatLabel v-bind="args">
        <input id="placa" type="text" style="${t}" />
        <label for="placa">{{ t('lblPlate') }}</label>
      </CilFloatLabel>
    `})},l={render:()=>({components:{CilFloatLabel:o},setup(){const{t:a}=r({useScope:"local",messages:i});return{t:a}},template:`
      <div style="display:flex;flex-direction:column;gap:24px;max-width:320px">
        <div>
          <p style="margin:0 0 8px;font-size:12px;font-weight:600;opacity:.6;text-transform:uppercase">Over</p>
          <CilFloatLabel variant="over">
            <input id="fl-over" type="text" style="${t}" />
            <label for="fl-over">{{ t('lblClaim') }}</label>
          </CilFloatLabel>
        </div>
        <div>
          <p style="margin:0 0 8px;font-size:12px;font-weight:600;opacity:.6;text-transform:uppercase">In</p>
          <CilFloatLabel variant="in">
            <input id="fl-in" type="text" style="${t}" />
            <label for="fl-in">{{ t('lblName') }}</label>
          </CilFloatLabel>
        </div>
        <div>
          <p style="margin:0 0 8px;font-size:12px;font-weight:600;opacity:.6;text-transform:uppercase">On</p>
          <CilFloatLabel variant="on">
            <input id="fl-on" type="text" style="${t}" />
            <label for="fl-on">{{ t('lblInsurer') }}</label>
          </CilFloatLabel>
        </div>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'over'
  },
  render: args => ({
    components: {
      CilFloatLabel
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        args,
        t
      };
    },
    template: \`
      <CilFloatLabel v-bind="args">
        <input id="placa" type="text" style="\${inputStyle}" />
        <label for="placa">{{ t('lblPlate') }}</label>
      </CilFloatLabel>
    \`
  })
}`,...e.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilFloatLabel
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
      <div style="display:flex;flex-direction:column;gap:24px;max-width:320px">
        <div>
          <p style="margin:0 0 8px;font-size:12px;font-weight:600;opacity:.6;text-transform:uppercase">Over</p>
          <CilFloatLabel variant="over">
            <input id="fl-over" type="text" style="\${inputStyle}" />
            <label for="fl-over">{{ t('lblClaim') }}</label>
          </CilFloatLabel>
        </div>
        <div>
          <p style="margin:0 0 8px;font-size:12px;font-weight:600;opacity:.6;text-transform:uppercase">In</p>
          <CilFloatLabel variant="in">
            <input id="fl-in" type="text" style="\${inputStyle}" />
            <label for="fl-in">{{ t('lblName') }}</label>
          </CilFloatLabel>
        </div>
        <div>
          <p style="margin:0 0 8px;font-size:12px;font-weight:600;opacity:.6;text-transform:uppercase">On</p>
          <CilFloatLabel variant="on">
            <input id="fl-on" type="text" style="\${inputStyle}" />
            <label for="fl-on">{{ t('lblInsurer') }}</label>
          </CilFloatLabel>
        </div>
      </div>
    \`
  })
}`,...l.parameters?.docs?.source}}};const m=["Default","AllVariants"];export{l as AllVariants,e as Default,m as __namedExportsOrder,d as default};
