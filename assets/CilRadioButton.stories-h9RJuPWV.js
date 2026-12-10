import{u,c as i,r as m}from"./iframe-f2lP7eFx.js";import{_ as s}from"./CilRadioButton-BLcme3XI.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DWzxRVtE.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-DkqCTD3N.js";import"./index-ZhWAdK_X.js";const v={"pt-BR":{title:"Tipo do Sinistro",selectedType:"Tipo selecionado",tipos:[{value:"colisao",label:"Colisão",description:"Abalroamento ou acidente de trânsito"},{value:"roubo",label:"Roubo / Furto",description:"Subtração total ou parcial do veículo"},{value:"incendio",label:"Incêndio",description:"Dano por fogo ou explosão"},{value:"fenomeno",label:"Fenômeno Natural",description:"Granizo, alagamento, queda de árvore"}]},en:{title:"Claim Type",selectedType:"Selected type",tipos:[{value:"colisao",label:"Collision",description:"Crash or traffic accident"},{value:"roubo",label:"Theft / Robbery",description:"Total or partial vehicle theft"},{value:"incendio",label:"Fire",description:"Damage by fire or explosion"},{value:"fenomeno",label:"Natural Disaster",description:"Hail, flooding, fallen tree"}]},"es-MX":{title:"Tipo de Siniestro",selectedType:"Tipo seleccionado",tipos:[{value:"colisao",label:"Colisión",description:"Choque o accidente de tránsito"},{value:"roubo",label:"Robo / Hurto",description:"Sustracción total o parcial del vehículo"},{value:"incendio",label:"Incendio",description:"Daño por fuego o explosión"},{value:"fenomeno",label:"Fenómeno Natural",description:"Granizo, inundación, caída de árbol"}]}},T={title:"Ui/Form/RadioButton",component:s,tags:["autodocs"],argTypes:{disabled:{control:"boolean"},invalid:{control:"boolean"}}},e={args:{value:"option1",name:"group1"}},o={args:{value:"option1",modelValue:"option1",name:"group1"}},t={args:{value:"option1",name:"group1",disabled:!0}},a={args:{value:""},render:()=>({components:{CilRadioButton:s},setup(){const{t:n,tm:p}=u({useScope:"local",messages:v}),r=m("colisao"),l=i(()=>p("tipos")),d=i(()=>l.value.find(c=>c.value===r.value)?.label??r.value);return{selected:r,tipos:l,selectedLabel:d,t:n}},template:`
      <div style="display:flex;flex-direction:column;gap:12px;max-width:340px">
        <div style="font-weight:700;margin-bottom:4px">{{ t('title') }}</div>
        <label
          v-for="tipo in tipos"
          :key="tipo.value"
          :style="{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            borderRadius: '8px',
            border: '2px solid',
            borderColor: selected === tipo.value ? 'var(--p-primary-color)' : 'var(--p-surface-200,#eee)',
            cursor: 'pointer',
            background: selected === tipo.value ? 'var(--p-primary-50,#eef2ff)' : 'transparent',
            transition: 'border-color .15s, background .15s',
          }"
        >
          <CilRadioButton :value="tipo.value" v-model="selected" name="tipo" />
          <div>
            <div style="font-weight:600;font-size:14px">{{ tipo.label }}</div>
            <div style="font-size:12px;color:var(--p-text-muted-color,#888)">{{ tipo.description }}</div>
          </div>
        </label>
        <p style="font-size:13px;margin:4px 0 0;color:var(--p-text-muted-color,#888)">{{ t('selectedType') }}: <strong>{{ selectedLabel }}</strong></p>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'option1',
    name: 'group1'
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'option1',
    modelValue: 'option1',
    name: 'group1'
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'option1',
    name: 'group1',
    disabled: true
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: ''
  },
  render: () => ({
    components: {
      CilRadioButton
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const selected = ref('colisao');
      const tipos = computed(() => tm('tipos') as ClaimType[]);
      const selectedLabel = computed(() => tipos.value.find(tp => tp.value === selected.value)?.label ?? selected.value);
      return {
        selected,
        tipos,
        selectedLabel,
        t
      };
    },
    template: \`
      <div style="display:flex;flex-direction:column;gap:12px;max-width:340px">
        <div style="font-weight:700;margin-bottom:4px">{{ t('title') }}</div>
        <label
          v-for="tipo in tipos"
          :key="tipo.value"
          :style="{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            borderRadius: '8px',
            border: '2px solid',
            borderColor: selected === tipo.value ? 'var(--p-primary-color)' : 'var(--p-surface-200,#eee)',
            cursor: 'pointer',
            background: selected === tipo.value ? 'var(--p-primary-50,#eef2ff)' : 'transparent',
            transition: 'border-color .15s, background .15s',
          }"
        >
          <CilRadioButton :value="tipo.value" v-model="selected" name="tipo" />
          <div>
            <div style="font-weight:600;font-size:14px">{{ tipo.label }}</div>
            <div style="font-size:12px;color:var(--p-text-muted-color,#888)">{{ tipo.description }}</div>
          </div>
        </label>
        <p style="font-size:13px;margin:4px 0 0;color:var(--p-text-muted-color,#888)">{{ t('selectedType') }}: <strong>{{ selectedLabel }}</strong></p>
      </div>
    \`
  })
}`,...a.parameters?.docs?.source}}};const R=["Default","Checked","Disabled","Group"];export{o as Checked,e as Default,t as Disabled,a as Group,R as __namedExportsOrder,T as default};
