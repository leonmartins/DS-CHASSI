import{u as c}from"./iframe-f2lP7eFx.js";import{_ as r}from"./CilTreeSelect-DotWX07U.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BsAK6QYO.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-CYCYrHGz.js";import"./index-B82Q01Dz.js";import"./index-ZhWAdK_X.js";import"./index-f0-MOWs7.js";import"./index-KP84dxIY.js";import"./index-_zjkA5LJ.js";import"./index-C2_-S0X0.js";import"./index-Cza7dxaH.js";import"./index-vqMxGldH.js";import"./index-DilP46Z3.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-BXwZ1ldr.js";import"./index-DUl-AhbH.js";import"./index-DD5KAia4.js";import"./index-2UAMmTuJ.js";const n={"pt-BR":{placeholder:"Selecione o serviço",checkboxPh:"Selecione serviços",disabledPh:"Desabilitado",nodes:[{key:"0",label:"Serviços Estruturais",children:[{key:"0-0",label:"Funilaria"},{key:"0-1",label:"Pintura"}]},{key:"1",label:"Serviços Mecânicos",children:[{key:"1-0",label:"Mecânica Geral"},{key:"1-1",label:"Suspensão e Freios"}]}]},en:{placeholder:"Select service",checkboxPh:"Select services",disabledPh:"Disabled",nodes:[{key:"0",label:"Structural Services",children:[{key:"0-0",label:"Bodywork"},{key:"0-1",label:"Painting"}]},{key:"1",label:"Mechanical Services",children:[{key:"1-0",label:"General Mechanics"},{key:"1-1",label:"Suspension & Brakes"}]}]},"es-MX":{placeholder:"Seleccione el servicio",checkboxPh:"Seleccione servicios",disabledPh:"Deshabilitado",nodes:[{key:"0",label:"Servicios Estructurales",children:[{key:"0-0",label:"Carrocería"},{key:"0-1",label:"Pintura"}]},{key:"1",label:"Servicios Mecánicos",children:[{key:"1-0",label:"Mecánica General"},{key:"1-1",label:"Suspensión y Frenos"}]}]}},A={title:"Ui/Form/TreeSelect",component:r,tags:["autodocs"],argTypes:{selectionMode:{control:"select",options:["single","multiple","checkbox"]},display:{control:"select",options:["comma","chip"]},filter:{control:"boolean"},disabled:{control:"boolean"},invalid:{control:"boolean"}}},s={render:()=>({components:{CilTreeSelect:r},setup(){const{t:e,tm:o}=c({useScope:"local",messages:n});return{nodes:o("nodes"),t:e}},template:`<CilTreeSelect :options="nodes" :placeholder="t('placeholder')" />`})},t={render:()=>({components:{CilTreeSelect:r},setup(){const{t:e,tm:o}=c({useScope:"local",messages:n});return{nodes:o("nodes"),t:e}},template:`<CilTreeSelect :options="nodes" selectionMode="checkbox" :placeholder="t('checkboxPh')" />`})},l={render:()=>({components:{CilTreeSelect:r},setup(){const{t:e,tm:o}=c({useScope:"local",messages:n});return{nodes:o("nodes"),t:e}},template:`<CilTreeSelect :options="nodes" :placeholder="t('disabledPh')" disabled />`})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilTreeSelect
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const nodes = tm('nodes') as TreeNode[];
      return {
        nodes,
        t
      };
    },
    template: \`<CilTreeSelect :options="nodes" :placeholder="t('placeholder')" />\`
  })
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilTreeSelect
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const nodes = tm('nodes') as TreeNode[];
      return {
        nodes,
        t
      };
    },
    template: \`<CilTreeSelect :options="nodes" selectionMode="checkbox" :placeholder="t('checkboxPh')" />\`
  })
}`,...t.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilTreeSelect
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const nodes = tm('nodes') as TreeNode[];
      return {
        nodes,
        t
      };
    },
    template: \`<CilTreeSelect :options="nodes" :placeholder="t('disabledPh')" disabled />\`
  })
}`,...l.parameters?.docs?.source}}};const F=["Default","Checkbox","Disabled"];export{t as Checkbox,s as Default,l as Disabled,F as __namedExportsOrder,A as default};
