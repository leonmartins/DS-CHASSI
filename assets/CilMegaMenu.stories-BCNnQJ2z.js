import{u as t,c as a}from"./iframe-f2lP7eFx.js";import{_ as l}from"./CilMegaMenu-CIHEIO6-.js";import"./preload-helper-PPVm8Dsz.js";import"./index-f97YizLZ.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-CLBn055j.js";import"./index-CXo8GkAa.js";import"./index-_zjkA5LJ.js";import"./CilIcon-Ch44HWWn.js";const i={"pt-BR":{model:[{label:"Sinistros",cilIcon:"search",items:[[{label:"Ações",items:[{label:"Abrir Sinistro",cilIcon:"add"},{label:"Cancelar Sinistro",cilIcon:"delete"},{label:"Editar Dados",cilIcon:"edit"}]},{label:"Consultas",items:[{label:"Sinistros Ativos",cilIcon:"search"},{label:"Histórico",cilIcon:"favorite"}]}]]},{label:"Orçamentos",cilIcon:"download",items:[[{label:"Orçamentos",items:[{label:"Novo Orçamento",cilIcon:"add"},{label:"Exportar PDF",cilIcon:"download"}]}]]},{label:"Configurações",cilIcon:"settings"}]},en:{model:[{label:"Claims",cilIcon:"search",items:[[{label:"Actions",items:[{label:"Open Claim",cilIcon:"add"},{label:"Cancel Claim",cilIcon:"delete"},{label:"Edit Data",cilIcon:"edit"}]},{label:"Queries",items:[{label:"Active Claims",cilIcon:"search"},{label:"History",cilIcon:"favorite"}]}]]},{label:"Quotes",cilIcon:"download",items:[[{label:"Quotes",items:[{label:"New Quote",cilIcon:"add"},{label:"Export PDF",cilIcon:"download"}]}]]},{label:"Settings",cilIcon:"settings"}]},"es-MX":{model:[{label:"Siniestros",cilIcon:"search",items:[[{label:"Acciones",items:[{label:"Abrir Siniestro",cilIcon:"add"},{label:"Cancelar Siniestro",cilIcon:"delete"},{label:"Editar Datos",cilIcon:"edit"}]},{label:"Consultas",items:[{label:"Siniestros Activos",cilIcon:"search"},{label:"Historial",cilIcon:"favorite"}]}]]},{label:"Presupuestos",cilIcon:"download",items:[[{label:"Presupuestos",items:[{label:"Nuevo Presupuesto",cilIcon:"add"},{label:"Exportar PDF",cilIcon:"download"}]}]]},{label:"Configuración",cilIcon:"settings"}]}},g={title:"Ui/Navigation/MegaMenu",component:l,tags:["autodocs"],argTypes:{orientation:{control:"select",options:["horizontal","vertical"]}}},e={render:()=>({components:{CilMegaMenu:l},setup(){const{tm:o}=t({useScope:"local",messages:i});return{model:a(()=>o("model"))}},template:'<CilMegaMenu :model="model" orientation="horizontal" />'})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilMegaMenu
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
    template: \`<CilMegaMenu :model="model" orientation="horizontal" />\`
  })
}`,...e.parameters?.docs?.source}}};const C=["Default"];export{e as Default,C as __namedExportsOrder,g as default};
