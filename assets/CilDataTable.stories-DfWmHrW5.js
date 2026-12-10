import{u as o}from"./iframe-f2lP7eFx.js";import{s as l}from"./index-BFjQSCOo.js";import{_ as a}from"./CilDataTable-D_T60qRk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";import"./index-p5AFWaey.js";import"./index-vqMxGldH.js";import"./index-BuOPhR8u.js";import"./index-CkuTDysh.js";import"./index-_zjkA5LJ.js";import"./index-bnOIg6ph.js";import"./index-BXwZ1ldr.js";import"./index-BsAK6QYO.js";import"./index-Cza7dxaH.js";import"./index-CYCYrHGz.js";import"./index-DilP46Z3.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-ZhWAdK_X.js";import"./index-f0-MOWs7.js";import"./index-KP84dxIY.js";import"./index-Bf6XFPcx.js";import"./index-BXNqMYbw.js";import"./index-CLBn055j.js";import"./index-CC-WEWR_.js";import"./index-CXo8GkAa.js";import"./index-DUl-AhbH.js";import"./index-f97YizLZ.js";import"./index-_mCFngl7.js";import"./index-Bs9xJw4-.js";import"./index-2UAMmTuJ.js";import"./index-DD5KAia4.js";import"./index-DWzxRVtE.js";import"./index-C1XGKf4F.js";import"./index-EmzAx6SE.js";import"./index-Ch01t-en.js";const r=[{id:"ORC-001",vehicle:"Honda Civic 2023",plate:"ABC-1D23",workshop:"Auto Center Norte",value:2850,statusKey:"approved",date:"2026-03-28"},{id:"ORC-002",vehicle:"Toyota Corolla 2022",plate:"DEF-5E78",workshop:"Oficina Premium",value:1240,statusKey:"inReview",date:"2026-03-29"},{id:"ORC-003",vehicle:"Fiat Strada 2024",plate:"GHI-9F12",workshop:"MasterAuto",value:4100,statusKey:"completed",date:"2026-03-25"},{id:"ORC-004",vehicle:"VW Polo 2023",plate:"JKL-3G56",workshop:"Auto Center Norte",value:560,statusKey:"pending",date:"2026-04-01"},{id:"ORC-005",vehicle:"Chevrolet Onix 2024",plate:"MNO-7H90",workshop:"Oficina Premium",value:3200,statusKey:"approved",date:"2026-03-30"},{id:"ORC-006",vehicle:"Hyundai HB20 2023",plate:"PQR-1I34",workshop:"MotorFix",value:780,statusKey:"inReview",date:"2026-04-01"},{id:"ORC-007",vehicle:"Jeep Compass 2025",plate:"STU-5J78",workshop:"MasterAuto",value:6500,statusKey:"pending",date:"2026-04-02"},{id:"ORC-008",vehicle:"Renault Kwid 2023",plate:"VWX-9K12",workshop:"MotorFix",value:420,statusKey:"completed",date:"2026-03-26"}],m={approved:{bg:"#dcfce7",color:"#15803d"},completed:{bg:"#dbeafe",color:"#1d4ed8"},inReview:{bg:"#fef9c3",color:"#854d0e"},pending:{bg:"#fee2e2",color:"#b91c1c"}},s={"pt-BR":{col:{id:"Nº",vehicle:"Veículo",plate:"Placa",workshop:"Oficina",value:"Valor",status:"Status",date:"Data"},status:{approved:"Aprovado",completed:"Concluído",inReview:"Em análise",pending:"Pendente"},hint:"Segure Ctrl/Cmd para selecionar múltiplas linhas."},en:{col:{id:"#",vehicle:"Vehicle",plate:"Plate",workshop:"Workshop",value:"Value",status:"Status",date:"Date"},status:{approved:"Approved",completed:"Completed",inReview:"In Review",pending:"Pending"},hint:"Hold Ctrl/Cmd to multi-select rows."},"es-MX":{col:{id:"Nº",vehicle:"Vehículo",plate:"Placa",workshop:"Taller",value:"Valor",status:"Estado",date:"Fecha"},status:{approved:"Aprobado",completed:"Completado",inReview:"En revisión",pending:"Pendiente"},hint:"Mantenga Ctrl/Cmd para seleccionar múltiples filas."}},$={title:"Ui/DataDisplay/DataTable",component:a,tags:["autodocs"],argTypes:{paginator:{control:"boolean",description:"Show pagination controls."},selectionMode:{control:"select",options:["single","multiple",""],description:"Row selection mode."},sortMode:{control:"select",options:["single","multiple",""],description:"Column sort mode."},size:{control:"select",options:["small","normal","large"]},loading:{control:"boolean",description:"Show the loading skeleton overlay."},stripedRows:{control:"boolean",description:"Alternate row background colours."}}},i={args:{value:r},render:e=>({components:{CilDataTable:a,Column:l},setup(){const{t}=o({useScope:"local",messages:s});return{args:e,t}},template:`
      <CilDataTable v-bind="args">
        <Column field="id"       :header="t('col.id')"       style="width:100px" />
        <Column field="vehicle"  :header="t('col.vehicle')"  sortable />
        <Column field="plate"    :header="t('col.plate')"    />
        <Column field="workshop" :header="t('col.workshop')" sortable />
        <Column field="date"     :header="t('col.date')"     sortable />
      </CilDataTable>
    `})},d={args:{value:r,stripedRows:!0},render:e=>({components:{CilDataTable:a,Column:l},setup(){const{t}=o({useScope:"local",messages:s});return{args:e,t,STATUS_STYLES:m}},template:`
      <CilDataTable v-bind="args">
        <Column field="id"       :header="t('col.id')"       style="width:100px" />
        <Column field="vehicle"  :header="t('col.vehicle')"  sortable />
        <Column field="workshop" :header="t('col.workshop')" sortable />
        <Column field="value"    :header="t('col.value')"    sortable>
          <template #body="{ data }">
            <span style="font-weight:600">R$ {{ data.value.toLocaleString('pt-BR') }}</span>
          </template>
        </Column>
        <Column field="statusKey" :header="t('col.status')" sortable>
          <template #body="{ data }">
            <span
              :style="{
                background: STATUS_STYLES[data.statusKey]?.bg,
                color: STATUS_STYLES[data.statusKey]?.color,
                padding: '2px 10px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: '600',
              }"
            >{{ t('status.' + data.statusKey) }}</span>
          </template>
        </Column>
      </CilDataTable>
    `})},n={args:{value:r,paginator:!0,rows:3,rowsPerPageOptions:[3,5,8]},render:e=>({components:{CilDataTable:a,Column:l},setup(){const{t}=o({useScope:"local",messages:s});return{args:e,t}},template:`
      <CilDataTable v-bind="args">
        <Column field="id"       :header="t('col.id')"       style="width:100px" />
        <Column field="vehicle"  :header="t('col.vehicle')"  sortable />
        <Column field="workshop" :header="t('col.workshop')" sortable />
        <Column field="date"     :header="t('col.date')"     sortable />
        <Column field="statusKey":header="t('col.status')"   sortable />
      </CilDataTable>
    `})},p={args:{value:r,selectionMode:"multiple"},render:e=>({components:{CilDataTable:a,Column:l},setup(){const{t}=o({useScope:"local",messages:s});return{args:e,t}},template:`
      <div>
        <p style="font-size:13px;color:var(--p-text-muted-color,#888);margin-bottom:12px">{{ t('hint') }}</p>
        <CilDataTable v-bind="args">
          <Column selectionMode="multiple" style="width:48px" />
          <Column field="vehicle"  :header="t('col.vehicle')"  sortable />
          <Column field="workshop" :header="t('col.workshop')" />
          <Column field="date"     :header="t('col.date')"     />
        </CilDataTable>
      </div>
    `})},c={args:{value:[],loading:!0},render:e=>({components:{CilDataTable:a,Column:l},setup(){const{t}=o({useScope:"local",messages:s});return{args:e,t}},template:`
      <CilDataTable v-bind="args">
        <Column field="vehicle"  :header="t('col.vehicle')" />
        <Column field="workshop" :header="t('col.workshop')" />
        <Column field="value"    :header="t('col.value')" />
      </CilDataTable>
    `})},u={args:{value:r,size:"small",stripedRows:!0},render:e=>({components:{CilDataTable:a,Column:l},setup(){const{t}=o({useScope:"local",messages:s});return{args:e,t,STATUS_STYLES:m}},template:`
      <CilDataTable v-bind="args">
        <Column field="id"       :header="t('col.id')"       style="width:100px" />
        <Column field="vehicle"  :header="t('col.vehicle')"  sortable />
        <Column field="workshop" :header="t('col.workshop')" sortable />
        <Column field="statusKey":header="t('col.status')">
          <template #body="{ data }">
            <span
              :style="{
                background: STATUS_STYLES[data.statusKey]?.bg,
                color: STATUS_STYLES[data.statusKey]?.color,
                padding: '2px 8px',
                borderRadius: '999px',
                fontSize: '11px',
                fontWeight: '600',
              }"
            >{{ t('status.' + data.statusKey) }}</span>
          </template>
        </Column>
      </CilDataTable>
    `})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    value: QUOTES
  },
  render: args => ({
    components: {
      CilDataTable,
      Column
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
    template: \`
      <CilDataTable v-bind="args">
        <Column field="id"       :header="t('col.id')"       style="width:100px" />
        <Column field="vehicle"  :header="t('col.vehicle')"  sortable />
        <Column field="plate"    :header="t('col.plate')"    />
        <Column field="workshop" :header="t('col.workshop')" sortable />
        <Column field="date"     :header="t('col.date')"     sortable />
      </CilDataTable>
    \`
  })
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    value: QUOTES,
    stripedRows: true
  },
  render: args => ({
    components: {
      CilDataTable,
      Column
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
        t,
        STATUS_STYLES
      };
    },
    template: \`
      <CilDataTable v-bind="args">
        <Column field="id"       :header="t('col.id')"       style="width:100px" />
        <Column field="vehicle"  :header="t('col.vehicle')"  sortable />
        <Column field="workshop" :header="t('col.workshop')" sortable />
        <Column field="value"    :header="t('col.value')"    sortable>
          <template #body="{ data }">
            <span style="font-weight:600">R$ {{ data.value.toLocaleString('pt-BR') }}</span>
          </template>
        </Column>
        <Column field="statusKey" :header="t('col.status')" sortable>
          <template #body="{ data }">
            <span
              :style="{
                background: STATUS_STYLES[data.statusKey]?.bg,
                color: STATUS_STYLES[data.statusKey]?.color,
                padding: '2px 10px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: '600',
              }"
            >{{ t('status.' + data.statusKey) }}</span>
          </template>
        </Column>
      </CilDataTable>
    \`
  })
}`,...d.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    value: QUOTES,
    paginator: true,
    rows: 3,
    rowsPerPageOptions: [3, 5, 8]
  },
  render: args => ({
    components: {
      CilDataTable,
      Column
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
    template: \`
      <CilDataTable v-bind="args">
        <Column field="id"       :header="t('col.id')"       style="width:100px" />
        <Column field="vehicle"  :header="t('col.vehicle')"  sortable />
        <Column field="workshop" :header="t('col.workshop')" sortable />
        <Column field="date"     :header="t('col.date')"     sortable />
        <Column field="statusKey":header="t('col.status')"   sortable />
      </CilDataTable>
    \`
  })
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    value: QUOTES,
    selectionMode: 'multiple'
  },
  render: args => ({
    components: {
      CilDataTable,
      Column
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
    template: \`
      <div>
        <p style="font-size:13px;color:var(--p-text-muted-color,#888);margin-bottom:12px">{{ t('hint') }}</p>
        <CilDataTable v-bind="args">
          <Column selectionMode="multiple" style="width:48px" />
          <Column field="vehicle"  :header="t('col.vehicle')"  sortable />
          <Column field="workshop" :header="t('col.workshop')" />
          <Column field="date"     :header="t('col.date')"     />
        </CilDataTable>
      </div>
    \`
  })
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    value: [],
    loading: true
  },
  render: args => ({
    components: {
      CilDataTable,
      Column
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
    template: \`
      <CilDataTable v-bind="args">
        <Column field="vehicle"  :header="t('col.vehicle')" />
        <Column field="workshop" :header="t('col.workshop')" />
        <Column field="value"    :header="t('col.value')" />
      </CilDataTable>
    \`
  })
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    value: QUOTES,
    size: 'small',
    stripedRows: true
  },
  render: args => ({
    components: {
      CilDataTable,
      Column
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
        t,
        STATUS_STYLES
      };
    },
    template: \`
      <CilDataTable v-bind="args">
        <Column field="id"       :header="t('col.id')"       style="width:100px" />
        <Column field="vehicle"  :header="t('col.vehicle')"  sortable />
        <Column field="workshop" :header="t('col.workshop')" sortable />
        <Column field="statusKey":header="t('col.status')">
          <template #body="{ data }">
            <span
              :style="{
                background: STATUS_STYLES[data.statusKey]?.bg,
                color: STATUS_STYLES[data.statusKey]?.color,
                padding: '2px 8px',
                borderRadius: '999px',
                fontSize: '11px',
                fontWeight: '600',
              }"
            >{{ t('status.' + data.statusKey) }}</span>
          </template>
        </Column>
      </CilDataTable>
    \`
  })
}`,...u.parameters?.docs?.source}}};const j=["Default","WithStatus","Paginated","Selectable","Loading","Small"];export{i as Default,c as Loading,n as Paginated,p as Selectable,u as Small,d as WithStatus,j as __namedExportsOrder,$ as default};
