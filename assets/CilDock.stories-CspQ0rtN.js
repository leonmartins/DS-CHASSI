import{u as l,c}from"./iframe-f2lP7eFx.js";import{_ as n}from"./CilDock-0M5h8Ct4.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";import"./index-_zjkA5LJ.js";const d={"pt-BR":{hint:"Passe o mouse sobre os ícones para ver o efeito de ampliação.",hintTop:"Dock ancorado na borda superior.",hintLeft:"Dock ancorado na borda esquerda.",apps:[{label:"Dashboard",cilIcon:"home"},{label:"Sinistros",cilIcon:"search"},{label:"Orçamentos",cilIcon:"favorite"},{label:"Configurações",cilIcon:"settings"},{separator:!0},{label:"Sair",cilIcon:"logout"}]},en:{hint:"Hover over the icons to see the magnification effect.",hintTop:"Dock anchored to the top edge.",hintLeft:"Dock anchored to the left edge.",apps:[{label:"Dashboard",cilIcon:"home"},{label:"Claims",cilIcon:"search"},{label:"Quotes",cilIcon:"favorite"},{label:"Settings",cilIcon:"settings"},{separator:!0},{label:"Logout",cilIcon:"logout"}]},"es-MX":{hint:"Pase el mouse sobre los iconos para ver el efecto de ampliación.",hintTop:"Dock anclado en el borde superior.",hintLeft:"Dock anclado en el borde izquierdo.",apps:[{label:"Panel",cilIcon:"home"},{label:"Siniestros",cilIcon:"search"},{label:"Presupuestos",cilIcon:"favorite"},{label:"Configuración",cilIcon:"settings"},{separator:!0},{label:"Salir",cilIcon:"logout"}]}};function i(){const{t:r,tm:a}=l({useScope:"local",messages:d}),s=c(()=>a("apps").map(p=>({...p,command:()=>{}})));return{t:r,apps:s}}const v={title:"Ui/Navigation/Dock",component:n,tags:["autodocs"],argTypes:{position:{control:"select",options:["bottom","top","left","right"],description:"Side of the container where the dock is anchored."}}},e={render:()=>({components:{CilDock:n},setup(){return i()},template:`
      <div style="position:relative;width:100%;height:320px;background:linear-gradient(135deg,#1e293b,#334155);border-radius:12px;overflow:hidden">
        <div style="padding:24px;color:rgba(255,255,255,.6);font-size:14px">
          {{ t('hint') }}
        </div>
        <CilDock :model="apps" position="bottom" />
      </div>
    `})},o={render:()=>({components:{CilDock:n},setup(){return i()},template:`
      <div style="position:relative;width:100%;height:320px;background:linear-gradient(135deg,#134e4a,#0f766e);border-radius:12px;overflow:hidden">
        <CilDock :model="apps" position="top" />
        <div style="position:absolute;bottom:24px;left:24px;color:rgba(255,255,255,.6);font-size:14px">
          {{ t('hintTop') }}
        </div>
      </div>
    `})},t={render:()=>({components:{CilDock:n},setup(){return i()},template:`
      <div style="position:relative;width:100%;height:320px;background:linear-gradient(135deg,#312e81,#4338ca);border-radius:12px;overflow:hidden">
        <CilDock :model="apps" position="left" />
        <div style="position:absolute;bottom:24px;right:24px;color:rgba(255,255,255,.6);font-size:14px">
          {{ t('hintLeft') }}
        </div>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilDock
    },
    setup() {
      return useApps();
    },
    template: \`
      <div style="position:relative;width:100%;height:320px;background:linear-gradient(135deg,#1e293b,#334155);border-radius:12px;overflow:hidden">
        <div style="padding:24px;color:rgba(255,255,255,.6);font-size:14px">
          {{ t('hint') }}
        </div>
        <CilDock :model="apps" position="bottom" />
      </div>
    \`
  })
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilDock
    },
    setup() {
      return useApps();
    },
    template: \`
      <div style="position:relative;width:100%;height:320px;background:linear-gradient(135deg,#134e4a,#0f766e);border-radius:12px;overflow:hidden">
        <CilDock :model="apps" position="top" />
        <div style="position:absolute;bottom:24px;left:24px;color:rgba(255,255,255,.6);font-size:14px">
          {{ t('hintTop') }}
        </div>
      </div>
    \`
  })
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilDock
    },
    setup() {
      return useApps();
    },
    template: \`
      <div style="position:relative;width:100%;height:320px;background:linear-gradient(135deg,#312e81,#4338ca);border-radius:12px;overflow:hidden">
        <CilDock :model="apps" position="left" />
        <div style="position:absolute;bottom:24px;right:24px;color:rgba(255,255,255,.6);font-size:14px">
          {{ t('hintLeft') }}
        </div>
      </div>
    \`
  })
}`,...t.parameters?.docs?.source}}};const f=["Bottom","Top","Left"];export{e as Bottom,t as Left,o as Top,f as __namedExportsOrder,v as default};
