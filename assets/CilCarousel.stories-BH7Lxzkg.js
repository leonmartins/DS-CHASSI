import{u as n,c as p}from"./iframe-f2lP7eFx.js";import{_ as t}from"./CilCarousel-brmLcOY-.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BsAK6QYO.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-JfYmRQWr.js";import"./index-DUl-AhbH.js";import"./index-muHaXUzt.js";import"./index-_mCFngl7.js";import"./index-vqMxGldH.js";import"./index-Bs9xJw4-.js";import"./index-ZhWAdK_X.js";import"./index-_zjkA5LJ.js";const m={"pt-BR":{priceDay:"R$/dia",oficinas:[{id:1,nome:"AutoTech Reparos",categoria:"Funilaria e Pintura",avaliacao:4.8,diaria:1800,image:"https://picsum.photos/seed/garage1/400/260"},{id:2,nome:"TechCar Service",categoria:"Mecânica Geral",avaliacao:4.6,diaria:1500,image:"https://picsum.photos/seed/garage2/400/260"},{id:3,nome:"PrecisionAuto",categoria:"Elétrica Automotiva",avaliacao:4.9,diaria:2100,image:"https://picsum.photos/seed/garage3/400/260"},{id:4,nome:"MasterFix Centro",categoria:"Suspensão e Freios",avaliacao:4.5,diaria:1200,image:"https://picsum.photos/seed/garage4/400/260"},{id:5,nome:"SpeedGlass SP",categoria:"Vidros e Blindagem",avaliacao:4.3,diaria:950,image:"https://picsum.photos/seed/garage5/400/260"},{id:6,nome:"OfficinalPro",categoria:"Funilaria Premium",avaliacao:4.7,diaria:2400,image:"https://picsum.photos/seed/garage6/400/260"}]},en:{priceDay:"R$/day",oficinas:[{id:1,nome:"AutoTech Repairs",categoria:"Bodywork & Paint",avaliacao:4.8,diaria:1800,image:"https://picsum.photos/seed/garage1/400/260"},{id:2,nome:"TechCar Service",categoria:"General Mechanics",avaliacao:4.6,diaria:1500,image:"https://picsum.photos/seed/garage2/400/260"},{id:3,nome:"PrecisionAuto",categoria:"Automotive Electrical",avaliacao:4.9,diaria:2100,image:"https://picsum.photos/seed/garage3/400/260"},{id:4,nome:"MasterFix Centro",categoria:"Suspension & Brakes",avaliacao:4.5,diaria:1200,image:"https://picsum.photos/seed/garage4/400/260"},{id:5,nome:"SpeedGlass SP",categoria:"Glass & Armoring",avaliacao:4.3,diaria:950,image:"https://picsum.photos/seed/garage5/400/260"},{id:6,nome:"OfficinalPro",categoria:"Premium Bodywork",avaliacao:4.7,diaria:2400,image:"https://picsum.photos/seed/garage6/400/260"}]},"es-MX":{priceDay:"R$/día",oficinas:[{id:1,nome:"AutoTech Reparaciones",categoria:"Carrocería y Pintura",avaliacao:4.8,diaria:1800,image:"https://picsum.photos/seed/garage1/400/260"},{id:2,nome:"TechCar Service",categoria:"Mecánica General",avaliacao:4.6,diaria:1500,image:"https://picsum.photos/seed/garage2/400/260"},{id:3,nome:"PrecisionAuto",categoria:"Eléctrica Automotriz",avaliacao:4.9,diaria:2100,image:"https://picsum.photos/seed/garage3/400/260"},{id:4,nome:"MasterFix Centro",categoria:"Suspensión y Frenos",avaliacao:4.5,diaria:1200,image:"https://picsum.photos/seed/garage4/400/260"},{id:5,nome:"SpeedGlass SP",categoria:"Vidrios y Blindaje",avaliacao:4.3,diaria:950,image:"https://picsum.photos/seed/garage5/400/260"},{id:6,nome:"OfficinalPro",categoria:"Carrocería Premium",avaliacao:4.7,diaria:2400,image:"https://picsum.photos/seed/garage6/400/260"}]}};function o(){const{t:r,tm:s}=n({useScope:"local",messages:m});return{items:p(()=>s("oficinas")),t:r}}const k={title:"Ui/Media/Carousel",component:t,tags:["autodocs"],argTypes:{numVisible:{control:{type:"range",min:1,max:6},description:"Number of items visible at once."},numScroll:{control:{type:"range",min:1,max:3},description:"Number of items to scroll per click."},circular:{control:"boolean",description:"Loop back to the start after the last item."},autoplayInterval:{control:"number",description:"Auto-advance interval in ms (0 = disabled)."},orientation:{control:"select",options:["horizontal","vertical"]},showIndicators:{control:"boolean",description:"Show page indicator dots."}}},e={render:()=>({components:{CilCarousel:t},setup:()=>o(),template:`
      <CilCarousel :value="items" :num-visible="3" :num-scroll="1">
        <template #item="{ item }">
          <div v-if="item" style="margin:8px;border:1px solid var(--p-surface-200,#eee);border-radius:12px;overflow:hidden;background:var(--p-surface-0,#fff)">
            <img :src="item.image" :alt="item.nome" style="width:100%;height:180px;object-fit:cover;display:block" />
            <div style="padding:16px">
              <div style="font-size:11px;color:var(--p-text-muted-color,#888);text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px">{{ item.categoria }}</div>
              <div style="font-size:15px;font-weight:600;margin-bottom:8px">{{ item.nome }}</div>
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span style="font-size:18px;font-weight:700;color:var(--p-primary-color)">{{ item.diaria }} {{ t('priceDay') }}</span>
                <span style="font-size:12px;color:#f59e0b">&#9733; {{ item.avaliacao }}</span>
              </div>
            </div>
          </div>
        </template>
      </CilCarousel>
    `})},i={render:()=>({components:{CilCarousel:t},setup:()=>o(),template:`
      <CilCarousel :value="items" :num-visible="2" :num-scroll="1">
        <template #item="{ item }">
          <div v-if="item" style="margin:8px;border:1px solid var(--p-surface-200,#eee);border-radius:12px;overflow:hidden;background:var(--p-surface-0,#fff)">
            <img :src="item.image" :alt="item.nome" style="width:100%;height:180px;object-fit:cover;display:block" />
            <div style="padding:16px">
              <div style="font-size:11px;color:var(--p-text-muted-color,#888);text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px">{{ item.categoria }}</div>
              <div style="font-size:15px;font-weight:600;margin-bottom:8px">{{ item.nome }}</div>
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span style="font-size:18px;font-weight:700;color:var(--p-primary-color)">{{ item.diaria }} {{ t('priceDay') }}</span>
                <span style="font-size:12px;color:#f59e0b">&#9733; {{ item.avaliacao }}</span>
              </div>
            </div>
          </div>
        </template>
      </CilCarousel>
    `})},a={render:()=>({components:{CilCarousel:t},setup:()=>o(),template:`
      <CilCarousel :value="items" :num-visible="1" :num-scroll="1" :show-indicators="true" style="max-width:480px;margin:0 auto">
        <template #item="{ item }">
          <div v-if="item" style="border:1px solid var(--p-surface-200,#eee);border-radius:12px;overflow:hidden">
            <img :src="item.image" :alt="item.nome" style="width:100%;height:260px;object-fit:cover;display:block" />
            <div style="padding:20px">
              <div style="font-size:11px;color:var(--p-text-muted-color,#888);text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px">{{ item.categoria }}</div>
              <div style="font-size:18px;font-weight:700;margin-bottom:8px">{{ item.nome }}</div>
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span style="font-size:22px;font-weight:700;color:var(--p-primary-color)">{{ item.diaria }} {{ t('priceDay') }}</span>
                <span style="font-size:14px;color:#f59e0b">&#9733; {{ item.avaliacao }}</span>
              </div>
            </div>
          </div>
        </template>
      </CilCarousel>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilCarousel
    },
    setup: () => useOficinas(),
    template: \`
      <CilCarousel :value="items" :num-visible="3" :num-scroll="1">
        <template #item="{ item }">
          <div v-if="item" style="margin:8px;border:1px solid var(--p-surface-200,#eee);border-radius:12px;overflow:hidden;background:var(--p-surface-0,#fff)">
            <img :src="item.image" :alt="item.nome" style="width:100%;height:180px;object-fit:cover;display:block" />
            <div style="padding:16px">
              <div style="font-size:11px;color:var(--p-text-muted-color,#888);text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px">{{ item.categoria }}</div>
              <div style="font-size:15px;font-weight:600;margin-bottom:8px">{{ item.nome }}</div>
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span style="font-size:18px;font-weight:700;color:var(--p-primary-color)">{{ item.diaria }} {{ t('priceDay') }}</span>
                <span style="font-size:12px;color:#f59e0b">&#9733; {{ item.avaliacao }}</span>
              </div>
            </div>
          </div>
        </template>
      </CilCarousel>
    \`
  })
}`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilCarousel
    },
    setup: () => useOficinas(),
    template: \`
      <CilCarousel :value="items" :num-visible="2" :num-scroll="1">
        <template #item="{ item }">
          <div v-if="item" style="margin:8px;border:1px solid var(--p-surface-200,#eee);border-radius:12px;overflow:hidden;background:var(--p-surface-0,#fff)">
            <img :src="item.image" :alt="item.nome" style="width:100%;height:180px;object-fit:cover;display:block" />
            <div style="padding:16px">
              <div style="font-size:11px;color:var(--p-text-muted-color,#888);text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px">{{ item.categoria }}</div>
              <div style="font-size:15px;font-weight:600;margin-bottom:8px">{{ item.nome }}</div>
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span style="font-size:18px;font-weight:700;color:var(--p-primary-color)">{{ item.diaria }} {{ t('priceDay') }}</span>
                <span style="font-size:12px;color:#f59e0b">&#9733; {{ item.avaliacao }}</span>
              </div>
            </div>
          </div>
        </template>
      </CilCarousel>
    \`
  })
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilCarousel
    },
    setup: () => useOficinas(),
    template: \`
      <CilCarousel :value="items" :num-visible="1" :num-scroll="1" :show-indicators="true" style="max-width:480px;margin:0 auto">
        <template #item="{ item }">
          <div v-if="item" style="border:1px solid var(--p-surface-200,#eee);border-radius:12px;overflow:hidden">
            <img :src="item.image" :alt="item.nome" style="width:100%;height:260px;object-fit:cover;display:block" />
            <div style="padding:20px">
              <div style="font-size:11px;color:var(--p-text-muted-color,#888);text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px">{{ item.categoria }}</div>
              <div style="font-size:18px;font-weight:700;margin-bottom:8px">{{ item.nome }}</div>
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span style="font-size:22px;font-weight:700;color:var(--p-primary-color)">{{ item.diaria }} {{ t('priceDay') }}</span>
                <span style="font-size:14px;color:#f59e0b">&#9733; {{ item.avaliacao }}</span>
              </div>
            </div>
          </div>
        </template>
      </CilCarousel>
    \`
  })
}`,...a.parameters?.docs?.source}}};const P=["Default","TwoVisible","SingleItem"];export{e as Default,a as SingleItem,i as TwoVisible,P as __namedExportsOrder,k as default};
