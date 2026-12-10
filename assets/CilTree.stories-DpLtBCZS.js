import{u as p,c as d}from"./iframe-f2lP7eFx.js";import{_ as i}from"./CilTree-De_dIy41.js";import"./preload-helper-PPVm8Dsz.js";import"./index-C2_-S0X0.js";import"./index-Cza7dxaH.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-vqMxGldH.js";import"./index-DilP46Z3.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-ZhWAdK_X.js";import"./index-BXwZ1ldr.js";import"./index-BsAK6QYO.js";import"./index-DUl-AhbH.js";import"./index-DD5KAia4.js";import"./index-2UAMmTuJ.js";import"./index-_zjkA5LJ.js";const m={"pt-BR":{filterPh:"Buscar documentos...",checkboxHint:"Marque as etapas concluídas. Itens pai refletem seleção parcial.",sinTitle:"Checklist do Sinistro SIN-2026-0042",orcTitle:"Checklist do Orçamento ORC-2026-0101",sinTasks:["Receber documentação do segurado","Designar vistoriador","Realizar vistoria técnica"],orcTasks:["Submeter orçamento à seguradora","Aguardar aprovação Mapfre","Autorizar reparo na oficina"]},en:{filterPh:"Search documents...",checkboxHint:"Check completed tasks. Parent items reflect partial selection.",sinTitle:"Claim Checklist SIN-2026-0042",orcTitle:"Quote Checklist ORC-2026-0101",sinTasks:["Receive insured party documents","Assign surveyor","Perform technical survey"],orcTasks:["Submit quote to insurer","Await Mapfre approval","Authorize repair at workshop"]},"es-MX":{filterPh:"Buscar documentos...",checkboxHint:"Marque las etapas completadas. Los elementos padre reflejan selección parcial.",sinTitle:"Lista de Verificación del Siniestro SIN-2026-0042",orcTitle:"Lista de Verificación del Presupuesto ORC-2026-0101",sinTasks:["Recibir documentación del asegurado","Designar inspector","Realizar inspección técnica"],orcTasks:["Enviar presupuesto a la aseguradora","Aguardar aprobación de Mapfre","Autorizar reparación en el taller"]}},l=[{key:"0",label:"SIN-2026-0042",children:[{key:"0-0",label:"Documentos",children:[{key:"0-0-0",label:"Boletim de Ocorrencia (BO-20260605).pdf"},{key:"0-0-1",label:"CNH do Segurado.pdf"},{key:"0-0-2",label:"CRLV-Honda-Civic-2023.pdf"}]},{key:"0-1",label:"Fotos",children:[{key:"0-1-0",label:"foto-frente-01.jpg"},{key:"0-1-1",label:"foto-lateral-esq.jpg"}]},{key:"0-2",label:"Laudos",children:[{key:"0-2-0",label:"Laudo-AutoTech-20260610.pdf"},{key:"0-2-1",label:"Aprovacao-Mapfre-20260612.pdf"}]},{key:"0-3",label:"orcamento-ORC-2026-0101.pdf"}]},{key:"1",label:"SIN-2026-0051",children:[{key:"1-0",label:"BO-20260615.pdf"},{key:"1-1",label:"Fotos do dano.zip"}]},{key:"2",label:"relatorio-junho-2026.xlsx"}],F={title:"Ui/DataDisplay/Tree",component:i,tags:["autodocs"],argTypes:{selectionMode:{control:"select",options:["","single","multiple","checkbox"],description:"Node selection mode."},filter:{control:"boolean",description:"Show the filter input to search nodes."}}},r={args:{value:l}},o={render:()=>({components:{CilTree:i},setup(){const{t:e}=p({useScope:"local",messages:m});return{FILE_TREE:l,t:e}},template:`<CilTree :value="FILE_TREE" :filter="true" :filterPlaceholder="t('filterPh')" />`})},t={render:()=>({components:{CilTree:i},setup(){const{t:e,tm:c}=p({useScope:"local",messages:m});return{taskTree:d(()=>[{key:"sinistro",label:e("sinTitle"),children:c("sinTasks").map((s,n)=>({key:`sin-${n}`,label:s}))},{key:"orcamento",label:e("orcTitle"),children:c("orcTasks").map((s,n)=>({key:`orc-${n}`,label:s}))}]),t:e}},template:`
      <div>
        <p style="font-size:13px;color:var(--p-text-muted-color,#888);margin-bottom:12px">
          {{ t('checkboxHint') }}
        </p>
        <CilTree :value="taskTree" selection-mode="checkbox" />
      </div>
    `})},a={args:{value:l,selectionMode:"single"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: FILE_TREE
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilTree
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        FILE_TREE,
        t
      };
    },
    template: \`<CilTree :value="FILE_TREE" :filter="true" :filterPlaceholder="t('filterPh')" />\`
  })
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilTree
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const taskTree = computed(() => [{
        key: 'sinistro',
        label: t('sinTitle'),
        children: (tm('sinTasks') as string[]).map((label, i) => ({
          key: \`sin-\${i}\`,
          label
        }))
      }, {
        key: 'orcamento',
        label: t('orcTitle'),
        children: (tm('orcTasks') as string[]).map((label, i) => ({
          key: \`orc-\${i}\`,
          label
        }))
      }]);
      return {
        taskTree,
        t
      };
    },
    template: \`
      <div>
        <p style="font-size:13px;color:var(--p-text-muted-color,#888);margin-bottom:12px">
          {{ t('checkboxHint') }}
        </p>
        <CilTree :value="taskTree" selection-mode="checkbox" />
      </div>
    \`
  })
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: FILE_TREE,
    selectionMode: 'single'
  }
}`,...a.parameters?.docs?.source}}};const P=["Default","Filterable","Checkbox","SingleSelect"];export{t as Checkbox,r as Default,o as Filterable,a as SingleSelect,P as __namedExportsOrder,F as default};
