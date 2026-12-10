import{_ as t}from"./CilMeterGroup-D4l6l1Tg.js";import"./iframe-f2lP7eFx.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";import"./index-ZhWAdK_X.js";const u={title:"Ui/Feedback/MeterGroup",component:t,tags:["autodocs"],argTypes:{min:{control:"number"},max:{control:"number"},labelPosition:{control:"select",options:["start","end"]},labelOrientation:{control:"select",options:["horizontal","vertical"]}}},a={args:{value:[{label:"Orcamentos",color:"#6366f1",value:38},{label:"Sinistros",color:"#22c55e",value:27},{label:"Pecas",color:"#f59e0b",value:20},{label:"Oficinas",color:"#3b82f6",value:15}],max:100}},l={args:{value:[{label:"Aprovados (412)",color:"#22c55e",value:412},{label:"Pendentes (188)",color:"#f59e0b",value:188},{label:"Recusados (67)",color:"#ef4444",value:67},{label:"Expirados (43)",color:"#94a3b8",value:43}],max:710},render:e=>({components:{CilMeterGroup:t},setup:()=>({args:e}),template:`
      <div style="max-width:520px">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
          <span style="font-size:14px;font-weight:600">Orcamentos — Abril 2026</span>
          <span style="font-size:14px;opacity:.7">710 total</span>
        </div>
        <CilMeterGroup v-bind="args" />
      </div>
    `})},o={args:{value:[{label:"Cilia Orcamentos",color:"#6366f1",value:48},{label:"Cilia Sinistros",color:"#3b82f6",value:25},{label:"Cilia Pecas",color:"#f59e0b",value:17},{label:"Cilia Credito",color:"#ec4899",value:10}],max:100,labelPosition:"start"},render:e=>({components:{CilMeterGroup:t},setup:()=>({args:e}),template:`
      <div style="max-width:480px">
        <h4 style="margin:0 0 12px;font-size:14px;font-weight:600">Participacao de Receita por Produto (%)</h4>
        <CilMeterGroup v-bind="args" />
      </div>
    `})},r={args:{labelOrientation:"vertical",value:[{label:"T1",color:"#34d399",value:32},{label:"T2",color:"#60a5fa",value:28},{label:"T3",color:"#f59e0b",value:25},{label:"T4",color:"#f472b6",value:15}],max:100},render:e=>({components:{CilMeterGroup:t},setup:()=>({args:e}),template:'<div style="height:200px"><CilMeterGroup v-bind="args" /></div>'})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: [{
      label: 'Orcamentos',
      color: '#6366f1',
      value: 38
    }, {
      label: 'Sinistros',
      color: '#22c55e',
      value: 27
    }, {
      label: 'Pecas',
      color: '#f59e0b',
      value: 20
    }, {
      label: 'Oficinas',
      color: '#3b82f6',
      value: 15
    }],
    max: 100
  }
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    value: [{
      label: 'Aprovados (412)',
      color: '#22c55e',
      value: 412
    }, {
      label: 'Pendentes (188)',
      color: '#f59e0b',
      value: 188
    }, {
      label: 'Recusados (67)',
      color: '#ef4444',
      value: 67
    }, {
      label: 'Expirados (43)',
      color: '#94a3b8',
      value: 43
    }],
    max: 710
  },
  render: args => ({
    components: {
      CilMeterGroup
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="max-width:520px">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
          <span style="font-size:14px;font-weight:600">Orcamentos — Abril 2026</span>
          <span style="font-size:14px;opacity:.7">710 total</span>
        </div>
        <CilMeterGroup v-bind="args" />
      </div>
    \`
  })
}`,...l.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    value: [{
      label: 'Cilia Orcamentos',
      color: '#6366f1',
      value: 48
    }, {
      label: 'Cilia Sinistros',
      color: '#3b82f6',
      value: 25
    }, {
      label: 'Cilia Pecas',
      color: '#f59e0b',
      value: 17
    }, {
      label: 'Cilia Credito',
      color: '#ec4899',
      value: 10
    }],
    max: 100,
    labelPosition: 'start'
  },
  render: args => ({
    components: {
      CilMeterGroup
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="max-width:480px">
        <h4 style="margin:0 0 12px;font-size:14px;font-weight:600">Participacao de Receita por Produto (%)</h4>
        <CilMeterGroup v-bind="args" />
      </div>
    \`
  })
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    labelOrientation: 'vertical',
    value: [{
      label: 'T1',
      color: '#34d399',
      value: 32
    }, {
      label: 'T2',
      color: '#60a5fa',
      value: 28
    }, {
      label: 'T3',
      color: '#f59e0b',
      value: 25
    }, {
      label: 'T4',
      color: '#f472b6',
      value: 15
    }],
    max: 100
  },
  render: args => ({
    components: {
      CilMeterGroup
    },
    setup: () => ({
      args
    }),
    template: \`<div style="height:200px"><CilMeterGroup v-bind="args" /></div>\`
  })
}`,...r.parameters?.docs?.source}}};const d=["Default","StatusOrcamentos","ReceitaPorProduto","Vertical"];export{a as Default,o as ReceitaPorProduto,l as StatusOrcamentos,r as Vertical,d as __namedExportsOrder,u as default};
