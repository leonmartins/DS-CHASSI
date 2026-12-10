import{u as l,r as p}from"./iframe-f2lP7eFx.js";import{_ as i}from"./CilSlider-4Vm2F3_P.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Y8h1YVE-.js";import"./index-DkqCTD3N.js";import"./index-ZhWAdK_X.js";const c={"pt-BR":{quoteValue:"Valor do Orçamento",colisao:"Colisão",roubo:"Roubo / Furto",incendio:"Incêndio",fenomeno:"Fenômeno Natural"},en:{quoteValue:"Quote Amount",colisao:"Collision",roubo:"Theft / Robbery",incendio:"Fire",fenomeno:"Natural Disaster"},"es-MX":{quoteValue:"Valor del Presupuesto",colisao:"Colisión",roubo:"Robo / Hurto",incendio:"Incendio",fenomeno:"Fenómeno Natural"}},b={title:"Ui/Form/Slider",component:i,tags:["autodocs"],argTypes:{orientation:{control:"select",options:["horizontal","vertical"]},range:{control:"boolean"},disabled:{control:"boolean"},min:{control:"number"},max:{control:"number"},step:{control:"number"}}},t={args:{modelValue:50}},o={args:{modelValue:[20,80],range:!0}},a={args:{modelValue:30,disabled:!0}},r={args:{modelValue:60,orientation:"vertical"},render:e=>({components:{CilSlider:i},setup:()=>({args:e}),template:'<div style="height: 200px; padding: 1rem;"><CilSlider v-bind="args" /></div>'})},n={render:()=>({components:{CilSlider:i},setup(){const{t:e}=l({useScope:"local",messages:c});return{priceRange:p([500,5e3]),t:e}},template:`
      <div style="max-width:340px">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
          <span style="font-size:14px;font-weight:600">{{ t('quoteValue') }}</span>
          <span style="font-size:14px;font-weight:500">R$ {{ priceRange[0].toLocaleString('pt-BR') }} — R$ {{ priceRange[1].toLocaleString('pt-BR') }}</span>
        </div>
        <CilSlider v-model="priceRange" :range="true" :min="0" :max="20000" :step="500" />
        <div style="display:flex;justify-content:space-between;margin-top:6px">
          <span style="font-size:12px;opacity:.6">R$ 0</span>
          <span style="font-size:12px;opacity:.6">R$ 20.000</span>
        </div>
      </div>
    `})},s={render:()=>({components:{CilSlider:i},template:`
      <div style="max-width:320px;display:flex;flex-direction:column;gap:16px">
        <div v-for="cobertura in coberturas" :key="cobertura.key">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px">
            <span style="font-size:13px;font-weight:500">{{ t(cobertura.key) }}</span>
            <span style="font-size:13px;opacity:.6">{{ cobertura.value }}%</span>
          </div>
          <CilSlider v-model="cobertura.value" :min="0" :max="100" />
        </div>
      </div>
    `,setup(){const{t:e}=l({useScope:"local",messages:c});return{coberturas:p([{key:"colisao",value:75},{key:"roubo",value:60},{key:"incendio",value:40},{key:"fenomeno",value:85}]),t:e}}})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 50
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: [20, 80],
    range: true
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 30,
    disabled: true
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 60,
    orientation: 'vertical'
  },
  render: args => ({
    components: {
      CilSlider
    },
    setup: () => ({
      args
    }),
    template: \`<div style="height: 200px; padding: 1rem;"><CilSlider v-bind="args" /></div>\`
  })
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSlider
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const priceRange = ref([500, 5000]);
      return {
        priceRange,
        t
      };
    },
    template: \`
      <div style="max-width:340px">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
          <span style="font-size:14px;font-weight:600">{{ t('quoteValue') }}</span>
          <span style="font-size:14px;font-weight:500">R$ {{ priceRange[0].toLocaleString('pt-BR') }} — R$ {{ priceRange[1].toLocaleString('pt-BR') }}</span>
        </div>
        <CilSlider v-model="priceRange" :range="true" :min="0" :max="20000" :step="500" />
        <div style="display:flex;justify-content:space-between;margin-top:6px">
          <span style="font-size:12px;opacity:.6">R$ 0</span>
          <span style="font-size:12px;opacity:.6">R$ 20.000</span>
        </div>
      </div>
    \`
  })
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSlider
    },
    template: \`
      <div style="max-width:320px;display:flex;flex-direction:column;gap:16px">
        <div v-for="cobertura in coberturas" :key="cobertura.key">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px">
            <span style="font-size:13px;font-weight:500">{{ t(cobertura.key) }}</span>
            <span style="font-size:13px;opacity:.6">{{ cobertura.value }}%</span>
          </div>
          <CilSlider v-model="cobertura.value" :min="0" :max="100" />
        </div>
      </div>
    \`,
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const coberturas = ref([{
        key: 'colisao',
        value: 75
      }, {
        key: 'roubo',
        value: 60
      }, {
        key: 'incendio',
        value: 40
      }, {
        key: 'fenomeno',
        value: 85
      }]);
      return {
        coberturas,
        t
      };
    }
  })
}`,...s.parameters?.docs?.source}}};const x=["Default","Range","Disabled","Vertical","PriceFilter","VolumeSliders"];export{t as Default,a as Disabled,n as PriceFilter,o as Range,r as Vertical,s as VolumeSliders,x as __namedExportsOrder,b as default};
