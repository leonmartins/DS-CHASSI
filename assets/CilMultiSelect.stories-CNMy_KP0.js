import{u}from"./iframe-f2lP7eFx.js";import{_ as c}from"./CilMultiSelect-CqODQcpz.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BXwZ1ldr.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-BsAK6QYO.js";import"./index-Cza7dxaH.js";import"./index-vqMxGldH.js";import"./index-CYCYrHGz.js";import"./index-2UAMmTuJ.js";import"./index-DD5KAia4.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-ZhWAdK_X.js";import"./index-B82Q01Dz.js";import"./index-DilP46Z3.js";import"./index-f0-MOWs7.js";import"./index-KP84dxIY.js";import"./index-_zjkA5LJ.js";import"./index-Bf6XFPcx.js";const m={"pt-BR":{selectByCategory:"Selecionar serviços por categoria",structural:"Estrutural",mechanical:"Mecânico",accessories:"Acessórios",search:"Buscar..."},en:{selectByCategory:"Select services by category",structural:"Structural",mechanical:"Mechanical",accessories:"Accessories",search:"Search..."},"es-MX":{selectByCategory:"Seleccionar servicios por categoría",structural:"Estructural",mechanical:"Mecánico",accessories:"Accesorios",search:"Buscar..."}},e=[{label:"Funilaria",value:"bodywork",category:"Estrutural"},{label:"Pintura",value:"painting",category:"Estrutural"},{label:"Mecanica",value:"mechanics",category:"Mecanico"},{label:"Eletrica",value:"electrical",category:"Mecanico"},{label:"Freios",value:"brakes",category:"Mecanico"},{label:"Suspensao",value:"suspension",category:"Mecanico"},{label:"Ar-condicionado",value:"ac",category:"Mecanico"},{label:"Vidros",value:"glass",category:"Acessorios"},{label:"Blindagem",value:"armoring",category:"Acessorios"}],k={title:"Ui/Form/MultiSelect",component:c,tags:["autodocs"],argTypes:{display:{control:"select",options:["comma","chip"]},filter:{control:"boolean"},disabled:{control:"boolean"},invalid:{control:"boolean"}}},r={args:{options:e,optionLabel:"label",optionValue:"value",placeholder:"Selecionar servicos"}},l={args:{options:e,optionLabel:"label",optionValue:"value",placeholder:"Buscar e selecionar",filter:!0}},t={args:{options:e,optionLabel:"label",optionValue:"value",display:"chip",placeholder:"Selecionar servicos",modelValue:["bodywork","painting"]}},s={render:()=>({components:{CilMultiSelect:c},setup(){const{t:a}=u({useScope:"local",messages:m}),n=[],p=[{label:a("structural"),items:e.filter(o=>o.category==="Estrutural")},{label:a("mechanical"),items:e.filter(o=>o.category==="Mecanico")},{label:a("accessories"),items:e.filter(o=>o.category==="Acessorios")}];return{value:n,groups:p,t:a}},template:`
      <CilMultiSelect
        v-model="value"
        :options="groups"
        option-label="label"
        option-value="value"
        option-group-label="label"
        option-group-children="items"
        display="chip"
        :placeholder="t('selectByCategory')"
        :filter="true"
        :filter-placeholder="t('search')"
        style="width:300px"
      />
    `})},i={args:{options:e,optionLabel:"label",optionValue:"value",disabled:!0,placeholder:"Desabilitado"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    options: SERVICES,
    optionLabel: 'label',
    optionValue: 'value',
    placeholder: 'Selecionar servicos'
  }
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    options: SERVICES,
    optionLabel: 'label',
    optionValue: 'value',
    placeholder: 'Buscar e selecionar',
    filter: true
  }
}`,...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    options: SERVICES,
    optionLabel: 'label',
    optionValue: 'value',
    display: 'chip',
    placeholder: 'Selecionar servicos',
    modelValue: ['bodywork', 'painting']
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilMultiSelect
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const value = [] as string[];
      const groups = [{
        label: t('structural'),
        items: SERVICES.filter(s => s.category === 'Estrutural')
      }, {
        label: t('mechanical'),
        items: SERVICES.filter(s => s.category === 'Mecanico')
      }, {
        label: t('accessories'),
        items: SERVICES.filter(s => s.category === 'Acessorios')
      }];
      return {
        value,
        groups,
        t
      };
    },
    template: \`
      <CilMultiSelect
        v-model="value"
        :options="groups"
        option-label="label"
        option-value="value"
        option-group-label="label"
        option-group-children="items"
        display="chip"
        :placeholder="t('selectByCategory')"
        :filter="true"
        :filter-placeholder="t('search')"
        style="width:300px"
      />
    \`
  })
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    options: SERVICES,
    optionLabel: 'label',
    optionValue: 'value',
    disabled: true,
    placeholder: 'Desabilitado'
  }
}`,...i.parameters?.docs?.source}}};const x=["Default","WithFilter","ChipDisplay","WithGrouping","Disabled"];export{t as ChipDisplay,r as Default,i as Disabled,l as WithFilter,s as WithGrouping,x as __namedExportsOrder,k as default};
