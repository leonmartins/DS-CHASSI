import{u as g,r as s}from"./iframe-f2lP7eFx.js";import{_ as v}from"./CilCheckbox-CfDfI-ZB.js";import"./preload-helper-PPVm8Dsz.js";import"./index-2UAMmTuJ.js";import"./index-BXwZ1ldr.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-DD5KAia4.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-ZhWAdK_X.js";const b={"pt-BR":{groupTitle:"Canais de Notificação de Sinistros",selectedLabel:"Selecionados",none:"nenhum",options:[{value:"email",label:"Notificações por e-mail",description:"Receba atualizações de sinistros por e-mail"},{value:"sms",label:"Alertas por SMS",description:"Receba alertas urgentes no celular"},{value:"push",label:"Notificações push",description:"Receba alertas em tempo real no app"},{value:"whatsapp",label:"Integração WhatsApp",description:"Receba atualizações via WhatsApp Business"}],selectAll:"Selecionar todos",of:"de",servicesSelected:"serviços selecionados",services:[{key:"funilaria",label:"Funilaria"},{key:"pintura",label:"Pintura"},{key:"mecanica",label:"Mecânica"},{key:"eletrica",label:"Elétrica"}]},en:{groupTitle:"Claim Notification Channels",selectedLabel:"Selected",none:"none",options:[{value:"email",label:"E-mail notifications",description:"Receive claim updates by e-mail"},{value:"sms",label:"SMS alerts",description:"Receive urgent alerts on your mobile"},{value:"push",label:"Push notifications",description:"Receive real-time alerts on the app"},{value:"whatsapp",label:"WhatsApp integration",description:"Receive updates via WhatsApp Business"}],selectAll:"Select all",of:"of",servicesSelected:"services selected",services:[{key:"funilaria",label:"Bodywork"},{key:"pintura",label:"Painting"},{key:"mecanica",label:"Mechanics"},{key:"eletrica",label:"Electrical"}]},"es-MX":{groupTitle:"Canales de Notificación de Siniestros",selectedLabel:"Seleccionados",none:"ninguno",options:[{value:"email",label:"Notificaciones por correo",description:"Recibe actualizaciones de siniestros por correo"},{value:"sms",label:"Alertas por SMS",description:"Recibe alertas urgentes en tu celular"},{value:"push",label:"Notificaciones push",description:"Recibe alertas en tiempo real en la app"},{value:"whatsapp",label:"Integración WhatsApp",description:"Recibe actualizaciones por WhatsApp Business"}],selectAll:"Seleccionar todos",of:"de",servicesSelected:"servicios seleccionados",services:[{key:"funilaria",label:"Carrocería"},{key:"pintura",label:"Pintura"},{key:"mecanica",label:"Mecánica"},{key:"eletrica",label:"Eléctrica"}]}},T={title:"Ui/Form/Checkbox",component:v,tags:["autodocs"],argTypes:{binary:{control:"boolean"},disabled:{control:"boolean"},invalid:{control:"boolean"},indeterminate:{control:"boolean"}}},i={args:{binary:!0}},o={args:{binary:!0,modelValue:!0}},n={args:{binary:!0,disabled:!0}},r={args:{binary:!0,invalid:!0}},c={args:{binary:!0,indeterminate:!0}},p={render:()=>({components:{CilCheckbox:v},setup(){const{t:u,tm:m}=g({useScope:"local",messages:b}),t=s(["email"]),e=m("options");return{selected:t,options:e,t:u}},template:`
      <div style="display:flex;flex-direction:column;gap:0">
        <h4 style="margin:0 0 12px;font-size:14px;font-weight:600">{{ t('groupTitle') }}</h4>
        <div
          v-for="opt in options"
          :key="opt.value"
          style="display:flex;align-items:flex-start;gap:12px;padding:12px 0;border-bottom:1px solid var(--p-surface-100,#f0f0f0)"
        >
          <CilCheckbox v-model="selected" :value="opt.value" binary style="margin-top:2px" />
          <div>
            <div style="font-size:14px;font-weight:500">{{ opt.label }}</div>
            <div style="font-size:12px;opacity:.6;margin-top:2px">{{ opt.description }}</div>
          </div>
        </div>
        <p style="margin:12px 0 0;font-size:13px;opacity:.6">{{ t('selectedLabel') }}: {{ selected.join(', ') || t('none') }}</p>
      </div>
    `})},d={render:()=>({components:{CilCheckbox:v},setup(){const{t:u,tm:m}=g({useScope:"local",messages:b}),t=s(m("services")),e=s([]),a=s(!1),l=s(!1);function y(f){e.value=f?t.value.map(x=>x.key):[],a.value=f,l.value=!1}function h(){e.value.length===0?(a.value=!1,l.value=!1):e.value.length===t.value.length?(a.value=!0,l.value=!1):(a.value=!1,l.value=!0)}return{items:t,selected:e,allChecked:a,indeterminate:l,onSelectAll:y,onItemChange:h,t:u}},template:`
      <div style="max-width:300px">
        <div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:2px solid var(--p-surface-200,#eee)">
          <CilCheckbox v-model="allChecked" binary :indeterminate="indeterminate" @change="onSelectAll(allChecked)" />
          <strong style="font-size:14px">{{ t('selectAll') }}</strong>
        </div>
        <div v-for="item in items" :key="item.key" style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--p-surface-100,#f5f5f5)">
          <CilCheckbox v-model="selected" :value="item.key" @change="onItemChange" />
          <span style="font-size:14px">{{ item.label }}</span>
        </div>
        <p style="margin:10px 0 0;font-size:13px;opacity:.6">{{ selected.length }} {{ t('of') }} {{ items.length }} {{ t('servicesSelected') }}</p>
      </div>
    `})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    binary: true
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    binary: true,
    modelValue: true
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    binary: true,
    disabled: true
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    binary: true,
    invalid: true
  }
}`,...r.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    binary: true,
    indeterminate: true
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilCheckbox
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const selected = ref<string[]>(['email']);
      const options = tm('options') as CheckOption[];
      return {
        selected,
        options,
        t
      };
    },
    template: \`
      <div style="display:flex;flex-direction:column;gap:0">
        <h4 style="margin:0 0 12px;font-size:14px;font-weight:600">{{ t('groupTitle') }}</h4>
        <div
          v-for="opt in options"
          :key="opt.value"
          style="display:flex;align-items:flex-start;gap:12px;padding:12px 0;border-bottom:1px solid var(--p-surface-100,#f0f0f0)"
        >
          <CilCheckbox v-model="selected" :value="opt.value" binary style="margin-top:2px" />
          <div>
            <div style="font-size:14px;font-weight:500">{{ opt.label }}</div>
            <div style="font-size:12px;opacity:.6;margin-top:2px">{{ opt.description }}</div>
          </div>
        </div>
        <p style="margin:12px 0 0;font-size:13px;opacity:.6">{{ t('selectedLabel') }}: {{ selected.join(', ') || t('none') }}</p>
      </div>
    \`
  })
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilCheckbox
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const items = ref(tm('services') as ServiceItem[]);
      const selected = ref<string[]>([]);
      const allChecked = ref(false);
      const indeterminate = ref(false);
      function onSelectAll(val: boolean) {
        selected.value = val ? items.value.map(i => i.key) : [];
        allChecked.value = val;
        indeterminate.value = false;
      }
      function onItemChange() {
        if (selected.value.length === 0) {
          allChecked.value = false;
          indeterminate.value = false;
        } else if (selected.value.length === items.value.length) {
          allChecked.value = true;
          indeterminate.value = false;
        } else {
          allChecked.value = false;
          indeterminate.value = true;
        }
      }
      return {
        items,
        selected,
        allChecked,
        indeterminate,
        onSelectAll,
        onItemChange,
        t
      };
    },
    template: \`
      <div style="max-width:300px">
        <div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:2px solid var(--p-surface-200,#eee)">
          <CilCheckbox v-model="allChecked" binary :indeterminate="indeterminate" @change="onSelectAll(allChecked)" />
          <strong style="font-size:14px">{{ t('selectAll') }}</strong>
        </div>
        <div v-for="item in items" :key="item.key" style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--p-surface-100,#f5f5f5)">
          <CilCheckbox v-model="selected" :value="item.key" @change="onItemChange" />
          <span style="font-size:14px">{{ item.label }}</span>
        </div>
        <p style="margin:10px 0 0;font-size:13px;opacity:.6">{{ selected.length }} {{ t('of') }} {{ items.length }} {{ t('servicesSelected') }}</p>
      </div>
    \`
  })
}`,...d.parameters?.docs?.source}}};const W=["Default","Checked","Disabled","Invalid","Indeterminate","Group","SelectAll"];export{o as Checked,i as Default,n as Disabled,p as Group,c as Indeterminate,r as Invalid,d as SelectAll,W as __namedExportsOrder,T as default};
