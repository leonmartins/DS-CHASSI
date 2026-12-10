import{u as b,r as p,c as d}from"./iframe-f2lP7eFx.js";import{_ as s}from"./CilGalleria-BaRDW2-v.js";import"./preload-helper-PPVm8Dsz.js";import"./index-EmzAx6SE.js";import"./index-KP84dxIY.js";import"./index-Cf4zEUCD.js";import"./index-DkqCTD3N.js";import"./index-CYCYrHGz.js";import"./index-p5AFWaey.js";import"./index-_zjkA5LJ.js";import"./index-JfYmRQWr.js";import"./index-DUl-AhbH.js";import"./index-BsAK6QYO.js";import"./index-muHaXUzt.js";const g={"pt-BR":{hint:"Fotos da vistoria do sinistro SIN-2026-0042 — clique em uma miniatura para abrir.",photos:[{seed:"carauto1",label:"Dano Frontal — Para-choque"},{seed:"carauto2",label:"Dano Lateral Esquerdo"},{seed:"carauto3",label:"Dano Traseiro — Tampa"},{seed:"carauto4",label:"Farol Dianteiro Quebrado"},{seed:"carauto5",label:"Lataria — Amassado"},{seed:"carauto6",label:"Vidro Lateral Danificado"},{seed:"carauto7",label:"Roda e Pneu Avariados"},{seed:"carauto8",label:"Interior — Airbag Acionado"},{seed:"carauto9",label:"Vista Geral do Veículo"}]},en:{hint:"Survey photos for claim SIN-2026-0042 — click a thumbnail to open.",photos:[{seed:"carauto1",label:"Front Damage — Bumper"},{seed:"carauto2",label:"Left Side Damage"},{seed:"carauto3",label:"Rear Damage — Trunk Lid"},{seed:"carauto4",label:"Broken Headlight"},{seed:"carauto5",label:"Body Panel — Dent"},{seed:"carauto6",label:"Side Window Damaged"},{seed:"carauto7",label:"Wheel and Tyre Damage"},{seed:"carauto8",label:"Interior — Airbag Deployed"},{seed:"carauto9",label:"General Vehicle View"}]},"es-MX":{hint:"Fotos de la inspección del siniestro SIN-2026-0042 — haz clic en una miniatura para abrir.",photos:[{seed:"carauto1",label:"Daño Frontal — Parachoques"},{seed:"carauto2",label:"Daño Lateral Izquierdo"},{seed:"carauto3",label:"Daño Trasero — Cajuela"},{seed:"carauto4",label:"Faro Delantero Roto"},{seed:"carauto5",label:"Carrocería — Hundido"},{seed:"carauto6",label:"Vidrio Lateral Dañado"},{seed:"carauto7",label:"Llanta y Neumático Averiados"},{seed:"carauto8",label:"Interior — Bolsa de Aire Activada"},{seed:"carauto9",label:"Vista General del Vehículo"}]}};function c(){const{t:e,tm:n}=b({useScope:"local",messages:g}),t=d(()=>n("photos")),a=d(()=>t.value.map(({seed:m,label:i},u)=>({itemImageSrc:`https://picsum.photos/seed/${m}/900/550`,thumbnailImageSrc:`https://picsum.photos/seed/${m}/160/100`,alt:i,title:`${i} (${u+1}/${t.value.length})`})));return{t:e,images:a}}const z={title:"Ui/Media/Galleria",component:s,tags:["autodocs"],argTypes:{numVisible:{control:{type:"range",min:1,max:9},description:"Number of thumbnail items visible."},circular:{control:"boolean",description:"Loop back to the first item after the last."},showThumbnails:{control:"boolean",description:"Show the thumbnail strip below the main image."},showIndicators:{control:"boolean",description:"Show dot indicators below the image."},fullScreen:{control:"boolean",description:"Display in full-screen mode."}}},l={args:{numVisible:5,showThumbnails:!0,circular:!0},render:e=>({components:{CilGalleria:s},setup:()=>({args:e,...c()}),template:`
      <CilGalleria v-bind="args" :value="images" style="max-width:900px">
        <template #item="{ item }">
          <img
            :src="item.itemImageSrc"
            :alt="item.alt"
            style="width:100%;display:block;border-radius:4px 4px 0 0"
          />
        </template>
        <template #thumbnail="{ item }">
          <img
            :src="item.thumbnailImageSrc"
            :alt="'Thumb ' + item.alt"
            style="display:block;object-fit:cover;width:80px;height:50px"
          />
        </template>
        <template #caption="{ item }">
          <div style="text-align:center;padding:8px 0;font-size:14px;color:rgba(255,255,255,.85)">
            {{ item.title }}
          </div>
        </template>
      </CilGalleria>
    `})},r={args:{showThumbnails:!1,showIndicators:!0,circular:!0,autoPlay:!0,transitionInterval:3e3},render:e=>({components:{CilGalleria:s},setup:()=>({args:e,...c()}),template:`
      <CilGalleria v-bind="args" :value="images" style="max-width:900px">
        <template #item="{ item }">
          <img :src="item.itemImageSrc" :alt="item.alt" style="width:100%;display:block" />
        </template>
        <template #caption="{ item }">
          <div style="text-align:center;padding:8px 0;font-size:14px;color:rgba(255,255,255,.85)">
            {{ item.title }}
          </div>
        </template>
      </CilGalleria>
    `})},o={render:()=>({components:{CilGalleria:s},setup(){const{t:e,images:n}=c(),t=p(!1),a=p(0);return{images:n,visible:t,activeIndex:a,open:i=>{a.value=i,t.value=!0},t:e}},template:`
      <div>
        <p style="font-size:14px;color:var(--p-text-muted-color,#888);margin-bottom:12px">
          {{ t('hint') }}
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <img
            v-for="(img, i) in images"
            :key="i"
            :src="img.thumbnailImageSrc"
            :alt="img.alt"
            @click="open(i)"
            style="width:130px;height:80px;object-fit:cover;border-radius:4px;cursor:pointer"
          />
        </div>
        <CilGalleria
          :value="images"
          v-model:visible="visible"
          v-model:activeIndex="activeIndex"
          :fullScreen="true"
          :showThumbnails="true"
          :numVisible="7"
          :circular="true"
        >
          <template #item="{ item }">
            <img :src="item.itemImageSrc" :alt="item.alt" style="max-width:90vw;max-height:80vh;display:block" />
          </template>
          <template #thumbnail="{ item }">
            <img :src="item.thumbnailImageSrc" :alt="'Thumb ' + item.alt" style="display:block;object-fit:cover;width:80px;height:50px" />
          </template>
          <template #caption="{ item }">
            <div style="text-align:center;padding:8px 0;font-size:14px;color:rgba(255,255,255,.85)">
              {{ item.title }}
            </div>
          </template>
        </CilGalleria>
      </div>
    `})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    numVisible: 5,
    showThumbnails: true,
    circular: true
  },
  render: args => ({
    components: {
      CilGalleria
    },
    setup: () => ({
      args,
      ...useImages()
    }),
    template: \`
      <CilGalleria v-bind="args" :value="images" style="max-width:900px">
        <template #item="{ item }">
          <img
            :src="item.itemImageSrc"
            :alt="item.alt"
            style="width:100%;display:block;border-radius:4px 4px 0 0"
          />
        </template>
        <template #thumbnail="{ item }">
          <img
            :src="item.thumbnailImageSrc"
            :alt="'Thumb ' + item.alt"
            style="display:block;object-fit:cover;width:80px;height:50px"
          />
        </template>
        <template #caption="{ item }">
          <div style="text-align:center;padding:8px 0;font-size:14px;color:rgba(255,255,255,.85)">
            {{ item.title }}
          </div>
        </template>
      </CilGalleria>
    \`
  })
}`,...l.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    showThumbnails: false,
    showIndicators: true,
    circular: true,
    autoPlay: true,
    transitionInterval: 3000
  },
  render: args => ({
    components: {
      CilGalleria
    },
    setup: () => ({
      args,
      ...useImages()
    }),
    template: \`
      <CilGalleria v-bind="args" :value="images" style="max-width:900px">
        <template #item="{ item }">
          <img :src="item.itemImageSrc" :alt="item.alt" style="width:100%;display:block" />
        </template>
        <template #caption="{ item }">
          <div style="text-align:center;padding:8px 0;font-size:14px;color:rgba(255,255,255,.85)">
            {{ item.title }}
          </div>
        </template>
      </CilGalleria>
    \`
  })
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilGalleria
    },
    setup() {
      const {
        t,
        images
      } = useImages();
      const visible = ref(false);
      const activeIndex = ref(0);
      const open = (i: number) => {
        activeIndex.value = i;
        visible.value = true;
      };
      return {
        images,
        visible,
        activeIndex,
        open,
        t
      };
    },
    template: \`
      <div>
        <p style="font-size:14px;color:var(--p-text-muted-color,#888);margin-bottom:12px">
          {{ t('hint') }}
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <img
            v-for="(img, i) in images"
            :key="i"
            :src="img.thumbnailImageSrc"
            :alt="img.alt"
            @click="open(i)"
            style="width:130px;height:80px;object-fit:cover;border-radius:4px;cursor:pointer"
          />
        </div>
        <CilGalleria
          :value="images"
          v-model:visible="visible"
          v-model:activeIndex="activeIndex"
          :fullScreen="true"
          :showThumbnails="true"
          :numVisible="7"
          :circular="true"
        >
          <template #item="{ item }">
            <img :src="item.itemImageSrc" :alt="item.alt" style="max-width:90vw;max-height:80vh;display:block" />
          </template>
          <template #thumbnail="{ item }">
            <img :src="item.thumbnailImageSrc" :alt="'Thumb ' + item.alt" style="display:block;object-fit:cover;width:80px;height:50px" />
          </template>
          <template #caption="{ item }">
            <div style="text-align:center;padding:8px 0;font-size:14px;color:rgba(255,255,255,.85)">
              {{ item.title }}
            </div>
          </template>
        </CilGalleria>
      </div>
    \`
  })
}`,...o.parameters?.docs?.source}}};const A=["Default","WithIndicators","Fullscreen"];export{l as Default,o as Fullscreen,r as WithIndicators,A as __namedExportsOrder,z as default};
