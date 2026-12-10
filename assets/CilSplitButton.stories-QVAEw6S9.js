import{u as n,c}from"./iframe-f2lP7eFx.js";import{_ as s}from"./CilSplitButton-DvtMo9QF.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BsAK6QYO.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-_mCFngl7.js";import"./index-vqMxGldH.js";import"./index-Bs9xJw4-.js";import"./index-ZhWAdK_X.js";import"./index-_zjkA5LJ.js";import"./index-DHbTDdah.js";import"./index-f0-MOWs7.js";import"./index-KP84dxIY.js";import"./index-CXo8GkAa.js";import"./CilIcon-Ch44HWWn.js";const a={"pt-BR":{exportLabel:"Exportar Laudo",primary:"Primário",success:"Sucesso",warning:"Atenção",danger:"Perigo",saveModel:[{label:"Salvar como Rascunho",cilIcon:"edit"},{label:"Salvar e Enviar",cilIcon:"check"},{label:"Salvar como Modelo",cilIcon:"download"}],actionModel:[{label:"Editar",cilIcon:"edit"},{label:"Duplicar",cilIcon:"add"},{separator:!0},{label:"Arquivar",cilIcon:"download"},{label:"Excluir",cilIcon:"delete"}]},en:{exportLabel:"Export Report",primary:"Primary",success:"Success",warning:"Warning",danger:"Danger",saveModel:[{label:"Save as Draft",cilIcon:"edit"},{label:"Save and Submit",cilIcon:"check"},{label:"Save as Template",cilIcon:"download"}],actionModel:[{label:"Edit",cilIcon:"edit"},{label:"Duplicate",cilIcon:"add"},{separator:!0},{label:"Archive",cilIcon:"download"},{label:"Delete",cilIcon:"delete"}]},"es-MX":{exportLabel:"Exportar Informe",primary:"Primario",success:"Éxito",warning:"Advertencia",danger:"Peligro",saveModel:[{label:"Guardar como Borrador",cilIcon:"edit"},{label:"Guardar y Enviar",cilIcon:"check"},{label:"Guardar como Plantilla",cilIcon:"download"}],actionModel:[{label:"Editar",cilIcon:"edit"},{label:"Duplicar",cilIcon:"add"},{separator:!0},{label:"Archivar",cilIcon:"download"},{label:"Eliminar",cilIcon:"delete"}]}},m=a["pt-BR"].saveModel,p=a["pt-BR"].actionModel,O={title:"Ui/Actions/Button/SplitButton",component:s,tags:["autodocs"],argTypes:{severity:{control:"select",options:["primary","secondary","success","info","warn","danger","contrast"]},size:{control:"select",options:["small","large"]}}},e={args:{label:"Salvar Orçamento",model:m}},o={render:()=>({components:{CilSplitButton:s},setup(){const{t:r,tm:i}=n({useScope:"local",messages:a});return{model:c(()=>i("saveModel")),t:r}},template:`<CilSplitButton :label="t('exportLabel')" :model="model" variant="outlined" />`})},l={render:()=>({components:{CilSplitButton:s},setup(){const{t:r,tm:i}=n({useScope:"local",messages:a});return{model:c(()=>i("actionModel")),t:r}},template:`
      <div style="display:flex;flex-wrap:wrap;gap:12px">
        <CilSplitButton :label="t('primary')" :model="model" severity="primary" />
        <CilSplitButton :label="t('success')" :model="model" severity="success" />
        <CilSplitButton :label="t('warning')" :model="model" severity="warn" />
        <CilSplitButton :label="t('danger')" :model="model" severity="danger" />
      </div>
    `})},t={args:{label:"Ações do Sinistro",model:p}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Salvar Orçamento',
    model: SAVE_MODEL
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSplitButton
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const model = computed(() => tm('saveModel') as ModelItem[]);
      return {
        model,
        t
      };
    },
    template: \`<CilSplitButton :label="t('exportLabel')" :model="model" variant="outlined" />\`
  })
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSplitButton
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const model = computed(() => tm('actionModel') as ModelItem[]);
      return {
        model,
        t
      };
    },
    template: \`
      <div style="display:flex;flex-wrap:wrap;gap:12px">
        <CilSplitButton :label="t('primary')" :model="model" severity="primary" />
        <CilSplitButton :label="t('success')" :model="model" severity="success" />
        <CilSplitButton :label="t('warning')" :model="model" severity="warn" />
        <CilSplitButton :label="t('danger')" :model="model" severity="danger" />
      </div>
    \`
  })
}`,...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Ações do Sinistro',
    model: ACTION_MODEL
  }
}`,...t.parameters?.docs?.source}}};const L=["Default","Outlined","Severities","WithSeparator"];export{e as Default,o as Outlined,l as Severities,t as WithSeparator,L as __namedExportsOrder,O as default};
