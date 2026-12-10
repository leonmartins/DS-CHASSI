import{u as g,r as e}from"./iframe-f2lP7eFx.js";import{_ as r}from"./CilToggleButton-CBphGk81.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Be3TJQYP.js";import"./index-_zjkA5LJ.js";import"./index-Y8h1YVE-.js";import"./index-DkqCTD3N.js";import"./index-ZhWAdK_X.js";const c={"pt-BR":{statusNote:"Sinistro SIN-2026-0042 — controles de status:",urgent:"Urgente",normal:"Normal",inspected:"Vistoriado",awaitingInspection:"Aguardando vistoria",approved:"Aprovado",underReview:"Em análise",paid:"Pago",paymentPending:"Pendente pagamento",statusUrgent:"URGENTE",inspectionDone:"Realizada",inspectionPending:"Pendente",approvalYes:"Sim",approvalNo:"Em análise",paymentOk:"Confirmado",paymentNot:"Pendente"},en:{statusNote:"Claim SIN-2026-0042 — status controls:",urgent:"Urgent",normal:"Normal",inspected:"Inspected",awaitingInspection:"Awaiting inspection",approved:"Approved",underReview:"Under review",paid:"Paid",paymentPending:"Payment pending",statusUrgent:"URGENT",inspectionDone:"Done",inspectionPending:"Pending",approvalYes:"Yes",approvalNo:"Under review",paymentOk:"Confirmed",paymentNot:"Pending"},"es-MX":{statusNote:"Siniestro SIN-2026-0042 — controles de estado:",urgent:"Urgente",normal:"Normal",inspected:"Inspeccionado",awaitingInspection:"En espera de inspección",approved:"Aprobado",underReview:"En revisión",paid:"Pagado",paymentPending:"Pago pendiente",statusUrgent:"URGENTE",inspectionDone:"Realizada",inspectionPending:"Pendiente",approvalYes:"Sí",approvalNo:"En revisión",paymentOk:"Confirmado",paymentNot:"Pendiente"}},P={title:"Ui/Form/ToggleButton",component:r,tags:["autodocs"],argTypes:{onLabel:{control:"text"},offLabel:{control:"text"},disabled:{control:"boolean"},invalid:{control:"boolean"}}},t={args:{modelValue:!1,onLabel:"Ativo",offLabel:"Inativo"}},a={args:{modelValue:!0,onLabel:"Urgente",offLabel:"Normal"}},n={args:{modelValue:!1,disabled:!0}},o={render:()=>({components:{CilToggleButton:r},setup(){const{t:s}=g({useScope:"local",messages:c}),i=e(!1),p=e(!1),l=e(!1),d=e(!1);return{urgent:i,inspected:p,approved:l,paid:d,t:s}},template:`
      <div>
        <p style="margin:0 0 12px;font-size:13px;opacity:.6">{{ t('statusNote') }}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <CilToggleButton v-model="urgent"    :onLabel="t('urgent')"    :offLabel="t('normal')" />
          <CilToggleButton v-model="inspected" :onLabel="t('inspected')" :offLabel="t('awaitingInspection')" />
          <CilToggleButton v-model="approved"  :onLabel="t('approved')"  :offLabel="t('underReview')" />
          <CilToggleButton v-model="paid"      :onLabel="t('paid')"      :offLabel="t('paymentPending')" />
        </div>
        <p style="margin:16px 0 0;font-size:13px;padding:12px;background:var(--p-surface-50,#fafafa);border-radius:6px;line-height:1.7">
          Status atual: {{ urgent ? t('statusUrgent') : t('normal') }} |
          Vistoria: {{ inspected ? t('inspectionDone') : t('inspectionPending') }} |
          Aprovação: {{ approved ? t('approvalYes') : t('approvalNo') }} |
          Pagamento: {{ paid ? t('paymentOk') : t('paymentNot') }}
        </p>
      </div>
    `})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: false,
    onLabel: 'Ativo',
    offLabel: 'Inativo'
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: true,
    onLabel: 'Urgente',
    offLabel: 'Normal'
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: false,
    disabled: true
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilToggleButton
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const urgent = ref(false);
      const inspected = ref(false);
      const approved = ref(false);
      const paid = ref(false);
      return {
        urgent,
        inspected,
        approved,
        paid,
        t
      };
    },
    template: \`
      <div>
        <p style="margin:0 0 12px;font-size:13px;opacity:.6">{{ t('statusNote') }}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <CilToggleButton v-model="urgent"    :onLabel="t('urgent')"    :offLabel="t('normal')" />
          <CilToggleButton v-model="inspected" :onLabel="t('inspected')" :offLabel="t('awaitingInspection')" />
          <CilToggleButton v-model="approved"  :onLabel="t('approved')"  :offLabel="t('underReview')" />
          <CilToggleButton v-model="paid"      :onLabel="t('paid')"      :offLabel="t('paymentPending')" />
        </div>
        <p style="margin:16px 0 0;font-size:13px;padding:12px;background:var(--p-surface-50,#fafafa);border-radius:6px;line-height:1.7">
          Status atual: {{ urgent ? t('statusUrgent') : t('normal') }} |
          Vistoria: {{ inspected ? t('inspectionDone') : t('inspectionPending') }} |
          Aprovação: {{ approved ? t('approvalYes') : t('approvalNo') }} |
          Pagamento: {{ paid ? t('paymentOk') : t('paymentNot') }}
        </p>
      </div>
    \`
  })
}`,...o.parameters?.docs?.source}}};const x=["Default","Active","Disabled","ClaimToggles"];export{a as Active,o as ClaimToggles,t as Default,n as Disabled,x as __namedExportsOrder,P as default};
