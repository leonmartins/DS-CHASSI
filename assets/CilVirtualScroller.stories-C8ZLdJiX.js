import{u as l,c as r}from"./iframe-f2lP7eFx.js";import{_ as i}from"./CilVirtualScroller-QoGveSQh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bf6XFPcx.js";import"./index-vqMxGldH.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";const m={"pt-BR":{statuses:["Aprovado","Pendente","Recusado","Em Regulação"]},en:{statuses:["Approved","Pending","Rejected","Under Adjustment"]},"es-MX":{statuses:["Aprobado","Pendiente","Rechazado","En Regulación"]}},x={title:"Ui/DataDisplay/VirtualScroller",component:i,tags:["autodocs"],argTypes:{itemSize:{control:"number"},orientation:{control:"select",options:["vertical","horizontal","both"]}}},e={args:{itemSize:50,scrollHeight:"300px"},render:o=>({components:{CilVirtualScroller:i},setup(){const{tm:a}=l({useScope:"local",messages:m}),t=r(()=>a("statuses"));return{items:r(()=>Array.from({length:1e3},(c,s)=>`ORC-2026-${String(s+1).padStart(4,"0")} — ${t.value[s%t.value.length]}`)),args:o}},template:`
      <CilVirtualScroller :items="items" :itemSize="args.itemSize" :scrollHeight="args.scrollHeight" style="width:100%">
        <template #item="{ item, options }">
          <div
            style="height:50px;display:flex;align-items:center;padding:0 16px;border-bottom:1px solid var(--p-surface-200,#eee)"
          >
            {{ item }}
          </div>
        </template>
      </CilVirtualScroller>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    itemSize: 50,
    scrollHeight: '300px'
  },
  render: args => ({
    components: {
      CilVirtualScroller
    },
    setup() {
      const {
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const statuses = computed(() => tm('statuses') as string[]);
      const items = computed(() => Array.from({
        length: 1000
      }, (_, i) => {
        const num = String(i + 1).padStart(4, '0');
        return \`ORC-2026-\${num} — \${statuses.value[i % statuses.value.length]}\`;
      }));
      return {
        items,
        args
      };
    },
    template: \`
      <CilVirtualScroller :items="items" :itemSize="args.itemSize" :scrollHeight="args.scrollHeight" style="width:100%">
        <template #item="{ item, options }">
          <div
            style="height:50px;display:flex;align-items:center;padding:0 16px;border-bottom:1px solid var(--p-surface-200,#eee)"
          >
            {{ item }}
          </div>
        </template>
      </CilVirtualScroller>
    \`
  })
}`,...e.parameters?.docs?.source}}};const y=["Default"];export{e as Default,y as __namedExportsOrder,x as default};
