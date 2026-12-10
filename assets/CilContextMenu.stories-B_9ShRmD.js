import{u as c,r as l,c as d}from"./iframe-f2lP7eFx.js";import{_ as n}from"./CilContextMenu-B_SS87d2.js";import"./preload-helper-PPVm8Dsz.js";import"./index-KP84dxIY.js";import"./index-DkqCTD3N.js";import"./index-CXo8GkAa.js";import"./index-p5AFWaey.js";import"./index-_zjkA5LJ.js";import"./CilIcon-Ch44HWWn.js";const m={"pt-BR":{hint:"Clique com o botão direito para abrir o menu do sinistro",model:[{label:"Ver Sinistro",cilIcon:"search"},{label:"Editar Dados",cilIcon:"edit"},{separator:!0},{label:"Cancelar Sinistro",cilIcon:"delete"}]},en:{hint:"Right-click to open the claim menu",model:[{label:"View Claim",cilIcon:"search"},{label:"Edit Data",cilIcon:"edit"},{separator:!0},{label:"Cancel Claim",cilIcon:"delete"}]},"es-MX":{hint:"Haga clic derecho para abrir el menú del siniestro",model:[{label:"Ver Siniestro",cilIcon:"search"},{label:"Editar Datos",cilIcon:"edit"},{separator:!0},{label:"Cancelar Siniestro",cilIcon:"delete"}]}},S={title:"Ui/Navigation/ContextMenu",component:n,tags:["autodocs"]},e={args:{},render:r=>({components:{CilContextMenu:n},setup(){const{t:a,tm:s}=c({useScope:"local",messages:m}),i=d(()=>s("model")),t=l();return{args:r,t:a,model:i,cm:t,onContextMenu:o=>{o.preventDefault(),t.value?.show(o)}}},template:`
      <div style="position:relative">
        <div
          @contextmenu.prevent="onContextMenu"
          style="height:150px;background:var(--p-surface-100,#f5f5f5);border:2px dashed var(--p-surface-300,#dee2e6);border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:context-menu;user-select:none;font-size:14px"
        >
          {{ t('hint') }}
        </div>
        <CilContextMenu ref="cm" :model="model" />
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {},
  render: args => ({
    components: {
      CilContextMenu
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const model = computed(() => tm('model') as (typeof MESSAGES)['pt-BR']['model']);
      const cm = ref();
      const onContextMenu = (e: MouseEvent) => {
        e.preventDefault();
        cm.value?.show(e);
      };
      return {
        args,
        t,
        model,
        cm,
        onContextMenu
      };
    },
    template: \`
      <div style="position:relative">
        <div
          @contextmenu.prevent="onContextMenu"
          style="height:150px;background:var(--p-surface-100,#f5f5f5);border:2px dashed var(--p-surface-300,#dee2e6);border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:context-menu;user-select:none;font-size:14px"
        >
          {{ t('hint') }}
        </div>
        <CilContextMenu ref="cm" :model="model" />
      </div>
    \`
  })
}`,...e.parameters?.docs?.source}}};const E=["Default"];export{e as Default,E as __namedExportsOrder,S as default};
