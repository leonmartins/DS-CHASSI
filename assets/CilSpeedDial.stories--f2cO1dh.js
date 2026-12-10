import{u as s,c as r}from"./iframe-f2lP7eFx.js";import{_ as n}from"./CilSpeedDial-CsHTq0Vi.js";import"./preload-helper-PPVm8Dsz.js";import"./index-C1XGKf4F.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-_mCFngl7.js";import"./index-vqMxGldH.js";import"./index-Bs9xJw4-.js";import"./index-ZhWAdK_X.js";import"./index-_zjkA5LJ.js";import"./CilIcon-Ch44HWWn.js";const a={"pt-BR":{items:[{label:"Editar Sinistro",cilIcon:"edit"},{label:"Novo Sinistro",cilIcon:"add"},{label:"Exportar Laudo",cilIcon:"download"},{label:"Configurações",cilIcon:"settings"}]},en:{items:[{label:"Edit Claim",cilIcon:"edit"},{label:"New Claim",cilIcon:"add"},{label:"Export Report",cilIcon:"download"},{label:"Settings",cilIcon:"settings"}]},"es-MX":{items:[{label:"Editar Siniestro",cilIcon:"edit"},{label:"Nuevo Siniestro",cilIcon:"add"},{label:"Exportar Informe",cilIcon:"download"},{label:"Configuración",cilIcon:"settings"}]}};function o(){const{tm:l}=s({useScope:"local",messages:a});return{items:r(()=>l("items"))}}const b={title:"Ui/Actions/Button/SpeedDial",component:n,tags:["autodocs"],argTypes:{direction:{control:"select",options:["up","down","left","right"]},type:{control:"select",options:["linear","circle","semi-circle","quarter-circle"]}}},e={render:()=>({components:{CilSpeedDial:n},setup:()=>o(),template:`
      <div style="position:relative;height:260px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:24px">
        <CilSpeedDial :model="items" direction="up" />
      </div>
    `})},t={render:()=>({components:{CilSpeedDial:n},setup:()=>o(),template:`
      <div style="position:relative;height:220px;display:flex;align-items:center;justify-content:center">
        <CilSpeedDial :model="items" type="circle" />
      </div>
    `})},i={render:()=>({components:{CilSpeedDial:n},setup:()=>o(),template:`
      <div style="position:relative;height:220px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:24px">
        <CilSpeedDial :model="items" type="semi-circle" direction="up" />
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSpeedDial
    },
    setup: () => useItems(),
    template: \`
      <div style="position:relative;height:260px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:24px">
        <CilSpeedDial :model="items" direction="up" />
      </div>
    \`
  })
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSpeedDial
    },
    setup: () => useItems(),
    template: \`
      <div style="position:relative;height:220px;display:flex;align-items:center;justify-content:center">
        <CilSpeedDial :model="items" type="circle" />
      </div>
    \`
  })
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSpeedDial
    },
    setup: () => useItems(),
    template: \`
      <div style="position:relative;height:220px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:24px">
        <CilSpeedDial :model="items" type="semi-circle" direction="up" />
      </div>
    \`
  })
}`,...i.parameters?.docs?.source}}};const D=["Default","Circle","SemiCircle"];export{t as Circle,e as Default,i as SemiCircle,D as __namedExportsOrder,b as default};
