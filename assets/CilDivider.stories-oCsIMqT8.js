import{u as i}from"./iframe-f2lP7eFx.js";import{_ as t}from"./CilDivider-FOgMrklR.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";import"./index-ZhWAdK_X.js";const s={"pt-BR":{claimData:"Dados do Sinistro",vehicleData:"Dados do Veículo",quoteApproved:"Orçamento Aprovado",techReport:"Laudo Técnico",ownerInfo:"Informações do Segurado",insurerInfo:"Informações da Seguradora",documents:"Documentos",cpfPh:"CPF do segurado",orLabel:"OU",searchByPolicy:"Buscar pelo número da apólice",claimList:"Lista de Sinistros",claimDetails:"Detalhes do Sinistro"},en:{claimData:"Claim Data",vehicleData:"Vehicle Data",quoteApproved:"Approved Quote",techReport:"Technical Report",ownerInfo:"Insured Information",insurerInfo:"Insurer Information",documents:"Documents",cpfPh:"Insured Tax ID",orLabel:"OR",searchByPolicy:"Search by policy number",claimList:"Claims List",claimDetails:"Claim Details"},"es-MX":{claimData:"Datos del Siniestro",vehicleData:"Datos del Vehículo",quoteApproved:"Presupuesto Aprobado",techReport:"Informe Técnico",ownerInfo:"Información del Asegurado",insurerInfo:"Información de la Aseguradora",documents:"Documentos",cpfPh:"RFC del asegurado",orLabel:"O",searchByPolicy:"Buscar por número de póliza",claimList:"Lista de Siniestros",claimDetails:"Detalles del Siniestro"}},x={title:"Layout/Divider",component:t,tags:["autodocs"],argTypes:{layout:{control:"select",options:["horizontal","vertical"]},align:{control:"select",options:["left","center","right","top","bottom"]},type:{control:"select",options:["solid","dashed","dotted"]}}},r={render:()=>({components:{CilDivider:t},setup(){const{t:e}=i({useScope:"local",messages:s});return{t:e}},template:`
      <div>
        <p style="margin:0 0 12px;font-size:14px">{{ t('claimData') }}</p>
        <CilDivider type="solid" />
        <p style="margin:12px 0 0;font-size:14px">{{ t('vehicleData') }}</p>
      </div>
    `})},o={render:()=>({components:{CilDivider:t},setup(){const{t:e}=i({useScope:"local",messages:s});return{t:e}},template:`
      <div>
        <p style="margin:0 0 12px;font-size:14px">{{ t('quoteApproved') }}</p>
        <CilDivider type="dashed" />
        <p style="margin:12px 0 0;font-size:14px">{{ t('techReport') }}</p>
      </div>
    `})},a={render:()=>({components:{CilDivider:t},setup(){const{t:e}=i({useScope:"local",messages:s});return{t:e}},template:`
      <div>
        <p style="margin:0 0 12px;font-size:14px">{{ t('ownerInfo') }}</p>
        <CilDivider type="dotted" />
        <p style="margin:12px 0 0;font-size:14px">{{ t('insurerInfo') }}</p>
      </div>
    `})},p={render:()=>({components:{CilDivider:t},setup(){const{t:e}=i({useScope:"local",messages:s});return{t:e}},template:`
      <div style="max-width:400px">
        <input type="text" :placeholder="t('cpfPh')" style="display:block;width:100%;padding:10px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
        <div style="margin:8px 0"><CilDivider align="center">{{ t('orLabel') }}</CilDivider></div>
        <button style="display:block;width:100%;padding:10px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;cursor:pointer;background:#fff">{{ t('searchByPolicy') }}</button>
      </div>
    `})},n={render:()=>({components:{CilDivider:t},setup(){const{t:e}=i({useScope:"local",messages:s});return{t:e}},template:`
      <div style="max-width:480px">
        <CilDivider align="left"><span style="font-size:13px;font-weight:600">{{ t('vehicleData') }}</span></CilDivider>
        <div style="height:12px"/>
        <CilDivider align="center"><span style="font-size:13px;font-weight:600">{{ t('claimData') }}</span></CilDivider>
        <div style="height:12px"/>
        <CilDivider align="right"><span style="font-size:13px;font-weight:600">{{ t('documents') }}</span></CilDivider>
      </div>
    `})},l={render:()=>({components:{CilDivider:t},setup(){const{t:e}=i({useScope:"local",messages:s});return{t:e}},template:`
      <div style="display:flex;align-items:stretch;gap:0;height:80px">
        <div style="padding:0 24px;display:flex;align-items:center;font-size:14px">{{ t('claimList') }}</div>
        <CilDivider layout="vertical" />
        <div style="padding:0 24px;display:flex;align-items:center;font-size:14px">{{ t('claimDetails') }}</div>
      </div>
    `})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilDivider
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        t
      };
    },
    template: \`
      <div>
        <p style="margin:0 0 12px;font-size:14px">{{ t('claimData') }}</p>
        <CilDivider type="solid" />
        <p style="margin:12px 0 0;font-size:14px">{{ t('vehicleData') }}</p>
      </div>
    \`
  })
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilDivider
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        t
      };
    },
    template: \`
      <div>
        <p style="margin:0 0 12px;font-size:14px">{{ t('quoteApproved') }}</p>
        <CilDivider type="dashed" />
        <p style="margin:12px 0 0;font-size:14px">{{ t('techReport') }}</p>
      </div>
    \`
  })
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilDivider
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        t
      };
    },
    template: \`
      <div>
        <p style="margin:0 0 12px;font-size:14px">{{ t('ownerInfo') }}</p>
        <CilDivider type="dotted" />
        <p style="margin:12px 0 0;font-size:14px">{{ t('insurerInfo') }}</p>
      </div>
    \`
  })
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilDivider
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        t
      };
    },
    template: \`
      <div style="max-width:400px">
        <input type="text" :placeholder="t('cpfPh')" style="display:block;width:100%;padding:10px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
        <div style="margin:8px 0"><CilDivider align="center">{{ t('orLabel') }}</CilDivider></div>
        <button style="display:block;width:100%;padding:10px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;cursor:pointer;background:#fff">{{ t('searchByPolicy') }}</button>
      </div>
    \`
  })
}`,...p.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilDivider
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        t
      };
    },
    template: \`
      <div style="max-width:480px">
        <CilDivider align="left"><span style="font-size:13px;font-weight:600">{{ t('vehicleData') }}</span></CilDivider>
        <div style="height:12px"/>
        <CilDivider align="center"><span style="font-size:13px;font-weight:600">{{ t('claimData') }}</span></CilDivider>
        <div style="height:12px"/>
        <CilDivider align="right"><span style="font-size:13px;font-weight:600">{{ t('documents') }}</span></CilDivider>
      </div>
    \`
  })
}`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilDivider
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        t
      };
    },
    template: \`
      <div style="display:flex;align-items:stretch;gap:0;height:80px">
        <div style="padding:0 24px;display:flex;align-items:center;font-size:14px">{{ t('claimList') }}</div>
        <CilDivider layout="vertical" />
        <div style="padding:0 24px;display:flex;align-items:center;font-size:14px">{{ t('claimDetails') }}</div>
      </div>
    \`
  })
}`,...l.parameters?.docs?.source}}};const g=["Solid","Dashed","Dotted","WithLabel","WithLabelVariants","Vertical"];export{o as Dashed,a as Dotted,r as Solid,l as Vertical,p as WithLabel,n as WithLabelVariants,g as __namedExportsOrder,x as default};
