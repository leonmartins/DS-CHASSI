import{u as a,c as i}from"./iframe-f2lP7eFx.js";import{_ as e}from"./CilScrollTop-DtERL9NB.js";import"./preload-helper-PPVm8Dsz.js";import"./index-muHaXUzt.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-_mCFngl7.js";import"./index-vqMxGldH.js";import"./index-Bs9xJw4-.js";import"./index-ZhWAdK_X.js";import"./index-_zjkA5LJ.js";const p={"pt-BR":{statuses:["Aprovado","Pendente","Em Regulação","Recusado"]},en:{statuses:["Approved","Pending","Under Review","Declined"]},"es-MX":{statuses:["Aprobado","Pendiente","En Regulación","Rechazado"]}},x={title:"Ui/DataDisplay/ScrollTop",component:e,tags:["autodocs"],argTypes:{target:{control:"select",options:["window","parent"]},threshold:{control:"number"},behavior:{control:"select",options:["auto","smooth"]},icon:{control:"text"}}},t={args:{target:"parent",threshold:100,behavior:"smooth"},render:o=>({components:{CilScrollTop:e},setup(){const{tm:s}=a({useScope:"local",messages:p}),r=i(()=>s("statuses"));return{args:o,statuses:r}},template:`
      <div style="position:relative;height:300px;overflow-y:auto;border:1px solid var(--p-surface-200,#eee);border-radius:8px">
        <div v-for="i in 50" :key="i" style="padding:12px;border-bottom:1px solid var(--p-surface-100,#f5f5f5);font-size:13px">
          <span style="font-weight:500">ORC-2026-{{ String(i).padStart(4, '0') }}</span>
          <span style="margin-left:8px;opacity:.6">{{ statuses[(i - 1) % 4] }}</span>
        </div>
        <CilScrollTop v-bind="args" />
      </div>
    `})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    target: 'parent',
    threshold: 100,
    behavior: 'smooth'
  },
  render: args => ({
    components: {
      CilScrollTop
    },
    setup() {
      const {
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const statuses = computed(() => tm('statuses') as string[]);
      return {
        args,
        statuses
      };
    },
    template: \`
      <div style="position:relative;height:300px;overflow-y:auto;border:1px solid var(--p-surface-200,#eee);border-radius:8px">
        <div v-for="i in 50" :key="i" style="padding:12px;border-bottom:1px solid var(--p-surface-100,#f5f5f5);font-size:13px">
          <span style="font-weight:500">ORC-2026-{{ String(i).padStart(4, '0') }}</span>
          <span style="margin-left:8px;opacity:.6">{{ statuses[(i - 1) % 4] }}</span>
        </div>
        <CilScrollTop v-bind="args" />
      </div>
    \`
  })
}`,...t.parameters?.docs?.source}}};const y=["Default"];export{t as Default,y as __namedExportsOrder,x as default};
