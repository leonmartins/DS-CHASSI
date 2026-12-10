import{u as a,c as t}from"./iframe-f2lP7eFx.js";import{_ as o}from"./CilTieredMenu-CUoMJ49o.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DHbTDdah.js";import"./index-f0-MOWs7.js";import"./index-KP84dxIY.js";import"./index-DkqCTD3N.js";import"./index-CXo8GkAa.js";import"./index-p5AFWaey.js";import"./index-_zjkA5LJ.js";import"./CilIcon-Ch44HWWn.js";const c={"pt-BR":{model:[{label:"Sinistros",cilIcon:"search",items:[{label:"Abrir Sinistro",cilIcon:"add"},{label:"Cancelar",cilIcon:"delete"}]},{label:"Orçamentos",cilIcon:"edit",items:[{label:"Novo",cilIcon:"add"},{label:"Exportar",cilIcon:"download",items:[{label:"Exportar PDF",cilIcon:"download"},{label:"Exportar Excel",cilIcon:"download"}]}]}]},en:{model:[{label:"Claims",cilIcon:"search",items:[{label:"Open Claim",cilIcon:"add"},{label:"Cancel",cilIcon:"delete"}]},{label:"Quotes",cilIcon:"edit",items:[{label:"New",cilIcon:"add"},{label:"Export",cilIcon:"download",items:[{label:"Export PDF",cilIcon:"download"},{label:"Export Excel",cilIcon:"download"}]}]}]},"es-MX":{model:[{label:"Siniestros",cilIcon:"search",items:[{label:"Abrir Siniestro",cilIcon:"add"},{label:"Cancelar",cilIcon:"delete"}]},{label:"Presupuestos",cilIcon:"edit",items:[{label:"Nuevo",cilIcon:"add"},{label:"Exportar",cilIcon:"download",items:[{label:"Exportar PDF",cilIcon:"download"},{label:"Exportar Excel",cilIcon:"download"}]}]}]}},S={title:"Ui/Navigation/TieredMenu",component:o,tags:["autodocs"],argTypes:{popup:{control:"boolean"}}},e={render:()=>({components:{CilTieredMenu:o},setup(){const{tm:l}=a({useScope:"local",messages:c});return{model:t(()=>l("model"))}},template:'<CilTieredMenu :model="model" style="max-width:220px" />'})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilTieredMenu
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
    template: \`<CilTieredMenu :model="model" style="max-width:220px" />\`
  })
}`,...e.parameters?.docs?.source}}};const w=["Default"];export{e as Default,w as __namedExportsOrder,S as default};
