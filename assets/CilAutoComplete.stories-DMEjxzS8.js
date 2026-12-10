import{u as g,r as s}from"./iframe-f2lP7eFx.js";import{_ as i}from"./CilAutoComplete-7VWAF_B_.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BsAK6QYO.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-vqMxGldH.js";import"./index-CYCYrHGz.js";import"./index-B82Q01Dz.js";import"./index-ZhWAdK_X.js";import"./index-DilP46Z3.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-f0-MOWs7.js";import"./index-KP84dxIY.js";import"./index-_zjkA5LJ.js";import"./index-Bf6XFPcx.js";const S=["Auto Center Norte","Auto Center Sul","Oficina Premium SP","MasterAuto","MotorFix Campinas","CiliaFix BH","Revisao Express","Top Car Sao Paulo","Mecanica Centro RJ","Oficina Vip","AutoTech Curitiba","GrupoCar Brasilia"],C=["Honda Civic 2023","Toyota Corolla 2022","Volkswagen Gol 2021","Fiat Strada 2023","Chevrolet Onix 2022","Jeep Compass 2023","Hyundai HB20 2021","Renault Kwid 2022","Ford Ka 2020"],h=["Funilaria","Pintura","Mecanica","Eletrica","Vidros","Ar-condicionado","Suspensao","Freios"],f=[{id:1,name:"Carlos Souza",role:"Regulador Senior"},{id:2,name:"Ana Lima",role:"Perita Automotiva"},{id:3,name:"Felipe Rocha",role:"Vistoriador"},{id:4,name:"Maria Oliveira",role:"Consultora de Sinistros"},{id:5,name:"Joao Silva",role:"Regulador Pleno"}],v={"pt-BR":{searchWorkshop:"Buscar oficina...",selectVehicle:"Selecionar veiculo",addServices:"Adicionar servicos...",selected:"Selecionados",searchAdjuster:"Buscar regulador...",none:"nenhum",disabled:"Desabilitado"},en:{searchWorkshop:"Search workshop...",selectVehicle:"Select vehicle",addServices:"Add services...",selected:"Selected",searchAdjuster:"Search adjuster...",none:"none",disabled:"Disabled"},"es-MX":{searchWorkshop:"Buscar taller...",selectVehicle:"Seleccionar vehiculo",addServices:"Agregar servicios...",selected:"Seleccionados",searchAdjuster:"Buscar regulador...",none:"ninguno",disabled:"Deshabilitado"}},B={title:"Ui/Form/AutoComplete",component:i,tags:["autodocs"],argTypes:{placeholder:{control:"text"},minLength:{control:"number"},delay:{control:"number"},multiple:{control:"boolean"},dropdown:{control:"boolean"},disabled:{control:"boolean"},invalid:{control:"boolean"}}},c={render:()=>({components:{CilAutoComplete:i},setup(){const{t}=g({useScope:"local",messages:v}),r=s(""),e=s([]);function a(n){const o=n.query.toLowerCase();e.value=S.filter(l=>l.toLowerCase().includes(o))}return{t,value:r,suggestions:e,search:a}},template:`
      <CilAutoComplete v-model="value" :suggestions="suggestions" :placeholder="t('searchWorkshop')" @complete="search" />
    `})},u={render:()=>({components:{CilAutoComplete:i},setup(){const{t}=g({useScope:"local",messages:v}),r=s(""),e=s([]);function a(n){const o=n.query.toLowerCase();e.value=o?C.filter(l=>l.toLowerCase().includes(o)):[...C]}return{t,value:r,suggestions:e,search:a}},template:`
      <CilAutoComplete v-model="value" :suggestions="suggestions" :placeholder="t('selectVehicle')" :dropdown="true" @complete="search" />
    `})},p={render:()=>({components:{CilAutoComplete:i},setup(){const{t}=g({useScope:"local",messages:v}),r=s([]),e=s([]);function a(n){const o=n.query.toLowerCase();e.value=h.filter(l=>l.toLowerCase().includes(o))}return{t,value:r,suggestions:e,search:a}},template:`
      <div>
        <CilAutoComplete v-model="value" :suggestions="suggestions" :multiple="true" :placeholder="t('addServices')" @complete="search" />
        <p style="margin:8px 0 0;font-size:13px;opacity:.6">{{ t('selected') }}: {{ value.join(', ') || t('none') }}</p>
      </div>
    `})},d={render:()=>({components:{CilAutoComplete:i},setup(){const{t}=g({useScope:"local",messages:v}),r=s(null),e=s([]);function a(n){const o=n.query.toLowerCase();e.value=f.filter(l=>l.name.toLowerCase().includes(o))}return{t,value:r,suggestions:e,search:a}},template:`
      <CilAutoComplete v-model="value" :suggestions="suggestions" option-label="name" :placeholder="t('searchAdjuster')" @complete="search">
        <template #option="{ option }">
          <div style="display:flex;flex-direction:column">
            <span style="font-size:14px;font-weight:500">{{ option.name }}</span>
            <span style="font-size:12px;opacity:.6">{{ option.role }}</span>
          </div>
        </template>
      </CilAutoComplete>
    `})},m={args:{placeholder:"Desabilitado",disabled:!0}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilAutoComplete
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const value = ref('');
      const suggestions = ref<string[]>([]);
      function search(event: {
        query: string;
      }) {
        const q = event.query.toLowerCase();
        suggestions.value = WORKSHOPS.filter(w => w.toLowerCase().includes(q));
      }
      return {
        t,
        value,
        suggestions,
        search
      };
    },
    template: \`
      <CilAutoComplete v-model="value" :suggestions="suggestions" :placeholder="t('searchWorkshop')" @complete="search" />
    \`
  })
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilAutoComplete
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const value = ref('');
      const suggestions = ref<string[]>([]);
      function search(event: {
        query: string;
      }) {
        const q = event.query.toLowerCase();
        suggestions.value = q ? VEHICLES.filter(v => v.toLowerCase().includes(q)) : [...VEHICLES];
      }
      return {
        t,
        value,
        suggestions,
        search
      };
    },
    template: \`
      <CilAutoComplete v-model="value" :suggestions="suggestions" :placeholder="t('selectVehicle')" :dropdown="true" @complete="search" />
    \`
  })
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilAutoComplete
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const value = ref<string[]>([]);
      const suggestions = ref<string[]>([]);
      function search(event: {
        query: string;
      }) {
        const q = event.query.toLowerCase();
        suggestions.value = SERVICES.filter(s => s.toLowerCase().includes(q));
      }
      return {
        t,
        value,
        suggestions,
        search
      };
    },
    template: \`
      <div>
        <CilAutoComplete v-model="value" :suggestions="suggestions" :multiple="true" :placeholder="t('addServices')" @complete="search" />
        <p style="margin:8px 0 0;font-size:13px;opacity:.6">{{ t('selected') }}: {{ value.join(', ') || t('none') }}</p>
      </div>
    \`
  })
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilAutoComplete
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const value = ref(null);
      const suggestions = ref<typeof ADJUSTERS>([]);
      function search(event: {
        query: string;
      }) {
        const q = event.query.toLowerCase();
        suggestions.value = ADJUSTERS.filter(a => a.name.toLowerCase().includes(q));
      }
      return {
        t,
        value,
        suggestions,
        search
      };
    },
    template: \`
      <CilAutoComplete v-model="value" :suggestions="suggestions" option-label="name" :placeholder="t('searchAdjuster')" @complete="search">
        <template #option="{ option }">
          <div style="display:flex;flex-direction:column">
            <span style="font-size:14px;font-weight:500">{{ option.name }}</span>
            <span style="font-size:12px;opacity:.6">{{ option.role }}</span>
          </div>
        </template>
      </CilAutoComplete>
    \`
  })
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Desabilitado',
    disabled: true
  }
}`,...m.parameters?.docs?.source}}};const F=["Default","WithDropdown","Multiple","ObjectSuggestions","Disabled"];export{c as Default,m as Disabled,p as Multiple,d as ObjectSuggestions,u as WithDropdown,F as __namedExportsOrder,B as default};
