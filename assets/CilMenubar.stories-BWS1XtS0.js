import{u as n,c as t}from"./iframe-f2lP7eFx.js";import{_ as o}from"./CilMenubar-BI_xU_JQ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-f97YizLZ.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-CLBn055j.js";import"./index-CXo8GkAa.js";import"./index-_zjkA5LJ.js";import"./CilIcon-Ch44HWWn.js";const s={"pt-BR":{model:[{label:"Sinistros",cilIcon:"search",items:[{label:"Abrir Sinistro",cilIcon:"add"},{label:"Listar Sinistros",cilIcon:"search"}]},{label:"Orçamentos",cilIcon:"edit",items:[{label:"Novo Orçamento",cilIcon:"add"},{label:"Exportar PDF",cilIcon:"download"}]},{label:"Configurações",cilIcon:"settings"}]},en:{model:[{label:"Claims",cilIcon:"search",items:[{label:"Open Claim",cilIcon:"add"},{label:"List Claims",cilIcon:"search"}]},{label:"Quotes",cilIcon:"edit",items:[{label:"New Quote",cilIcon:"add"},{label:"Export PDF",cilIcon:"download"}]},{label:"Settings",cilIcon:"settings"}]},"es-MX":{model:[{label:"Siniestros",cilIcon:"search",items:[{label:"Abrir Siniestro",cilIcon:"add"},{label:"Listar Siniestros",cilIcon:"search"}]},{label:"Presupuestos",cilIcon:"edit",items:[{label:"Nuevo Presupuesto",cilIcon:"add"},{label:"Exportar PDF",cilIcon:"download"}]},{label:"Configuración",cilIcon:"settings"}]}},g={title:"Ui/Navigation/Menubar",component:o,tags:["autodocs"]},e={render:()=>({components:{CilMenubar:o},setup(){const{tm:l}=n({useScope:"local",messages:s});return{model:t(()=>l("model"))}},template:'<CilMenubar :model="model" />'})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilMenubar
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
    template: \`<CilMenubar :model="model" />\`
  })
}`,...e.parameters?.docs?.source}}};const E=["Default"];export{e as Default,E as __namedExportsOrder,g as default};
