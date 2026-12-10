import{u as s}from"./iframe-f2lP7eFx.js";import{_ as a}from"./CilCascadeSelect-DCTjfelb.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CXo8GkAa.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-BsAK6QYO.js";import"./index-vqMxGldH.js";import"./index-CYCYrHGz.js";import"./index-f0-MOWs7.js";import"./index-KP84dxIY.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-_zjkA5LJ.js";const i={"pt-BR":{placeholder:"Selecione a seguradora e o tipo de sinistro",disabledPh:"Desabilitado",options:[{label:"Mapfre",code:"MAP",items:[{label:"Colisão",code:"MAP-COL"},{label:"Roubo / Furto",code:"MAP-ROB"}]},{label:"Porto Seguro",code:"PSG",items:[{label:"Incêndio",code:"PSG-INC"},{label:"Fenômeno Natural",code:"PSG-FEN"}]}]},en:{placeholder:"Select insurer and claim type",disabledPh:"Disabled",options:[{label:"Mapfre",code:"MAP",items:[{label:"Collision",code:"MAP-COL"},{label:"Theft / Robbery",code:"MAP-ROB"}]},{label:"Porto Seguro",code:"PSG",items:[{label:"Fire",code:"PSG-INC"},{label:"Natural Disaster",code:"PSG-FEN"}]}]},"es-MX":{placeholder:"Seleccione la aseguradora y el tipo de siniestro",disabledPh:"Deshabilitado",options:[{label:"Mapfre",code:"MAP",items:[{label:"Colisión",code:"MAP-COL"},{label:"Robo / Hurto",code:"MAP-ROB"}]},{label:"Porto Seguro",code:"PSG",items:[{label:"Incendio",code:"PSG-INC"},{label:"Fenómeno Natural",code:"PSG-FEN"}]}]}},A={title:"Ui/Form/CascadeSelect",component:a,tags:["autodocs"],argTypes:{disabled:{control:"boolean"},invalid:{control:"boolean"}}},e={render:()=>({components:{CilCascadeSelect:a},setup(){const{t,tm:l}=s({useScope:"local",messages:i});return{options:l("options"),t}},template:`
      <CilCascadeSelect
        :options="options"
        optionLabel="label"
        optionGroupLabel="label"
        :optionGroupChildren="['items']"
        :placeholder="t('placeholder')"
      />
    `})},o={render:()=>({components:{CilCascadeSelect:a},setup(){const{t,tm:l}=s({useScope:"local",messages:i});return{options:l("options"),t}},template:`
      <CilCascadeSelect
        :options="options"
        optionLabel="label"
        optionGroupLabel="label"
        :optionGroupChildren="['items']"
        :placeholder="t('disabledPh')"
        disabled
      />
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilCascadeSelect
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const options = tm('options') as InsurerOption[];
      return {
        options,
        t
      };
    },
    template: \`
      <CilCascadeSelect
        :options="options"
        optionLabel="label"
        optionGroupLabel="label"
        :optionGroupChildren="['items']"
        :placeholder="t('placeholder')"
      />
    \`
  })
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilCascadeSelect
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const options = tm('options') as InsurerOption[];
      return {
        options,
        t
      };
    },
    template: \`
      <CilCascadeSelect
        :options="options"
        optionLabel="label"
        optionGroupLabel="label"
        :optionGroupChildren="['items']"
        :placeholder="t('disabledPh')"
        disabled
      />
    \`
  })
}`,...o.parameters?.docs?.source}}};const L=["Default","Disabled"];export{e as Default,o as Disabled,L as __namedExportsOrder,A as default};
