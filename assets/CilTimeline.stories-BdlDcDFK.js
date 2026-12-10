import{u as s,c as r}from"./iframe-f2lP7eFx.js";import{_ as a}from"./CilTimeline-MCPtlmF2.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";import"./index-ZhWAdK_X.js";const n={"pt-BR":{events:[{status:"Abertura",date:"01/04/2026 — 09:14",description:"Sinistro SIN-2026-0042 aberto. Veículo: Honda Civic 2023 — placa BRA-2J19.",color:"#6366f1"},{status:"Vistoria",date:"01/04/2026 — 14:30",description:"Vistoriador designado. Análise do veículo agendada na Oficina Premium — SP.",color:"#f59e0b"},{status:"Regulação",date:"02/04/2026 — 10:00",description:"Perito regulador avaliou os danos. Orçamento aprovado: R$ 8.450,00.",color:"#3b82f6"},{status:"Aprovação",date:"02/04/2026 — 16:45",description:"Seguradora Mapfre aprovou o sinistro. Autorização de reparo emitida.",color:"#22c55e"},{status:"Autorização",date:"03/04/2026 — 08:20",description:"Oficina autorizada a iniciar o reparo. Prazo estimado: 5 dias úteis.",color:"#8b5cf6"},{status:"Conclusão",date:"08/04/2026 — 17:00",description:"Reparo concluído. Veículo entregue ao proprietário. Sinistro encerrado.",color:"#22c55e"}]},en:{events:[{status:"Opening",date:"Apr 1, 2026 — 09:14",description:"Claim SIN-2026-0042 opened. Vehicle: Honda Civic 2023 — plate BRA-2J19.",color:"#6366f1"},{status:"Inspection",date:"Apr 1, 2026 — 14:30",description:"Inspector assigned. Vehicle analysis scheduled at Oficina Premium — SP.",color:"#f59e0b"},{status:"Assessment",date:"Apr 2, 2026 — 10:00",description:"Adjuster assessed the damage. Approved estimate: R$ 8,450.00.",color:"#3b82f6"},{status:"Approval",date:"Apr 2, 2026 — 16:45",description:"Insurer Mapfre approved the claim. Repair authorization issued.",color:"#22c55e"},{status:"Authorization",date:"Apr 3, 2026 — 08:20",description:"Workshop authorized to begin repairs. Estimated time: 5 business days.",color:"#8b5cf6"},{status:"Completed",date:"Apr 8, 2026 — 17:00",description:"Repair completed. Vehicle returned to owner. Claim closed.",color:"#22c55e"}]},"es-MX":{events:[{status:"Apertura",date:"01/04/2026 — 09:14",description:"Siniestro SIN-2026-0042 abierto. Vehículo: Honda Civic 2023 — placa BRA-2J19.",color:"#6366f1"},{status:"Inspección",date:"01/04/2026 — 14:30",description:"Inspector asignado. Análisis del vehículo programado en Oficina Premium — SP.",color:"#f59e0b"},{status:"Regulación",date:"02/04/2026 — 10:00",description:"El perito evaluó los daños. Presupuesto aprobado: R$ 8.450,00.",color:"#3b82f6"},{status:"Aprobación",date:"02/04/2026 — 16:45",description:"Aseguradora Mapfre aprobó el siniestro. Autorización de reparación emitida.",color:"#22c55e"},{status:"Autorización",date:"03/04/2026 — 08:20",description:"Taller autorizado para iniciar la reparación. Plazo estimado: 5 días hábiles.",color:"#8b5cf6"},{status:"Conclusión",date:"08/04/2026 — 17:00",description:"Reparación completada. Vehículo entregado al propietario. Siniestro cerrado.",color:"#22c55e"}]}},v={title:"Ui/DataDisplay/Timeline",component:a,tags:["autodocs"],argTypes:{layout:{control:"select",options:["vertical","horizontal"],description:"Axis layout of the timeline."},align:{control:"select",options:["left","right","alternate"],description:"Content alignment relative to the axis."}}},t={render:()=>({components:{CilTimeline:a},setup(){const{tm:e}=s({useScope:"local",messages:n});return{events:r(()=>e("events"))}},template:`
      <CilTimeline :value="events" layout="vertical" align="left" style="max-width:640px">
        <template #marker="{ item }">
          <span
            :style="{
              width: '36px', height: '36px', borderRadius: '50%',
              background: item.color + '22', border: '2px solid ' + item.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px', fontWeight: '600', color: item.color, flexShrink: '0',
            }"
          >{{ item.status[0] }}</span>
        </template>
        <template #content="{ item }">
          <div style="padding-bottom:24px">
            <div style="font-weight:700;font-size:15px;margin-bottom:2px">{{ item.status }}</div>
            <div style="font-size:12px;color:var(--p-text-muted-color,#888);margin-bottom:6px">{{ item.date }}</div>
            <div style="font-size:13px;line-height:1.5;color:var(--p-text-color,#333)">{{ item.description }}</div>
          </div>
        </template>
      </CilTimeline>
    `})},i={render:()=>({components:{CilTimeline:a},setup(){const{tm:e}=s({useScope:"local",messages:n});return{events:r(()=>e("events"))}},template:`
      <CilTimeline :value="events" layout="vertical" align="alternate">
        <template #marker="{ item }">
          <span
            :style="{
              width: '32px', height: '32px', borderRadius: '50%',
              background: item.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px', color: 'white',
            }"
          >{{ item.status[0] }}</span>
        </template>
        <template #content="{ item }">
          <div
            style="background:var(--p-surface-50,#fafafa);border:1px solid var(--p-surface-200,#eee);border-radius:8px;padding:12px 16px;margin-bottom:8px"
          >
            <div style="font-weight:700;font-size:14px;margin-bottom:2px">{{ item.status }}</div>
            <div style="font-size:12px;color:var(--p-text-muted-color,#888)">{{ item.date }}</div>
          </div>
        </template>
        <template #opposite="{ item }">
          <div style="font-size:12px;color:var(--p-text-muted-color,#888);padding-top:16px">{{ item.date }}</div>
        </template>
      </CilTimeline>
    `})},o={render:()=>({components:{CilTimeline:a},setup(){const{tm:e}=s({useScope:"local",messages:n});return{events:r(()=>e("events").slice(0,4))}},template:`
      <div style="overflow-x:auto;padding-bottom:16px">
        <CilTimeline :value="events" layout="horizontal" align="left" style="min-width:600px">
          <template #marker="{ item }">
            <span
              :style="{
                width: '32px', height: '32px', borderRadius: '50%',
                background: item.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '14px', color: 'white',
              }"
            >{{ item.status[0] }}</span>
          </template>
          <template #content="{ item }">
            <div style="padding:8px 4px;text-align:center;max-width:120px">
              <div style="font-weight:600;font-size:13px">{{ item.status }}</div>
              <div style="font-size:11px;color:var(--p-text-muted-color,#888)">{{ item.date.split('—')[0] }}</div>
            </div>
          </template>
        </CilTimeline>
      </div>
    `})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilTimeline
    },
    setup() {
      const {
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const events = computed(() => tm('events') as (typeof MESSAGES)['pt-BR']['events']);
      return {
        events
      };
    },
    template: \`
      <CilTimeline :value="events" layout="vertical" align="left" style="max-width:640px">
        <template #marker="{ item }">
          <span
            :style="{
              width: '36px', height: '36px', borderRadius: '50%',
              background: item.color + '22', border: '2px solid ' + item.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px', fontWeight: '600', color: item.color, flexShrink: '0',
            }"
          >{{ item.status[0] }}</span>
        </template>
        <template #content="{ item }">
          <div style="padding-bottom:24px">
            <div style="font-weight:700;font-size:15px;margin-bottom:2px">{{ item.status }}</div>
            <div style="font-size:12px;color:var(--p-text-muted-color,#888);margin-bottom:6px">{{ item.date }}</div>
            <div style="font-size:13px;line-height:1.5;color:var(--p-text-color,#333)">{{ item.description }}</div>
          </div>
        </template>
      </CilTimeline>
    \`
  })
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilTimeline
    },
    setup() {
      const {
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const events = computed(() => tm('events') as (typeof MESSAGES)['pt-BR']['events']);
      return {
        events
      };
    },
    template: \`
      <CilTimeline :value="events" layout="vertical" align="alternate">
        <template #marker="{ item }">
          <span
            :style="{
              width: '32px', height: '32px', borderRadius: '50%',
              background: item.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px', color: 'white',
            }"
          >{{ item.status[0] }}</span>
        </template>
        <template #content="{ item }">
          <div
            style="background:var(--p-surface-50,#fafafa);border:1px solid var(--p-surface-200,#eee);border-radius:8px;padding:12px 16px;margin-bottom:8px"
          >
            <div style="font-weight:700;font-size:14px;margin-bottom:2px">{{ item.status }}</div>
            <div style="font-size:12px;color:var(--p-text-muted-color,#888)">{{ item.date }}</div>
          </div>
        </template>
        <template #opposite="{ item }">
          <div style="font-size:12px;color:var(--p-text-muted-color,#888);padding-top:16px">{{ item.date }}</div>
        </template>
      </CilTimeline>
    \`
  })
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilTimeline
    },
    setup() {
      const {
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const events = computed(() => (tm('events') as (typeof MESSAGES)['pt-BR']['events']).slice(0, 4));
      return {
        events
      };
    },
    template: \`
      <div style="overflow-x:auto;padding-bottom:16px">
        <CilTimeline :value="events" layout="horizontal" align="left" style="min-width:600px">
          <template #marker="{ item }">
            <span
              :style="{
                width: '32px', height: '32px', borderRadius: '50%',
                background: item.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '14px', color: 'white',
              }"
            >{{ item.status[0] }}</span>
          </template>
          <template #content="{ item }">
            <div style="padding:8px 4px;text-align:center;max-width:120px">
              <div style="font-weight:600;font-size:13px">{{ item.status }}</div>
              <div style="font-size:11px;color:var(--p-text-muted-color,#888)">{{ item.date.split('\\u2014')[0] }}</div>
            </div>
          </template>
        </CilTimeline>
      </div>
    \`
  })
}`,...o.parameters?.docs?.source}}};const x=["Default","Alternate","Horizontal"];export{i as Alternate,t as Default,o as Horizontal,x as __namedExportsOrder,v as default};
