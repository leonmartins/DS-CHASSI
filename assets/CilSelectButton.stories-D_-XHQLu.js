import{u as g,c as r,r as S}from"./iframe-f2lP7eFx.js";import{_ as d}from"./CilSelectButton-CtBloQvo.js";import"./preload-helper-PPVm8Dsz.js";import"./index-_zjkA5LJ.js";import"./index-Be3TJQYP.js";import"./index-Y8h1YVE-.js";import"./index-DkqCTD3N.js";import"./index-ZhWAdK_X.js";const b={"pt-BR":{quotesTitle:"Orçamentos",all:"Todos",approved:"Aprovados",pending:"Pendentes",rejected:"Recusados",statusApproved:"Aprovado",statusPending:"Pendente",statusRejected:"Recusado"},en:{quotesTitle:"Quotes",all:"All",approved:"Approved",pending:"Pending",rejected:"Rejected",statusApproved:"Approved",statusPending:"Pending",statusRejected:"Rejected"},"es-MX":{quotesTitle:"Presupuestos",all:"Todos",approved:"Aprobados",pending:"Pendientes",rejected:"Rechazados",statusApproved:"Aprobado",statusPending:"Pendiente",statusRejected:"Rechazado"}},p=[{label:"Todos",value:"all"},{label:"Aprovados",value:"approved"},{label:"Pendentes",value:"pending"},{label:"Recusados",value:"rejected"}],f=[{label:"7 dias",value:"7d"},{label:"30 dias",value:"30d"},{label:"90 dias",value:"90d"},{label:"1 ano",value:"1y"}],C={title:"Ui/Form/SelectButton",component:d,tags:["autodocs"],argTypes:{multiple:{control:"boolean"},disabled:{control:"boolean"},invalid:{control:"boolean"},allowEmpty:{control:"boolean"}}},t={args:{options:p,optionLabel:"label",optionValue:"value",modelValue:"all"}},o={args:{options:f,optionLabel:"label",optionValue:"value",multiple:!0}},a={args:{options:p,optionLabel:"label",optionValue:"value",disabled:!0}},s={render:()=>({components:{CilSelectButton:d},setup(){const{t:e}=g({useScope:"local",messages:b}),l=S("all"),n=[{id:1,vehicle:"Honda Civic 2023",workshop:"Oficina Premium SP",value:8450,status:"approved"},{id:2,vehicle:"Fiat Strada 2022",workshop:"MasterAuto",value:2300,status:"pending"},{id:3,vehicle:"Toyota Corolla",workshop:"Auto Center Norte",value:5800,status:"rejected"},{id:4,vehicle:"Chevrolet Onix",workshop:"MotorFix Campinas",value:1950,status:"approved"},{id:5,vehicle:"Hyundai HB20",workshop:"CiliaFix BH",value:3200,status:"pending"}],u=r(()=>l.value==="all"?n:n.filter(i=>i.status===l.value)),c=r(()=>[{label:e("all"),value:"all"},{label:e("approved"),value:"approved"},{label:e("pending"),value:"pending"},{label:e("rejected"),value:"rejected"}]),v={approved:"#22c55e",pending:"#f59e0b",rejected:"#ef4444"},m={approved:"statusApproved",pending:"statusPending",rejected:"statusRejected"};return{status:l,options:c,filtered:u,STATUS_COLORS:v,statusLabel:i=>e(m[i]??"statusRejected"),t:e}},template:`
      <div style="max-width:560px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
          <h4 style="margin:0;font-size:14px;font-weight:600">{{ t('quotesTitle') }}</h4>
          <CilSelectButton v-model="status" :options="options" option-label="label" option-value="value" :allow-empty="false" />
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
          <div v-for="o in filtered" :key="o.id"
            style="display:flex;align-items:center;gap:12px;border:1px solid var(--p-surface-200,#eee);border-radius:8px;padding:12px 14px"
          >
            <div style="flex:1">
              <div style="font-weight:600;font-size:14px">{{ o.vehicle }}</div>
              <div style="font-size:12px;opacity:.6">{{ o.workshop }}</div>
            </div>
            <div style="text-align:right">
              <div style="font-weight:700">R$ {{ o.value.toLocaleString('pt-BR') }}</div>
              <span :style="{ fontSize:'11px', fontWeight:'700', color: STATUS_COLORS[o.status] }">{{ statusLabel(o.status) }}</span>
            </div>
          </div>
        </div>
      </div>
    `})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    options: STATUS_FILTER,
    optionLabel: 'label',
    optionValue: 'value',
    modelValue: 'all'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    options: PERIOD_OPTIONS,
    optionLabel: 'label',
    optionValue: 'value',
    multiple: true
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    options: STATUS_FILTER,
    optionLabel: 'label',
    optionValue: 'value',
    disabled: true
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSelectButton
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const status = ref('all');
      const ORCAMENTOS = [{
        id: 1,
        vehicle: 'Honda Civic 2023',
        workshop: 'Oficina Premium SP',
        value: 8450,
        status: 'approved'
      }, {
        id: 2,
        vehicle: 'Fiat Strada 2022',
        workshop: 'MasterAuto',
        value: 2300,
        status: 'pending'
      }, {
        id: 3,
        vehicle: 'Toyota Corolla',
        workshop: 'Auto Center Norte',
        value: 5800,
        status: 'rejected'
      }, {
        id: 4,
        vehicle: 'Chevrolet Onix',
        workshop: 'MotorFix Campinas',
        value: 1950,
        status: 'approved'
      }, {
        id: 5,
        vehicle: 'Hyundai HB20',
        workshop: 'CiliaFix BH',
        value: 3200,
        status: 'pending'
      }];
      const filtered = computed(() => status.value === 'all' ? ORCAMENTOS : ORCAMENTOS.filter(o => o.status === status.value));
      const options = computed(() => [{
        label: t('all'),
        value: 'all'
      }, {
        label: t('approved'),
        value: 'approved'
      }, {
        label: t('pending'),
        value: 'pending'
      }, {
        label: t('rejected'),
        value: 'rejected'
      }]);
      const STATUS_COLORS: Record<string, string> = {
        approved: '#22c55e',
        pending: '#f59e0b',
        rejected: '#ef4444'
      };
      const STATUS_KEYS: Record<string, string> = {
        approved: 'statusApproved',
        pending: 'statusPending',
        rejected: 'statusRejected'
      };
      const statusLabel = (s: string) => t(STATUS_KEYS[s] ?? 'statusRejected');
      return {
        status,
        options,
        filtered,
        STATUS_COLORS,
        statusLabel,
        t
      };
    },
    template: \`
      <div style="max-width:560px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
          <h4 style="margin:0;font-size:14px;font-weight:600">{{ t('quotesTitle') }}</h4>
          <CilSelectButton v-model="status" :options="options" option-label="label" option-value="value" :allow-empty="false" />
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
          <div v-for="o in filtered" :key="o.id"
            style="display:flex;align-items:center;gap:12px;border:1px solid var(--p-surface-200,#eee);border-radius:8px;padding:12px 14px"
          >
            <div style="flex:1">
              <div style="font-weight:600;font-size:14px">{{ o.vehicle }}</div>
              <div style="font-size:12px;opacity:.6">{{ o.workshop }}</div>
            </div>
            <div style="text-align:right">
              <div style="font-weight:700">R$ {{ o.value.toLocaleString('pt-BR') }}</div>
              <span :style="{ fontSize:'11px', fontWeight:'700', color: STATUS_COLORS[o.status] }">{{ statusLabel(o.status) }}</span>
            </div>
          </div>
        </div>
      </div>
    \`
  })
}`,...s.parameters?.docs?.source}}};const L=["Default","Multiple","Disabled","OrcamentoFilter"];export{t as Default,a as Disabled,o as Multiple,s as OrcamentoFilter,L as __namedExportsOrder,C as default};
