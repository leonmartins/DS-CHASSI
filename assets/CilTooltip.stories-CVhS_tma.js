import{_ as t}from"./CilTooltip-BeiLGWFZ.js";import"./iframe-f2lP7eFx.js";import"./preload-helper-PPVm8Dsz.js";const i={title:"Ui/Overlay/Tooltip",component:t,tags:["autodocs"],argTypes:{value:{control:"text"},position:{control:"select",options:["top","bottom","left","right"]},showDelay:{control:"number"},hideDelay:{control:"number"}}},o={args:{value:"Sinistro aprovado pela seguradora Mapfre",position:"top"},render:e=>({components:{CilTooltip:t},setup:()=>({args:e}),template:`
      <div style="padding:48px;display:flex;justify-content:center">
        <CilTooltip v-bind="args">
          <button style="padding:8px 16px;cursor:pointer;border-radius:4px">SIN-2026-0042</button>
        </CilTooltip>
      </div>
    `})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'Sinistro aprovado pela seguradora Mapfre',
    position: 'top'
  },
  render: args => ({
    components: {
      CilTooltip
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="padding:48px;display:flex;justify-content:center">
        <CilTooltip v-bind="args">
          <button style="padding:8px 16px;cursor:pointer;border-radius:4px">SIN-2026-0042</button>
        </CilTooltip>
      </div>
    \`
  })
}`,...o.parameters?.docs?.source}}};const s=["Default"];export{o as Default,s as __namedExportsOrder,i as default};
