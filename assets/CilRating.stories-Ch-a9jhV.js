import{u as i,r as d}from"./iframe-f2lP7eFx.js";import{_ as n}from"./CilRating-USdLkRC7.js";import"./preload-helper-PPVm8Dsz.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-Y8h1YVE-.js";import"./index-ZhWAdK_X.js";const c={"pt-BR":{rateWorkshop:"Avalie a oficina AutoTech Reparos",rating:"Avaliação",stars:"estrela(s)"},en:{rateWorkshop:"Rate the AutoTech Reparos workshop",rating:"Rating",stars:"star(s)"},"es-MX":{rateWorkshop:"Evalúa el taller AutoTech Reparos",rating:"Calificación",stars:"estrella(s)"}},h={title:"Ui/Form/Rating",component:n,tags:["autodocs"],argTypes:{modelValue:{control:{type:"number",min:0},description:"The current value (number of selected stars)."},stars:{control:{type:"number",min:1},description:"Number of stars to display."},readonly:{control:"boolean",description:"When true, the rating cannot be edited."},disabled:{control:"boolean",description:"When true, the rating is disabled."}},args:{stars:5,readonly:!1,disabled:!1}},e={args:{modelValue:3}},a={args:{modelValue:4,readonly:!0}},r={args:{modelValue:2,disabled:!0}},s={args:{modelValue:7,stars:10}},t={render:o=>({components:{CilRating:n},setup(){const{t:l}=i({useScope:"local",messages:c});return{value:d(o.modelValue??0),args:o,t:l}},template:`
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <span style="font-size:14px;font-weight:600">{{ t('rateWorkshop') }}</span>
        <CilRating v-model="value" :stars="args.stars" :readonly="args.readonly" :disabled="args.disabled" />
        <span style="font-size:13px;color:var(--p-text-muted-color,#888)">{{ t('rating') }}: {{ value }} {{ t('stars') }}</span>
      </div>
    `}),args:{modelValue:0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 3
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 4,
    readonly: true
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 2,
    disabled: true
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 7,
    stars: 10
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      CilRating
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const value = ref(args.modelValue ?? 0);
      return {
        value,
        args,
        t
      };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <span style="font-size:14px;font-weight:600">{{ t('rateWorkshop') }}</span>
        <CilRating v-model="value" :stars="args.stars" :readonly="args.readonly" :disabled="args.disabled" />
        <span style="font-size:13px;color:var(--p-text-muted-color,#888)">{{ t('rating') }}: {{ value }} {{ t('stars') }}</span>
      </div>
    \`
  }),
  args: {
    modelValue: 0
  }
}`,...t.parameters?.docs?.source}}};const S=["Default","ReadOnly","Disabled","TenStars","Interactive"];export{e as Default,r as Disabled,t as Interactive,a as ReadOnly,s as TenStars,S as __namedExportsOrder,h as default};
