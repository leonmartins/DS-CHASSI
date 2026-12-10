import{_ as t}from"./CilLogo-5JLBcu2k.js";import"./iframe-f2lP7eFx.js";import"./preload-helper-PPVm8Dsz.js";const l={title:"Branding/Logo",component:t,tags:["autodocs"],argTypes:{color:{control:"color"},colored:{control:"boolean"},coloredAccentColor:{control:"color"}}},e={},o={args:{colored:!0}},a={args:{color:"#6366f1"}},s={args:{color:"#ffffff"},decorators:[()=>({template:`
        <div style="background:#1e1e2e;padding:32px;border-radius:8px;display:inline-block">
          <story />
        </div>
      `})]},r={render:()=>({components:{CilLogo:t},template:`
      <div style="display:flex;flex-direction:column;gap:20px;align-items:flex-start">
        <div style="display:flex;align-items:center;gap:16px">
          <CilLogo style="height:20px" />
          <span style="font-size:12px;opacity:.6">height: 20px — compact header</span>
        </div>
        <div style="display:flex;align-items:center;gap:16px">
          <CilLogo style="height:32px" />
          <span style="font-size:12px;opacity:.6">height: 32px — default header</span>
        </div>
        <div style="display:flex;align-items:center;gap:16px">
          <CilLogo style="height:48px" />
          <span style="font-size:12px;opacity:.6">height: 48px — hero / landing page</span>
        </div>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    colored: true
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    color: '#6366f1'
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    color: '#ffffff'
  },
  decorators: [() => ({
    template: \`
        <div style="background:#1e1e2e;padding:32px;border-radius:8px;display:inline-block">
          <story />
        </div>
      \`
  })]
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilLogo
    },
    template: \`
      <div style="display:flex;flex-direction:column;gap:20px;align-items:flex-start">
        <div style="display:flex;align-items:center;gap:16px">
          <CilLogo style="height:20px" />
          <span style="font-size:12px;opacity:.6">height: 20px — compact header</span>
        </div>
        <div style="display:flex;align-items:center;gap:16px">
          <CilLogo style="height:32px" />
          <span style="font-size:12px;opacity:.6">height: 32px — default header</span>
        </div>
        <div style="display:flex;align-items:center;gap:16px">
          <CilLogo style="height:48px" />
          <span style="font-size:12px;opacity:.6">height: 48px — hero / landing page</span>
        </div>
      </div>
    \`
  })
}`,...r.parameters?.docs?.source}}};const c=["Default","Colored","CustomColor","OnDarkBackground","Sizes"];export{o as Colored,a as CustomColor,e as Default,s as OnDarkBackground,r as Sizes,c as __namedExportsOrder,l as default};
