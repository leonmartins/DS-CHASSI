import{u as s}from"./iframe-f2lP7eFx.js";import{_ as a}from"./CilDataView-B2Wn1HUY.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BuOPhR8u.js";import"./index-DkqCTD3N.js";import"./index-CkuTDysh.js";import"./index-p5AFWaey.js";import"./index-_zjkA5LJ.js";import"./index-bnOIg6ph.js";import"./index-BXwZ1ldr.js";import"./index-BsAK6QYO.js";import"./index-Cza7dxaH.js";import"./index-vqMxGldH.js";import"./index-CYCYrHGz.js";import"./index-DilP46Z3.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-ZhWAdK_X.js";import"./index-f0-MOWs7.js";import"./index-KP84dxIY.js";import"./index-Bf6XFPcx.js";import"./index-BXNqMYbw.js";import"./index-CLBn055j.js";import"./index-CC-WEWR_.js";import"./index-CXo8GkAa.js";const p=[{id:1,name:"Para-choque Dianteiro",category:"Carenagem",price:1289,rating:4.8,stockKey:"inStock",image:"https://picsum.photos/seed/bumper1/80/80"},{id:2,name:"Farol Dianteiro LED",category:"Iluminacao",price:890,rating:4.6,stockKey:"inStock",image:"https://picsum.photos/seed/headlp/80/80"},{id:3,name:"Sensor de Estacionamento",category:"Eletronica",price:340,rating:4.9,stockKey:"lowStock",image:"https://picsum.photos/seed/sensor1/80/80"},{id:4,name:"Retrovisor Lateral",category:"Carroceria",price:460,rating:4.5,stockKey:"inStock",image:"https://picsum.photos/seed/mirror1/80/80"},{id:5,name:"Guarda-lama Traseiro",category:"Carenagem",price:620,rating:4.3,stockKey:"outOfStock",image:"https://picsum.photos/seed/fender1/80/80"},{id:6,name:"Tampa do Motor",category:"Carroceria",price:2100,rating:4.7,stockKey:"inStock",image:"https://picsum.photos/seed/hood001/80/80"}],m={inStock:"#15803d",lowStock:"#b45309",outOfStock:"#b91c1c"},d={"pt-BR":{inStock:"Em Estoque",lowStock:"Baixo Estoque",outOfStock:"Sem Estoque"},en:{inStock:"In Stock",lowStock:"Low Stock",outOfStock:"Out of Stock"},"es-MX":{inStock:"En Stock",lowStock:"Stock Bajo",outOfStock:"Sin Stock"}},j={title:"Ui/DataDisplay/DataView",component:a,tags:["autodocs"],argTypes:{layout:{control:"select",options:["list","grid"],description:"Display mode — list or grid."},paginator:{control:"boolean",description:"Paginate items."}}},i={args:{value:p,layout:"list"},render:e=>({components:{CilDataView:a},setup(){const{t}=s({useScope:"local",messages:d});return{args:e,t,STOCK_COLORS:m}},template:`
      <CilDataView v-bind="args">
        <template #list="{ items }">
          <div
            v-for="item in items"
            :key="item.id"
            style="display:flex;align-items:center;gap:16px;padding:14px 16px;border-bottom:1px solid var(--p-surface-200,#eee)"
          >
            <img :src="item.image" :alt="item.name" style="width:60px;height:60px;object-fit:cover;border-radius:8px;flex-shrink:0" />
            <div style="flex:1">
              <div style="font-size:12px;color:var(--p-text-muted-color,#888);text-transform:uppercase;letter-spacing:.6px">{{ item.category }}</div>
              <div style="font-weight:600;margin:2px 0">{{ item.name }}</div>
              <div style="font-size:13px;color:#f59e0b">&#9733; {{ item.rating }}</div>
            </div>
            <div style="text-align:right">
              <div style="font-size:18px;font-weight:700;color:var(--p-primary-color)">R$ {{ item.price.toLocaleString('pt-BR') }}</div>
              <div :style="{ fontSize: '12px', fontWeight: '600', color: STOCK_COLORS[item.stockKey] }">{{ t(item.stockKey) }}</div>
            </div>
          </div>
        </template>
        <template #grid="{ items }">
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px;padding:16px">
            <div
              v-for="item in items"
              :key="item.id"
              style="border:1px solid var(--p-surface-200,#eee);border-radius:12px;overflow:hidden"
            >
              <img :src="item.image" :alt="item.name" style="width:100%;height:120px;object-fit:cover;display:block" />
              <div style="padding:12px">
                <div style="font-size:15px;font-weight:600;margin-bottom:4px">{{ item.name }}</div>
                <div style="font-size:16px;font-weight:700;color:var(--p-primary-color)">R$ {{ item.price.toLocaleString('pt-BR') }}</div>
              </div>
            </div>
          </div>
        </template>
      </CilDataView>
    `})},o={args:{value:p,layout:"grid"},render:e=>({components:{CilDataView:a},setup(){const{t}=s({useScope:"local",messages:d});return{args:e,t,STOCK_COLORS:m}},template:`
      <CilDataView v-bind="args">
        <template #list="{ items }">
          <div
            v-for="item in items"
            :key="item.id"
            style="display:flex;align-items:center;gap:16px;padding:14px 16px;border-bottom:1px solid var(--p-surface-200,#eee)"
          >
            <img :src="item.image" :alt="item.name" style="width:60px;height:60px;object-fit:cover;border-radius:8px;flex-shrink:0" />
            <div style="flex:1">
              <div style="font-weight:600">{{ item.name }}</div>
              <div style="font-size:13px;color:var(--p-text-muted-color,#888)">{{ item.category }}</div>
            </div>
            <div style="font-size:18px;font-weight:700;color:var(--p-primary-color)">R$ {{ item.price.toLocaleString('pt-BR') }}</div>
          </div>
        </template>
        <template #grid="{ items }">
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px;padding:16px">
            <div
              v-for="item in items"
              :key="item.id"
              style="border:1px solid var(--p-surface-200,#eee);border-radius:12px;overflow:hidden;background:var(--p-surface-0,#fff)"
            >
              <img :src="item.image" :alt="item.name" style="width:100%;height:130px;object-fit:cover;display:block" />
              <div style="padding:14px">
                <div style="font-size:11px;color:var(--p-text-muted-color,#888);text-transform:uppercase;letter-spacing:.6px;margin-bottom:2px">{{ item.category }}</div>
                <div style="font-size:15px;font-weight:600;margin-bottom:6px">{{ item.name }}</div>
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-size:17px;font-weight:700;color:var(--p-primary-color)">R$ {{ item.price.toLocaleString('pt-BR') }}</span>
                  <span :style="{ fontSize: '11px', fontWeight: '600', color: STOCK_COLORS[item.stockKey] }">{{ t(item.stockKey) }}</span>
                </div>
              </div>
            </div>
          </div>
        </template>
      </CilDataView>
    `})},r={args:{value:p,layout:"list",paginator:!0,rows:3},render:e=>({components:{CilDataView:a},setup(){const{t}=s({useScope:"local",messages:d});return{args:e,t}},template:`
      <CilDataView v-bind="args">
        <template #list="{ items }">
          <div
            v-for="item in items"
            :key="item.id"
            style="display:flex;align-items:center;gap:16px;padding:14px 16px;border-bottom:1px solid var(--p-surface-200,#eee)"
          >
            <img :src="item.image" :alt="item.name" style="width:56px;height:56px;object-fit:cover;border-radius:8px;flex-shrink:0" />
            <div>
              <div style="font-weight:600">{{ item.name }}</div>
              <div style="font-size:13px;color:var(--p-text-muted-color,#888)">{{ item.category }} &middot; {{ t(item.stockKey) }}</div>
            </div>
            <div style="margin-left:auto;font-size:17px;font-weight:700;color:var(--p-primary-color)">R$ {{ item.price.toLocaleString('pt-BR') }}</div>
          </div>
        </template>
        <template #grid="{ items }">
          <div style="display:flex;flex-wrap:wrap;gap:12px;padding:12px">
            <div v-for="item in items" :key="item.id" style="padding:14px;border:1px solid var(--p-surface-200,#eee);border-radius:8px;min-width:140px">
              <div style="font-weight:600">{{ item.name }}</div>
              <div>R$ {{ item.price.toLocaleString('pt-BR') }}</div>
            </div>
          </div>
        </template>
      </CilDataView>
    `})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    value: PARTS,
    layout: 'list'
  },
  render: args => ({
    components: {
      CilDataView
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
        STOCK_COLORS
      };
    },
    template: \`
      <CilDataView v-bind="args">
        <template #list="{ items }">
          <div
            v-for="item in items"
            :key="item.id"
            style="display:flex;align-items:center;gap:16px;padding:14px 16px;border-bottom:1px solid var(--p-surface-200,#eee)"
          >
            <img :src="item.image" :alt="item.name" style="width:60px;height:60px;object-fit:cover;border-radius:8px;flex-shrink:0" />
            <div style="flex:1">
              <div style="font-size:12px;color:var(--p-text-muted-color,#888);text-transform:uppercase;letter-spacing:.6px">{{ item.category }}</div>
              <div style="font-weight:600;margin:2px 0">{{ item.name }}</div>
              <div style="font-size:13px;color:#f59e0b">&#9733; {{ item.rating }}</div>
            </div>
            <div style="text-align:right">
              <div style="font-size:18px;font-weight:700;color:var(--p-primary-color)">R$ {{ item.price.toLocaleString('pt-BR') }}</div>
              <div :style="{ fontSize: '12px', fontWeight: '600', color: STOCK_COLORS[item.stockKey] }">{{ t(item.stockKey) }}</div>
            </div>
          </div>
        </template>
        <template #grid="{ items }">
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px;padding:16px">
            <div
              v-for="item in items"
              :key="item.id"
              style="border:1px solid var(--p-surface-200,#eee);border-radius:12px;overflow:hidden"
            >
              <img :src="item.image" :alt="item.name" style="width:100%;height:120px;object-fit:cover;display:block" />
              <div style="padding:12px">
                <div style="font-size:15px;font-weight:600;margin-bottom:4px">{{ item.name }}</div>
                <div style="font-size:16px;font-weight:700;color:var(--p-primary-color)">R$ {{ item.price.toLocaleString('pt-BR') }}</div>
              </div>
            </div>
          </div>
        </template>
      </CilDataView>
    \`
  })
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    value: PARTS,
    layout: 'grid'
  },
  render: args => ({
    components: {
      CilDataView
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
        STOCK_COLORS
      };
    },
    template: \`
      <CilDataView v-bind="args">
        <template #list="{ items }">
          <div
            v-for="item in items"
            :key="item.id"
            style="display:flex;align-items:center;gap:16px;padding:14px 16px;border-bottom:1px solid var(--p-surface-200,#eee)"
          >
            <img :src="item.image" :alt="item.name" style="width:60px;height:60px;object-fit:cover;border-radius:8px;flex-shrink:0" />
            <div style="flex:1">
              <div style="font-weight:600">{{ item.name }}</div>
              <div style="font-size:13px;color:var(--p-text-muted-color,#888)">{{ item.category }}</div>
            </div>
            <div style="font-size:18px;font-weight:700;color:var(--p-primary-color)">R$ {{ item.price.toLocaleString('pt-BR') }}</div>
          </div>
        </template>
        <template #grid="{ items }">
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px;padding:16px">
            <div
              v-for="item in items"
              :key="item.id"
              style="border:1px solid var(--p-surface-200,#eee);border-radius:12px;overflow:hidden;background:var(--p-surface-0,#fff)"
            >
              <img :src="item.image" :alt="item.name" style="width:100%;height:130px;object-fit:cover;display:block" />
              <div style="padding:14px">
                <div style="font-size:11px;color:var(--p-text-muted-color,#888);text-transform:uppercase;letter-spacing:.6px;margin-bottom:2px">{{ item.category }}</div>
                <div style="font-size:15px;font-weight:600;margin-bottom:6px">{{ item.name }}</div>
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-size:17px;font-weight:700;color:var(--p-primary-color)">R$ {{ item.price.toLocaleString('pt-BR') }}</span>
                  <span :style="{ fontSize: '11px', fontWeight: '600', color: STOCK_COLORS[item.stockKey] }">{{ t(item.stockKey) }}</span>
                </div>
              </div>
            </div>
          </div>
        </template>
      </CilDataView>
    \`
  })
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: PARTS,
    layout: 'list',
    paginator: true,
    rows: 3
  },
  render: args => ({
    components: {
      CilDataView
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
      <CilDataView v-bind="args">
        <template #list="{ items }">
          <div
            v-for="item in items"
            :key="item.id"
            style="display:flex;align-items:center;gap:16px;padding:14px 16px;border-bottom:1px solid var(--p-surface-200,#eee)"
          >
            <img :src="item.image" :alt="item.name" style="width:56px;height:56px;object-fit:cover;border-radius:8px;flex-shrink:0" />
            <div>
              <div style="font-weight:600">{{ item.name }}</div>
              <div style="font-size:13px;color:var(--p-text-muted-color,#888)">{{ item.category }} &middot; {{ t(item.stockKey) }}</div>
            </div>
            <div style="margin-left:auto;font-size:17px;font-weight:700;color:var(--p-primary-color)">R$ {{ item.price.toLocaleString('pt-BR') }}</div>
          </div>
        </template>
        <template #grid="{ items }">
          <div style="display:flex;flex-wrap:wrap;gap:12px;padding:12px">
            <div v-for="item in items" :key="item.id" style="padding:14px;border:1px solid var(--p-surface-200,#eee);border-radius:8px;min-width:140px">
              <div style="font-weight:600">{{ item.name }}</div>
              <div>R$ {{ item.price.toLocaleString('pt-BR') }}</div>
            </div>
          </div>
        </template>
      </CilDataView>
    \`
  })
}`,...r.parameters?.docs?.source}}};const _=["ListView","GridView","Paginated"];export{o as GridView,i as ListView,r as Paginated,_ as __namedExportsOrder,j as default};
