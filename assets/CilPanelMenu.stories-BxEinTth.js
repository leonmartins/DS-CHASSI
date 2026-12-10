import{u as t,c as i}from"./iframe-f2lP7eFx.js";import{_ as l}from"./CilPanelMenu-Tvg_eGTR.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BsAK6QYO.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-DUl-AhbH.js";import"./index-_zjkA5LJ.js";import"./CilIcon-Ch44HWWn.js";const a={"pt-BR":{model:[{label:"Sinistros",cilIcon:"search",items:[{label:"Abrir Sinistro",cilIcon:"add"},{label:"Listar Sinistros",cilIcon:"search"},{label:"Cancelar Sinistro",cilIcon:"delete"}]},{label:"Orçamentos",cilIcon:"edit",items:[{label:"Novo Orçamento",cilIcon:"add"},{label:"Editar Orçamento",cilIcon:"edit"},{label:"Exportar PDF",cilIcon:"download"}]},{label:"Configurações",cilIcon:"settings",items:[{label:"Preferências",cilIcon:"settings"},{label:"Integrações",cilIcon:"menu"}]}]},en:{model:[{label:"Claims",cilIcon:"search",items:[{label:"Open Claim",cilIcon:"add"},{label:"List Claims",cilIcon:"search"},{label:"Cancel Claim",cilIcon:"delete"}]},{label:"Quotes",cilIcon:"edit",items:[{label:"New Quote",cilIcon:"add"},{label:"Edit Quote",cilIcon:"edit"},{label:"Export PDF",cilIcon:"download"}]},{label:"Settings",cilIcon:"settings",items:[{label:"Preferences",cilIcon:"settings"},{label:"Integrations",cilIcon:"menu"}]}]},"es-MX":{model:[{label:"Siniestros",cilIcon:"search",items:[{label:"Abrir Siniestro",cilIcon:"add"},{label:"Listar Siniestros",cilIcon:"search"},{label:"Cancelar Siniestro",cilIcon:"delete"}]},{label:"Presupuestos",cilIcon:"edit",items:[{label:"Nuevo Presupuesto",cilIcon:"add"},{label:"Editar Presupuesto",cilIcon:"edit"},{label:"Exportar PDF",cilIcon:"download"}]},{label:"Configuración",cilIcon:"settings",items:[{label:"Preferencias",cilIcon:"settings"},{label:"Integraciones",cilIcon:"menu"}]}]}},S={title:"Ui/Navigation/PanelMenu",component:l,tags:["autodocs"],argTypes:{multiple:{control:"boolean"}}},e={render:()=>({components:{CilPanelMenu:l},setup(){const{tm:o}=t({useScope:"local",messages:a});return{model:i(()=>o("model"))}},template:'<CilPanelMenu :model="model" style="max-width:280px" />'})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilPanelMenu
    },
    setup() {
      const {
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const model = computed(() => tm('model') as (typeof MESSAGES)['pt-BR']['model']);
      return {
        model
      };
    },
    template: \`<CilPanelMenu :model="model" style="max-width:280px" />\`
  })
}`,...e.parameters?.docs?.source}}};const g=["Default"];export{e as Default,g as __namedExportsOrder,S as default};
