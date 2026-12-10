import{u as i,c as r}from"./iframe-f2lP7eFx.js";import{s as a}from"./index-BFjQSCOo.js";import{_ as t}from"./CilTreeTable-16-hhsYM.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";import"./index-vqMxGldH.js";import"./index-p5AFWaey.js";import"./index-BuOPhR8u.js";import"./index-CkuTDysh.js";import"./index-_zjkA5LJ.js";import"./index-bnOIg6ph.js";import"./index-BXwZ1ldr.js";import"./index-BsAK6QYO.js";import"./index-Cza7dxaH.js";import"./index-CYCYrHGz.js";import"./index-DilP46Z3.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-ZhWAdK_X.js";import"./index-f0-MOWs7.js";import"./index-KP84dxIY.js";import"./index-Bf6XFPcx.js";import"./index-BXNqMYbw.js";import"./index-CLBn055j.js";import"./index-CC-WEWR_.js";import"./index-CXo8GkAa.js";import"./index-Ch01t-en.js";import"./index-Bs9xJw4-.js";import"./index-DUl-AhbH.js";import"./index-DD5KAia4.js";import"./index-2UAMmTuJ.js";const l={"pt-BR":{colNome:"Sinistro / Item",colValor:"Valor",colTipo:"Tipo",tipoPeca:"Peça",tipoServico:"Serviço",tipoColisao:"Colisão"},en:{colNome:"Claim / Item",colValor:"Amount",colTipo:"Type",tipoPeca:"Part",tipoServico:"Service",tipoColisao:"Collision"},"es-MX":{colNome:"Siniestro / Ítem",colValor:"Valor",colTipo:"Tipo",tipoPeca:"Pieza",tipoServico:"Servicio",tipoColisao:"Colisión"}},G={title:"Ui/DataDisplay/TreeTable",component:t,tags:["autodocs"],argTypes:{paginator:{control:"boolean"}}},e={render:()=>({components:{CilTreeTable:t,Column:a},setup(){const{t:o}=i({useScope:"local",messages:l});return{nodes:r(()=>[{key:"0",data:{nome:"SIN-2026-0042",valor:"R$ 4.579",tipo:o("tipoColisao")},children:[{key:"0-0",data:{nome:"ORC-2026-0101 — Para-choque",valor:"R$ 1.289",tipo:o("tipoPeca")}},{key:"0-1",data:{nome:"ORC-2026-0102 — Farol LED",valor:"R$ 890",tipo:o("tipoPeca")}},{key:"0-2",data:{nome:"ORC-2026-0103 — Funilaria",valor:"R$ 2.400",tipo:o("tipoServico")}}]}]),t:o}},template:`
      <CilTreeTable :value="nodes">
        <Column field="nome" :header="t('colNome')" expander />
        <Column field="valor" :header="t('colValor')" />
        <Column field="tipo" :header="t('colTipo')" />
      </CilTreeTable>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilTreeTable,
      Column
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const nodes = computed(() => [{
        key: '0',
        data: {
          nome: 'SIN-2026-0042',
          valor: 'R$ 4.579',
          tipo: t('tipoColisao')
        },
        children: [{
          key: '0-0',
          data: {
            nome: 'ORC-2026-0101 — Para-choque',
            valor: 'R$ 1.289',
            tipo: t('tipoPeca')
          }
        }, {
          key: '0-1',
          data: {
            nome: 'ORC-2026-0102 — Farol LED',
            valor: 'R$ 890',
            tipo: t('tipoPeca')
          }
        }, {
          key: '0-2',
          data: {
            nome: 'ORC-2026-0103 — Funilaria',
            valor: 'R$ 2.400',
            tipo: t('tipoServico')
          }
        }]
      }]);
      return {
        nodes,
        t
      };
    },
    template: \`
      <CilTreeTable :value="nodes">
        <Column field="nome" :header="t('colNome')" expander />
        <Column field="valor" :header="t('colValor')" />
        <Column field="tipo" :header="t('colTipo')" />
      </CilTreeTable>
    \`
  })
}`,...e.parameters?.docs?.source}}};const L=["Default"];export{e as Default,L as __namedExportsOrder,G as default};
