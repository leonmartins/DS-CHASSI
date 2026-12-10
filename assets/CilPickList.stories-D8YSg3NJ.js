import{u as a,r}from"./iframe-f2lP7eFx.js";import{_ as t}from"./CilPickList-kqlW-zTT.js";import"./preload-helper-PPVm8Dsz.js";import"./index-PChljpmL.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-CkuTDysh.js";import"./index-CLBn055j.js";import"./index-CXo8GkAa.js";import"./index-CC-WEWR_.js";import"./index-_mCFngl7.js";import"./index-vqMxGldH.js";import"./index-Bs9xJw4-.js";import"./index-ZhWAdK_X.js";import"./index-_zjkA5LJ.js";import"./index-uIh8na80.js";import"./index-bnOIg6ph.js";import"./index-BXwZ1ldr.js";import"./index-Cza7dxaH.js";import"./index-DilP46Z3.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-Bf6XFPcx.js";const s={"pt-BR":{available:[{id:1,name:"Funilaria",description:"Reparos na estrutura da carroceria"},{id:2,name:"Pintura",description:"Pintura parcial ou total do veículo"},{id:3,name:"Mecânica",description:"Revisão e troca de peças mecânicas"},{id:4,name:"Elétrica",description:"Diagnóstico e reparo elétrico"},{id:5,name:"Suspensão",description:"Amortecedores, molas e alinhamento"},{id:6,name:"Ar-condicionado",description:"Recarga e manutenção do sistema de AC"}],selected:[{id:7,name:"Vidros",description:"Parabrisa, janelas e retrovisores"}]},en:{available:[{id:1,name:"Bodywork",description:"Body shell and frame repairs"},{id:2,name:"Painting",description:"Partial or full vehicle painting"},{id:3,name:"Mechanics",description:"Mechanical review and parts replacement"},{id:4,name:"Electrical",description:"Electrical diagnosis and repair"},{id:5,name:"Suspension",description:"Shock absorbers, springs and alignment"},{id:6,name:"Air Conditioning",description:"AC system recharge and maintenance"}],selected:[{id:7,name:"Glass",description:"Windshield, windows and mirrors"}]},"es-MX":{available:[{id:1,name:"Carrocería",description:"Reparaciones en la estructura de la carrocería"},{id:2,name:"Pintura",description:"Pintura parcial o total del vehículo"},{id:3,name:"Mecánica",description:"Revisión y cambio de piezas mecánicas"},{id:4,name:"Eléctrica",description:"Diagnóstico y reparación eléctrica"},{id:5,name:"Suspensión",description:"Amortiguadores, resortes y alineación"},{id:6,name:"Aire Acondicionado",description:"Recarga y mantenimiento del sistema de AC"}],selected:[{id:7,name:"Vidrios",description:"Parabrisas, ventanillas y retrovisores"}]}},w={title:"Ui/DataDisplay/PickList",component:t,tags:["autodocs"]},e={render:()=>({components:{CilPickList:t},setup(){const{tm:i}=a({useScope:"local",messages:s});return{lists:r([i("available"),i("selected")])}},template:`
      <CilPickList v-model="lists" dataKey="id">
        <template #item="{ item }">
          <div>
            <div style="font-weight:600;font-size:14px">{{ item.name }}</div>
            <div style="font-size:12px;color:var(--p-text-muted-color,#888)">{{ item.description }}</div>
          </div>
        </template>
      </CilPickList>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilPickList
    },
    setup() {
      const {
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const lists = ref([tm('available') as Service[], tm('selected') as Service[]]);
      return {
        lists
      };
    },
    template: \`
      <CilPickList v-model="lists" dataKey="id">
        <template #item="{ item }">
          <div>
            <div style="font-weight:600;font-size:14px">{{ item.name }}</div>
            <div style="font-size:12px;color:var(--p-text-muted-color,#888)">{{ item.description }}</div>
          </div>
        </template>
      </CilPickList>
    \`
  })
}`,...e.parameters?.docs?.source}}};const D=["Default"];export{e as Default,D as __namedExportsOrder,w as default};
