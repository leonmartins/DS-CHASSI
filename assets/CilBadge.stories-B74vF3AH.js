import{_ as n}from"./CilBadge-BF1qk16A.js";import"./iframe-f2lP7eFx.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bs9xJw4-.js";import"./index-DkqCTD3N.js";import"./index-ZhWAdK_X.js";const v={title:"Ui/DataDisplay/Badge",component:n,tags:["autodocs"],argTypes:{value:{control:"text"},severity:{control:"select",options:["secondary","success","info","warn","danger","contrast"]},size:{control:"select",options:["normal","large","xlarge"]}}},e={args:{value:"4"}},t={args:{value:"99+",severity:"danger",size:"large"}},i={render:()=>({components:{CilBadge:n},template:`
      <div style="display:flex;flex-wrap:wrap;gap:24px;align-items:center">
        <div style="text-align:center">
          <CilBadge value="7" severity="danger" />
          <div style="font-size:11px;margin-top:6px;opacity:.6">Sinistros novos</div>
        </div>
        <div style="text-align:center">
          <CilBadge value="12" severity="warn" />
          <div style="font-size:11px;margin-top:6px;opacity:.6">Orcamentos pendentes</div>
        </div>
        <div style="text-align:center">
          <CilBadge value="3" severity="success" />
          <div style="font-size:11px;margin-top:6px;opacity:.6">Laudos aprovados</div>
        </div>
        <div style="text-align:center">
          <CilBadge value="1" severity="info" />
          <div style="font-size:11px;margin-top:6px;opacity:.6">Integracoes</div>
        </div>
      </div>
    `,setup(){return{}}})},a={render:()=>({components:{CilBadge:n},template:`
      <div style="display:flex;gap:24px;align-items:flex-end">
        <div style="text-align:center">
          <CilBadge value="3" severity="primary" size="normal" />
          <div style="font-size:11px;margin-top:8px;opacity:.6">normal</div>
        </div>
        <div style="text-align:center">
          <CilBadge value="8" severity="danger" size="large" />
          <div style="font-size:11px;margin-top:8px;opacity:.6">large</div>
        </div>
        <div style="text-align:center">
          <CilBadge value="99+" severity="warn" size="xlarge" />
          <div style="font-size:11px;margin-top:8px;opacity:.6">xlarge</div>
        </div>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    value: '4'
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    value: '99+',
    severity: 'danger',
    size: 'large'
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilBadge
    },
    template: \`
      <div style="display:flex;flex-wrap:wrap;gap:24px;align-items:center">
        <div style="text-align:center">
          <CilBadge value="7" severity="danger" />
          <div style="font-size:11px;margin-top:6px;opacity:.6">Sinistros novos</div>
        </div>
        <div style="text-align:center">
          <CilBadge value="12" severity="warn" />
          <div style="font-size:11px;margin-top:6px;opacity:.6">Orcamentos pendentes</div>
        </div>
        <div style="text-align:center">
          <CilBadge value="3" severity="success" />
          <div style="font-size:11px;margin-top:6px;opacity:.6">Laudos aprovados</div>
        </div>
        <div style="text-align:center">
          <CilBadge value="1" severity="info" />
          <div style="font-size:11px;margin-top:6px;opacity:.6">Integracoes</div>
        </div>
      </div>
    \`,
    setup() {
      return {};
    }
  })
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilBadge
    },
    template: \`
      <div style="display:flex;gap:24px;align-items:flex-end">
        <div style="text-align:center">
          <CilBadge value="3" severity="primary" size="normal" />
          <div style="font-size:11px;margin-top:8px;opacity:.6">normal</div>
        </div>
        <div style="text-align:center">
          <CilBadge value="8" severity="danger" size="large" />
          <div style="font-size:11px;margin-top:8px;opacity:.6">large</div>
        </div>
        <div style="text-align:center">
          <CilBadge value="99+" severity="warn" size="xlarge" />
          <div style="font-size:11px;margin-top:8px;opacity:.6">xlarge</div>
        </div>
      </div>
    \`
  })
}`,...a.parameters?.docs?.source}}};const g=["Default","Danger","Notifications","Sizes"];export{t as Danger,e as Default,i as Notifications,a as Sizes,g as __namedExportsOrder,v as default};
