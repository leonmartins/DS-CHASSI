import{u as r,c as o}from"./iframe-f2lP7eFx.js";import{_ as i}from"./CilOrderList-Bd8bFZxa.js";import"./preload-helper-PPVm8Dsz.js";import"./index-PChljpmL.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-CLBn055j.js";import"./index-CC-WEWR_.js";import"./index-_mCFngl7.js";import"./index-vqMxGldH.js";import"./index-Bs9xJw4-.js";import"./index-ZhWAdK_X.js";import"./index-_zjkA5LJ.js";import"./index-uIh8na80.js";import"./index-bnOIg6ph.js";import"./index-BXwZ1ldr.js";import"./index-Cza7dxaH.js";import"./index-DilP46Z3.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-Bf6XFPcx.js";const s={"pt-BR":{header:"Etapas do Sinistro SIN-2026-0042",alta:"Alta",media:"Média",baixa:"Baixa",tasks:[{id:1,title:"Receber documentação do segurado",priority:"alta",estimate:"1h"},{id:2,title:"Designar vistoriador",priority:"alta",estimate:"30min"},{id:3,title:"Agendar vistoria do veículo",priority:"alta",estimate:"2h"},{id:4,title:"Elaborar laudo técnico",priority:"media",estimate:"4h"},{id:5,title:"Submeter para regulação",priority:"media",estimate:"1h"},{id:6,title:"Aguardar aprovação da seguradora",priority:"alta",estimate:"24h"},{id:7,title:"Emitir ordem de serviço",priority:"alta",estimate:"30min"},{id:8,title:"Concluir reparo e entregar",priority:"alta",estimate:"5d"}]},en:{header:"Claim Steps SIN-2026-0042",alta:"High",media:"Medium",baixa:"Low",tasks:[{id:1,title:"Receive insured party documents",priority:"alta",estimate:"1h"},{id:2,title:"Assign surveyor",priority:"alta",estimate:"30min"},{id:3,title:"Schedule vehicle inspection",priority:"alta",estimate:"2h"},{id:4,title:"Prepare technical report",priority:"media",estimate:"4h"},{id:5,title:"Submit for adjustment",priority:"media",estimate:"1h"},{id:6,title:"Await insurer approval",priority:"alta",estimate:"24h"},{id:7,title:"Issue service order",priority:"alta",estimate:"30min"},{id:8,title:"Complete repair and deliver",priority:"alta",estimate:"5d"}]},"es-MX":{header:"Etapas del Siniestro SIN-2026-0042",alta:"Alta",media:"Media",baixa:"Baja",tasks:[{id:1,title:"Recibir documentación del asegurado",priority:"alta",estimate:"1h"},{id:2,title:"Designar inspector",priority:"alta",estimate:"30min"},{id:3,title:"Programar inspección del vehículo",priority:"alta",estimate:"2h"},{id:4,title:"Elaborar informe técnico",priority:"media",estimate:"4h"},{id:5,title:"Enviar para regulación",priority:"media",estimate:"1h"},{id:6,title:"Aguardar aprobación de la aseguradora",priority:"alta",estimate:"24h"},{id:7,title:"Emitir orden de servicio",priority:"alta",estimate:"30min"},{id:8,title:"Completar reparación y entregar",priority:"alta",estimate:"5d"}]}},d={alta:"#ef4444",media:"#f59e0b",baixa:"#6b7280"},A={title:"Ui/DataDisplay/OrderList",component:i,tags:["autodocs"]},t={render:()=>({components:{CilOrderList:i},setup(){const{t:e,tm:a}=r({useScope:"local",messages:s});return{tasks:o(()=>a("tasks")),PRIORITY_COLORS:d,t:e}},template:`
      <CilOrderList :modelValue="tasks" :header="t('header')" listStyle="height:340px" dataKey="id">
        <template #item="{ item }">
          <div style="display:flex;align-items:center;gap:12px;width:100%">
            <div style="flex:1">
              <div style="font-weight:600;font-size:14px">{{ item.title }}</div>
              <div style="font-size:12px;color:var(--p-text-muted-color,#888)">Est. {{ item.estimate }}</div>
            </div>
            <span
              :style="{
                fontSize: '11px',
                fontWeight: '700',
                color: PRIORITY_COLORS[item.priority],
                border: '1px solid ' + PRIORITY_COLORS[item.priority],
                borderRadius: '4px',
                padding: '1px 6px',
              }"
            >{{ t(item.priority) }}</span>
          </div>
        </template>
      </CilOrderList>
    `})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilOrderList
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const tasks = computed(() => tm('tasks') as Task[]);
      return {
        tasks,
        PRIORITY_COLORS,
        t
      };
    },
    template: \`
      <CilOrderList :modelValue="tasks" :header="t('header')" listStyle="height:340px" dataKey="id">
        <template #item="{ item }">
          <div style="display:flex;align-items:center;gap:12px;width:100%">
            <div style="flex:1">
              <div style="font-weight:600;font-size:14px">{{ item.title }}</div>
              <div style="font-size:12px;color:var(--p-text-muted-color,#888)">Est. {{ item.estimate }}</div>
            </div>
            <span
              :style="{
                fontSize: '11px',
                fontWeight: '700',
                color: PRIORITY_COLORS[item.priority],
                border: '1px solid ' + PRIORITY_COLORS[item.priority],
                borderRadius: '4px',
                padding: '1px 6px',
              }"
            >{{ t(item.priority) }}</span>
          </div>
        </template>
      </CilOrderList>
    \`
  })
}`,...t.parameters?.docs?.source}}};const P=["Default"];export{t as Default,P as __namedExportsOrder,A as default};
