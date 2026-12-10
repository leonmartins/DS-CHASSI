import{u as r}from"./iframe-f2lP7eFx.js";import{_ as a}from"./CilMessage-B17NFc_W.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Dn2XPfai.js";import"./index-CYCYrHGz.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-_zjkA5LJ.js";import"./index-ZhWAdK_X.js";const n={"pt-BR":{info:"Integração com a seguradora Porto Seguro atualizada. Os orçamentos serão sincronizados automaticamente.",success:"Orçamento #ORC-0042 enviado com sucesso. A seguradora entrará em contato em até 24 horas.",warn:"O veículo Fiat Strada (ABC-1D23) possui pendência documental. Regularize antes de abrir um sinistro.",error:"Falha ao enviar laudo para a seguradora. Verifique a conexão e tente novamente.",closable:"Clique em × para dispensar esta notificação.",allInfo:"Novidade: a integração com Tokio Marine já está disponível no seu ecossistema.",allSuccess:"Sinistro SIN-2026-0042 concluído. O laudo foi aprovado e o pagamento será processado.",allWarn:"Atenção: 3 orçamentos expiram hoje. Renove-os para manter o histórico ativo.",allError:"Erro ao carregar peças do banco de dados. Tente recarregar a página.",allSecondary:"Dica: use filtros avançados para localizar veículos por placa, modelo ou seguradora."},en:{info:"Integration with insurer Porto Seguro updated. Quotes will sync automatically.",success:"Quote #ORC-0042 submitted successfully. The insurer will respond within 24 hours.",warn:"Vehicle Fiat Strada (ABC-1D23) has a pending document. Resolve it before opening a claim.",error:"Failed to send report to the insurer. Check your connection and try again.",closable:"Click × to dismiss this notification.",allInfo:"New: Tokio Marine integration is now available in your ecosystem.",allSuccess:"Claim SIN-2026-0042 completed. The report was approved and payment will be processed.",allWarn:"Warning: 3 quotes expire today. Renew them to keep the active history.",allError:"Error loading parts from the database. Try reloading the page.",allSecondary:"Tip: use advanced filters to locate vehicles by plate, model, or insurer."},"es-MX":{info:"Integración con la aseguradora Porto Seguro actualizada. Las cotizaciones se sincronizarán automáticamente.",success:"Cotización #ORC-0042 enviada correctamente. La aseguradora responderá en 24 horas.",warn:"El vehículo Fiat Strada (ABC-1D23) tiene documentación pendiente. Resuélvalo antes de abrir un siniestro.",error:"Error al enviar el informe a la aseguradora. Verifique su conexión e intente de nuevo.",closable:"Haga clic en × para cerrar esta notificación.",allInfo:"Novedad: la integración con Tokio Marine ya está disponible en su ecosistema.",allSuccess:"Siniestro SIN-2026-0042 completado. El informe fue aprobado y el pago será procesado.",allWarn:"Atención: 3 cotizaciones vencen hoy. Renuévelas para mantener el historial activo.",allError:"Error al cargar piezas de la base de datos. Intente recargar la página.",allSecondary:"Consejo: use filtros avanzados para localizar vehículos por placa, modelo o aseguradora."}},y={title:"Ui/Feedback/Message",component:a,tags:["autodocs"],argTypes:{severity:{control:"select",options:["success","info","warn","error","secondary","contrast"],description:"Visual style and icon of the message."},closable:{control:"boolean",description:"Show a close button to dismiss the message."}}},o={args:{severity:"info",closable:!1},render:e=>({components:{CilMessage:a},setup(){const{t:s}=r({useScope:"local",messages:n});return{args:e,t:s}},template:`<CilMessage v-bind="args">{{ t('info') }}</CilMessage>`})},t={args:{severity:"success",closable:!1},render:e=>({components:{CilMessage:a},setup(){const{t:s}=r({useScope:"local",messages:n});return{args:e,t:s}},template:`<CilMessage v-bind="args">{{ t('success') }}</CilMessage>`})},l={args:{severity:"warn",closable:!1},render:e=>({components:{CilMessage:a},setup(){const{t:s}=r({useScope:"local",messages:n});return{args:e,t:s}},template:`<CilMessage v-bind="args">{{ t('warn') }}</CilMessage>`})},i={args:{severity:"error",closable:!1},render:e=>({components:{CilMessage:a},setup(){const{t:s}=r({useScope:"local",messages:n});return{args:e,t:s}},template:`<CilMessage v-bind="args">{{ t('error') }}</CilMessage>`})},c={args:{severity:"info",closable:!0},render:e=>({components:{CilMessage:a},setup(){const{t:s}=r({useScope:"local",messages:n});return{args:e,t:s}},template:`<CilMessage v-bind="args">{{ t('closable') }}</CilMessage>`})},u={render:()=>({components:{CilMessage:a},setup(){const{t:e}=r({useScope:"local",messages:n});return{t:e}},template:`
      <div style="display:flex;flex-direction:column;gap:12px">
        <CilMessage severity="info">{{ t('allInfo') }}</CilMessage>
        <CilMessage severity="success">{{ t('allSuccess') }}</CilMessage>
        <CilMessage severity="warn">{{ t('allWarn') }}</CilMessage>
        <CilMessage severity="error">{{ t('allError') }}</CilMessage>
        <CilMessage severity="secondary">{{ t('allSecondary') }}</CilMessage>
      </div>
    `})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    severity: 'info',
    closable: false
  },
  render: args => ({
    components: {
      CilMessage
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        args,
        t
      };
    },
    template: \`<CilMessage v-bind="args">{{ t('info') }}</CilMessage>\`
  })
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    severity: 'success',
    closable: false
  },
  render: args => ({
    components: {
      CilMessage
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        args,
        t
      };
    },
    template: \`<CilMessage v-bind="args">{{ t('success') }}</CilMessage>\`
  })
}`,...t.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    severity: 'warn',
    closable: false
  },
  render: args => ({
    components: {
      CilMessage
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        args,
        t
      };
    },
    template: \`<CilMessage v-bind="args">{{ t('warn') }}</CilMessage>\`
  })
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    severity: 'error',
    closable: false
  },
  render: args => ({
    components: {
      CilMessage
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        args,
        t
      };
    },
    template: \`<CilMessage v-bind="args">{{ t('error') }}</CilMessage>\`
  })
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    severity: 'info',
    closable: true
  },
  render: args => ({
    components: {
      CilMessage
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        args,
        t
      };
    },
    template: \`<CilMessage v-bind="args">{{ t('closable') }}</CilMessage>\`
  })
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilMessage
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
      <div style="display:flex;flex-direction:column;gap:12px">
        <CilMessage severity="info">{{ t('allInfo') }}</CilMessage>
        <CilMessage severity="success">{{ t('allSuccess') }}</CilMessage>
        <CilMessage severity="warn">{{ t('allWarn') }}</CilMessage>
        <CilMessage severity="error">{{ t('allError') }}</CilMessage>
        <CilMessage severity="secondary">{{ t('allSecondary') }}</CilMessage>
      </div>
    \`
  })
}`,...u.parameters?.docs?.source}}};const b=["Info","Success","Warning","Error","Closable","AllSeverities"];export{u as AllSeverities,c as Closable,i as Error,o as Info,t as Success,l as Warning,b as __namedExportsOrder,y as default};
