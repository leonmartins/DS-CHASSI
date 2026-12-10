import{u as i,n as c,r as l}from"./iframe-f2lP7eFx.js";import{_ as n}from"./CilConfirmPopup-C1sFVf5e.js";import"./preload-helper-PPVm8Dsz.js";import"./index-_mCFngl7.js";import"./index-vqMxGldH.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-Bs9xJw4-.js";import"./index-ZhWAdK_X.js";import"./index-_zjkA5LJ.js";import"./index-EmzAx6SE.js";import"./index-f0-MOWs7.js";import"./index-KP84dxIY.js";const p={"pt-BR":{message:"Deseja cancelar o sinistro SIN-2026-0042? Esta ação não pode ser desfeita.",btn:"Cancelar Sinistro",accepted:"Cancelamento confirmado",rejected:"Ação cancelada",result:"Resultado"},en:{message:"Do you want to cancel claim SIN-2026-0042? This action cannot be undone.",btn:"Cancel Claim",accepted:"Cancellation confirmed",rejected:"Action cancelled",result:"Result"},"es-MX":{message:"¿Desea cancelar el siniestro SIN-2026-0042? Esta acción no se puede deshacer.",btn:"Cancelar Siniestro",accepted:"Cancelación confirmada",rejected:"Acción cancelada",result:"Resultado"}},D={title:"Ui/Overlay/ConfirmPopup",component:n,tags:["autodocs"],argTypes:{group:{control:"text"}}},t={args:{},render:s=>({components:{CilConfirmPopup:n},setup(){const{t:e}=i({useScope:"local",messages:p}),o=c(),r=l(null);return{args:s,t:e,result:r,openConfirm:a=>{o.require({target:a.currentTarget,message:e("message"),icon:"pi pi-exclamation-triangle",accept:()=>{r.value=e("accepted")},reject:()=>{r.value=e("rejected")}})}}},template:`
      <div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start">
        <CilConfirmPopup v-bind="args" />
        <button @click="openConfirm" style="padding:8px 16px;cursor:pointer;border-radius:4px">{{ t('btn') }}</button>
        <span v-if="result" style="font-size:14px">{{ t('result') }}: <strong>{{ result }}</strong></span>
      </div>
    `})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {},
  render: args => ({
    components: {
      CilConfirmPopup
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const confirm = useConfirm();
      const result = ref<string | null>(null);
      const openConfirm = (event: MouseEvent) => {
        confirm.require({
          target: event.currentTarget as HTMLElement,
          message: t('message'),
          icon: 'pi pi-exclamation-triangle',
          accept: () => {
            result.value = t('accepted');
          },
          reject: () => {
            result.value = t('rejected');
          }
        });
      };
      return {
        args,
        t,
        result,
        openConfirm
      };
    },
    template: \`
      <div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start">
        <CilConfirmPopup v-bind="args" />
        <button @click="openConfirm" style="padding:8px 16px;cursor:pointer;border-radius:4px">{{ t('btn') }}</button>
        <span v-if="result" style="font-size:14px">{{ t('result') }}: <strong>{{ result }}</strong></span>
      </div>
    \`
  })
}`,...t.parameters?.docs?.source}}};const I=["Default"];export{t as Default,I as __namedExportsOrder,D as default};
