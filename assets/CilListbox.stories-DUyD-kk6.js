import{u as t}from"./iframe-f2lP7eFx.js";import{_ as i}from"./CilListbox-edOrToIs.js";import"./preload-helper-PPVm8Dsz.js";import"./index-uIh8na80.js";import"./index-bnOIg6ph.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-BXwZ1ldr.js";import"./index-Cza7dxaH.js";import"./index-DilP46Z3.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-ZhWAdK_X.js";import"./index-_zjkA5LJ.js";import"./index-Bf6XFPcx.js";import"./index-vqMxGldH.js";const c={"pt-BR":{selectService:"Selecionar serviço",structural:"Estrutural",mechanical:"Mecânico",accessories:"Acessórios",bodywork:"Funilaria",bodyworkDesc:"Reparos na estrutura da carroceria",painting:"Pintura",paintingDesc:"Pintura parcial ou total do veículo",mechanics:"Mecânica",mechanicsDesc:"Revisão e troca de peças mecânicas",electrical:"Elétrica",electricalDesc:"Diagnóstico e reparo elétrico",brakes:"Freios",brakesDesc:"Amortecedores, molas e alinhamento",glass:"Vidros",glassDesc:"Para-brisa, janelas e retrovisores",armoring:"Blindagem",armoringDesc:"Instalação de blindagem veicular"},en:{selectService:"Select service",structural:"Structural",mechanical:"Mechanical",accessories:"Accessories",bodywork:"Bodywork",bodyworkDesc:"Repairs to the vehicle body structure",painting:"Painting",paintingDesc:"Partial or full vehicle painting",mechanics:"Mechanics",mechanicsDesc:"Inspection and replacement of mechanical parts",electrical:"Electrical",electricalDesc:"Diagnostics and electrical repair",brakes:"Brakes",brakesDesc:"Shock absorbers, springs and alignment",glass:"Glass",glassDesc:"Windshield, windows and mirrors",armoring:"Armoring",armoringDesc:"Vehicle armoring installation"},"es-MX":{selectService:"Seleccionar servicio",structural:"Estructural",mechanical:"Mecánico",accessories:"Accesorios",bodywork:"Carrocería",bodyworkDesc:"Reparaciones en la estructura de la carrocería",painting:"Pintura",paintingDesc:"Pintura parcial o total del vehículo",mechanics:"Mecánica",mechanicsDesc:"Revisión y cambio de piezas mecánicas",electrical:"Eléctrica",electricalDesc:"Diagnóstico y reparación eléctrica",brakes:"Frenos",brakesDesc:"Amortiguadores, resortes y alineación",glass:"Cristales",glassDesc:"Parabrisas, ventanas y espejos",armoring:"Blindaje",armoringDesc:"Instalación de blindaje vehicular"}},s=[{label:"Porto Seguro",value:"porto"},{label:"Mapfre",value:"mapfre"},{label:"Tokio Marine",value:"tokio"},{label:"Bradesco Seguros",value:"bradesco"},{label:"Allianz",value:"allianz"},{label:"SulAmerica",value:"sulamerica"},{label:"Zurich",value:"zurich"},{label:"Liberty",value:"liberty"}],M={title:"Ui/Form/Listbox",component:i,tags:["autodocs"],argTypes:{multiple:{control:"boolean"},filter:{control:"boolean"},checkmark:{control:"boolean"},disabled:{control:"boolean"}}},a={args:{options:s,optionLabel:"label",optionValue:"value"}},r={args:{options:s,optionLabel:"label",optionValue:"value",multiple:!0,checkmark:!0}},l={args:{options:s,optionLabel:"label",optionValue:"value",filter:!0,filterPlaceholder:"Buscar seguradora..."}},o={render:()=>({components:{CilListbox:i},setup(){const{t:e}=t({useScope:"local",messages:c});return{grouped:[{label:e("structural"),items:[{label:e("bodywork"),value:"bodywork"},{label:e("painting"),value:"painting"}]},{label:e("mechanical"),items:[{label:e("mechanics"),value:"mechanics"},{label:e("electrical"),value:"electrical"},{label:e("brakes"),value:"brakes"}]},{label:e("accessories"),items:[{label:e("glass"),value:"glass"},{label:e("armoring"),value:"armoring"}]}],t:e}},template:`
      <CilListbox
        :options="grouped"
        option-label="label"
        option-group-label="label"
        option-group-children="items"
        :placeholder="t('selectService')"
        style="width:240px"
      />
    `})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    options: INSURERS,
    optionLabel: 'label',
    optionValue: 'value'
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    options: INSURERS,
    optionLabel: 'label',
    optionValue: 'value',
    multiple: true,
    checkmark: true
  }
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    options: INSURERS,
    optionLabel: 'label',
    optionValue: 'value',
    filter: true,
    filterPlaceholder: 'Buscar seguradora...'
  }
}`,...l.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilListbox
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const grouped = [{
        label: t('structural'),
        items: [{
          label: t('bodywork'),
          value: 'bodywork'
        }, {
          label: t('painting'),
          value: 'painting'
        }]
      }, {
        label: t('mechanical'),
        items: [{
          label: t('mechanics'),
          value: 'mechanics'
        }, {
          label: t('electrical'),
          value: 'electrical'
        }, {
          label: t('brakes'),
          value: 'brakes'
        }]
      }, {
        label: t('accessories'),
        items: [{
          label: t('glass'),
          value: 'glass'
        }, {
          label: t('armoring'),
          value: 'armoring'
        }]
      }];
      return {
        grouped,
        t
      };
    },
    template: \`
      <CilListbox
        :options="grouped"
        option-label="label"
        option-group-label="label"
        option-group-children="items"
        :placeholder="t('selectService')"
        style="width:240px"
      />
    \`
  })
}`,...o.parameters?.docs?.source}}};const L=["Default","Multiple","Filtered","WithGroupedOptions"];export{a as Default,l as Filtered,r as Multiple,o as WithGroupedOptions,L as __namedExportsOrder,M as default};
