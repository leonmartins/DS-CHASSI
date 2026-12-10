import{u as i,r as n}from"./iframe-f2lP7eFx.js";import{_ as l}from"./CilKnob-BLkmH-Od.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Y8h1YVE-.js";import"./index-DkqCTD3N.js";const c={"pt-BR":{approved:"Aprovados",pending:"Pendentes",rejected:"Recusados",approvedDesc:"% dos orçamentos",pendingDesc:"% aguardando",rejectedDesc:"% negados",approvalRate:"Taxa de Aprovação",belowTarget:"Abaixo da meta",onTarget:"Dentro da meta",aboveTarget:"Acima da meta"},en:{approved:"Approved",pending:"Pending",rejected:"Rejected",approvedDesc:"% of quotes",pendingDesc:"% waiting",rejectedDesc:"% rejected",approvalRate:"Approval Rate",belowTarget:"Below target",onTarget:"On target",aboveTarget:"Above target"},"es-MX":{approved:"Aprobados",pending:"Pendientes",rejected:"Rechazados",approvedDesc:"% de presupuestos",pendingDesc:"% en espera",rejectedDesc:"% rechazados",approvalRate:"Tasa de Aprobación",belowTarget:"Por debajo de la meta",onTarget:"En la meta",aboveTarget:"Por encima de la meta"}},b={title:"Ui/Form/Knob",component:l,tags:["autodocs"],argTypes:{min:{control:"number"},max:{control:"number"},step:{control:"number"},showValue:{control:"boolean"},disabled:{control:"boolean"},readonly:{control:"boolean"}}},e={args:{modelValue:50}},t={args:{modelValue:75,valueTemplate:"{value}%"}},a={args:{modelValue:30,disabled:!0}},o={args:{modelValue:60,readonly:!0}},s={render:()=>({components:{CilKnob:l},setup(){const{t:d}=i({useScope:"local",messages:c}),p=n(68),m=n(22),v=n(10);return{aprovados:p,pendentes:m,recusados:v,t:d}},template:`
      <div style="display:flex;gap:32px;align-items:center">
        <div style="text-align:center">
          <CilKnob v-model="aprovados" :min="0" :max="100" valueTemplate="{value}%" :readonly="true"
            :pt="{ range: { style: 'stroke: #86efac' }, value: { style: 'stroke: #22c55e' } }" />
          <div style="margin-top:6px;font-size:13px;font-weight:500">{{ t('approved') }}</div>
          <div style="font-size:12px;opacity:.6">{{ aprovados }}{{ t('approvedDesc') }}</div>
        </div>
        <div style="text-align:center">
          <CilKnob v-model="pendentes" :min="0" :max="100" valueTemplate="{value}%" :readonly="true"
            :pt="{ range: { style: 'stroke: #fde68a' }, value: { style: 'stroke: #f59e0b' } }" />
          <div style="margin-top:6px;font-size:13px;font-weight:500">{{ t('pending') }}</div>
          <div style="font-size:12px;opacity:.6">{{ pendentes }}{{ t('pendingDesc') }}</div>
        </div>
        <div style="text-align:center">
          <CilKnob v-model="recusados" :min="0" :max="100" valueTemplate="{value}%" :readonly="true"
            :pt="{ range: { style: 'stroke: #fca5a5' }, value: { style: 'stroke: #ef4444' } }" />
          <div style="margin-top:6px;font-size:13px;font-weight:500">{{ t('rejected') }}</div>
          <div style="font-size:12px;opacity:.6">{{ recusados }}{{ t('rejectedDesc') }}</div>
        </div>
      </div>
    `})},r={render:()=>({components:{CilKnob:l},setup(){const{t:d}=i({useScope:"local",messages:c});return{taxa:n(78),t:d}},template:`
      <div style="text-align:center">
        <CilKnob v-model="taxa" :min="0" :max="100" valueTemplate="{value}%" />
        <div style="margin-top:8px;font-size:14px;font-weight:500">{{ t('approvalRate') }}</div>
        <div style="font-size:13px;opacity:.6;margin-top:2px">
          {{ taxa < 50 ? t('belowTarget') : taxa < 80 ? t('onTarget') : t('aboveTarget') }}
        </div>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 50
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 75,
    valueTemplate: '{value}%'
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 30,
    disabled: true
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 60,
    readonly: true
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilKnob
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const aprovados = ref(68);
      const pendentes = ref(22);
      const recusados = ref(10);
      return {
        aprovados,
        pendentes,
        recusados,
        t
      };
    },
    template: \`
      <div style="display:flex;gap:32px;align-items:center">
        <div style="text-align:center">
          <CilKnob v-model="aprovados" :min="0" :max="100" valueTemplate="{value}%" :readonly="true"
            :pt="{ range: { style: 'stroke: #86efac' }, value: { style: 'stroke: #22c55e' } }" />
          <div style="margin-top:6px;font-size:13px;font-weight:500">{{ t('approved') }}</div>
          <div style="font-size:12px;opacity:.6">{{ aprovados }}{{ t('approvedDesc') }}</div>
        </div>
        <div style="text-align:center">
          <CilKnob v-model="pendentes" :min="0" :max="100" valueTemplate="{value}%" :readonly="true"
            :pt="{ range: { style: 'stroke: #fde68a' }, value: { style: 'stroke: #f59e0b' } }" />
          <div style="margin-top:6px;font-size:13px;font-weight:500">{{ t('pending') }}</div>
          <div style="font-size:12px;opacity:.6">{{ pendentes }}{{ t('pendingDesc') }}</div>
        </div>
        <div style="text-align:center">
          <CilKnob v-model="recusados" :min="0" :max="100" valueTemplate="{value}%" :readonly="true"
            :pt="{ range: { style: 'stroke: #fca5a5' }, value: { style: 'stroke: #ef4444' } }" />
          <div style="margin-top:6px;font-size:13px;font-weight:500">{{ t('rejected') }}</div>
          <div style="font-size:12px;opacity:.6">{{ recusados }}{{ t('rejectedDesc') }}</div>
        </div>
      </div>
    \`
  })
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilKnob
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const taxa = ref(78);
      return {
        taxa,
        t
      };
    },
    template: \`
      <div style="text-align:center">
        <CilKnob v-model="taxa" :min="0" :max="100" valueTemplate="{value}%" />
        <div style="margin-top:8px;font-size:14px;font-weight:500">{{ t('approvalRate') }}</div>
        <div style="font-size:13px;opacity:.6;margin-top:2px">
          {{ taxa < 50 ? t('belowTarget') : taxa < 80 ? t('onTarget') : t('aboveTarget') }}
        </div>
      </div>
    \`
  })
}`,...r.parameters?.docs?.source}}};const T=["Default","WithTemplate","Disabled","ReadOnly","Dashboard","VolumeControl"];export{s as Dashboard,e as Default,a as Disabled,o as ReadOnly,r as VolumeControl,t as WithTemplate,T as __namedExportsOrder,b as default};
