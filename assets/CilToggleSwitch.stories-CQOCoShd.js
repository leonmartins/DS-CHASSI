import{u as c,r as p}from"./iframe-f2lP7eFx.js";import{_ as o}from"./CilToggleSwitch-BDnopzAJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Y8h1YVE-.js";import"./index-DkqCTD3N.js";import"./index-ZhWAdK_X.js";const u={"pt-BR":{heading:"Preferências de Notificação",subheading:"Gerencie como você deseja ser notificado sobre sinistros e orçamentos.",settings:[{key:"sms",label:"Notificações por SMS",description:"Receba alertas de sinistros por mensagem de texto",value:!0},{key:"email",label:"Notificações por E-mail",description:"Receba atualizações de orçamentos e laudos por e-mail",value:!0},{key:"whatsapp",label:"Notificações por WhatsApp",description:"Receba alertas urgentes via WhatsApp",value:!1},{key:"autosave",label:"Salvar Rascunho Automaticamente",description:"Salva laudos em rascunho a cada 30 segundos",value:!0},{key:"beta",label:"Funcionalidades Beta",description:"Testar novas funcionalidades do portal antes do lançamento",value:!1}]},en:{heading:"Notification Preferences",subheading:"Manage how you want to be notified about claims and quotes.",settings:[{key:"sms",label:"SMS Notifications",description:"Receive claim alerts via text message",value:!0},{key:"email",label:"Email Notifications",description:"Receive quote and report updates by email",value:!0},{key:"whatsapp",label:"WhatsApp Notifications",description:"Receive urgent alerts via WhatsApp",value:!1},{key:"autosave",label:"Auto-Save Draft",description:"Auto-save reports as drafts every 30 seconds",value:!0},{key:"beta",label:"Beta Features",description:"Try new portal features before they are released",value:!1}]},"es-MX":{heading:"Preferencias de Notificación",subheading:"Gestione cómo desea ser notificado sobre siniestros y presupuestos.",settings:[{key:"sms",label:"Notificaciones por SMS",description:"Reciba alertas de siniestros por mensaje de texto",value:!0},{key:"email",label:"Notificaciones por Correo",description:"Reciba actualizaciones de presupuestos e informes",value:!0},{key:"whatsapp",label:"Notificaciones por WhatsApp",description:"Reciba alertas urgentes vía WhatsApp",value:!1},{key:"autosave",label:"Guardar Borrador Automáticamente",description:"Guarda informes como borrador cada 30 segundos",value:!0},{key:"beta",label:"Funcionalidades Beta",description:"Probar nuevas funcionalidades antes del lanzamiento",value:!1}]}},h={title:"Ui/Form/ToggleSwitch",component:o,tags:["autodocs"],argTypes:{disabled:{control:"boolean"},invalid:{control:"boolean"}}},e={args:{modelValue:!1}},a={args:{modelValue:!0}},s={args:{modelValue:!1,disabled:!0}},t={args:{modelValue:!1,invalid:!0}},i={render:()=>({components:{CilToggleSwitch:o},setup(){const{t:r,tm:n}=c({useScope:"local",messages:u}),l=p(n("settings").map(d=>({...d})));return{t:r,settings:l}},template:`
      <div style="max-width:440px">
        <h4 style="margin:0 0 4px;font-size:16px;font-weight:600">{{ t('heading') }}</h4>
        <p style="margin:0 0 16px;font-size:13px;opacity:.6">{{ t('subheading') }}</p>
        <div
          v-for="s in settings"
          :key="s.key"
          style="display:flex;align-items:center;justify-content:space-between;padding:16px 0;border-bottom:1px solid var(--p-surface-100,#f0f0f0)"
        >
          <div>
            <div style="font-size:14px;font-weight:500">{{ s.label }}</div>
            <div style="font-size:12px;opacity:.6;margin-top:2px">{{ s.description }}</div>
          </div>
          <CilToggleSwitch v-model="s.value" />
        </div>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: false
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: true
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: false,
    disabled: true
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: false,
    invalid: true
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilToggleSwitch
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const settings = ref((tm('settings') as (typeof MESSAGES)['pt-BR']['settings']).map(s => ({
        ...s
      })));
      return {
        t,
        settings
      };
    },
    template: \`
      <div style="max-width:440px">
        <h4 style="margin:0 0 4px;font-size:16px;font-weight:600">{{ t('heading') }}</h4>
        <p style="margin:0 0 16px;font-size:13px;opacity:.6">{{ t('subheading') }}</p>
        <div
          v-for="s in settings"
          :key="s.key"
          style="display:flex;align-items:center;justify-content:space-between;padding:16px 0;border-bottom:1px solid var(--p-surface-100,#f0f0f0)"
        >
          <div>
            <div style="font-size:14px;font-weight:500">{{ s.label }}</div>
            <div style="font-size:12px;opacity:.6;margin-top:2px">{{ s.description }}</div>
          </div>
          <CilToggleSwitch v-model="s.value" />
        </div>
      </div>
    \`
  })
}`,...i.parameters?.docs?.source}}};const S=["Default","Active","Disabled","Invalid","SettingsGroup"];export{a as Active,e as Default,s as Disabled,t as Invalid,i as SettingsGroup,S as __namedExportsOrder,h as default};
