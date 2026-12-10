import{u as i}from"./iframe-f2lP7eFx.js";import{_ as n}from"./CilInputMask-CSvJc7Ry.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DilP46Z3.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-DkqCTD3N.js";import"./index-ZhWAdK_X.js";const c={"pt-BR":{lblPhone:"Telefone do Segurado",lblCpf:"CPF do Segurado",lblPlate:"Placa do Veículo"},en:{lblPhone:"Insured Phone Number",lblCpf:"Insured Tax ID",lblPlate:"Vehicle Plate"},"es-MX":{lblPhone:"Teléfono del Asegurado",lblCpf:"RFC del Asegurado",lblPlate:"Placa del Vehículo"}},f={title:"Ui/Form/InputMask",component:n,tags:["autodocs"],argTypes:{mask:{control:"text"},placeholder:{control:"text"},disabled:{control:"boolean"},readonly:{control:"boolean"},invalid:{control:"boolean"},autoClear:{control:"boolean"},unmask:{control:"boolean"}}},e={args:{mask:"(99) 99999-9999",placeholder:"(11) 99999-0000"}},a={args:{mask:"99/99/9999",placeholder:"dd/mm/aaaa"}},o={args:{mask:"aaa-9a99",placeholder:"Placa do veiculo (ex: BRA-2J19)"}},l={args:{mask:"99999-999",placeholder:"CEP (00000-000)"}},s={args:{mask:"(99) 99999-9999"},render:()=>({components:{CilInputMask:n},setup(){const{t:d}=i({useScope:"local",messages:c});return{t:d}},template:`
      <div style="display:flex;flex-direction:column;gap:16px;max-width:360px">
        <div>
          <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblPhone') }}</label>
          <CilInputMask mask="(99) 99999-9999" placeholder="(11) 99999-0000" style="width:100%" />
        </div>
        <div>
          <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblCpf') }}</label>
          <CilInputMask mask="999.999.999-99" placeholder="000.000.000-00" style="width:100%" />
        </div>
        <div>
          <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblPlate') }}</label>
          <CilInputMask mask="aaa-9a99" placeholder="BRA-2J19" style="width:100%" />
        </div>
      </div>
    `})},r={args:{mask:"99/99/9999",disabled:!0}},t={args:{mask:"99/99/9999",invalid:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    mask: '(99) 99999-9999',
    placeholder: '(11) 99999-0000'
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    mask: '99/99/9999',
    placeholder: 'dd/mm/aaaa'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    mask: 'aaa-9a99',
    placeholder: 'Placa do veiculo (ex: BRA-2J19)'
  }
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    mask: '99999-999',
    placeholder: 'CEP (00000-000)'
  }
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    mask: '(99) 99999-9999'
  },
  render: () => ({
    components: {
      CilInputMask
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
      <div style="display:flex;flex-direction:column;gap:16px;max-width:360px">
        <div>
          <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblPhone') }}</label>
          <CilInputMask mask="(99) 99999-9999" placeholder="(11) 99999-0000" style="width:100%" />
        </div>
        <div>
          <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblCpf') }}</label>
          <CilInputMask mask="999.999.999-99" placeholder="000.000.000-00" style="width:100%" />
        </div>
        <div>
          <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblPlate') }}</label>
          <CilInputMask mask="aaa-9a99" placeholder="BRA-2J19" style="width:100%" />
        </div>
      </div>
    \`
  })
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    mask: '99/99/9999',
    disabled: true
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    mask: '99/99/9999',
    invalid: true
  }
}`,...t.parameters?.docs?.source}}};const C=["Phone","Date","CreditCard","ZipCode","ContactForm","Disabled","Invalid"];export{s as ContactForm,o as CreditCard,a as Date,r as Disabled,t as Invalid,e as Phone,l as ZipCode,C as __namedExportsOrder,f as default};
