import{u as s,r as c}from"./iframe-f2lP7eFx.js";import{_ as l}from"./CilInplace-g1q6PIjF.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";const r={"pt-BR":{clickEdit:"Clique para editar a placa",clickName:"Clique no nome do vistoriador para editar:",viewPhoto:"Ver laudo fotografico"},en:{clickEdit:"Click to edit the plate",clickName:"Click the inspector name to edit:",viewPhoto:"View photo report"},"es-MX":{clickEdit:"Haga clic para editar la placa",clickName:"Haga clic en el nombre del inspector para editar:",viewPhoto:"Ver informe fotográfico"}},u={title:"Ui/DataDisplay/Inplace",component:l,tags:["autodocs"],argTypes:{active:{control:"boolean"},closable:{control:"boolean"},disabled:{control:"boolean"}}},t={args:{closable:!0},render:e=>({components:{CilInplace:l},setup(){const{t:o}=s({useScope:"local",messages:r});return{args:e,t:o}},template:`
      <CilInplace v-bind="args">
        <template #display>{{ t('clickEdit') }}</template>
        <template #content><input type="text" value="BRA-2J19" style="padding:6px 10px;border:1px solid var(--p-surface-300,#ccc);border-radius:4px;font-size:14px" /></template>
      </CilInplace>
    `})},a={render:()=>({components:{CilInplace:l},setup(){const{t:e}=s({useScope:"local",messages:r}),o=c("Carlos Mendes");return{t:e,name:o}},template:`
      <div>
        <p style="margin:0 0 8px;font-size:12px;opacity:.6">{{ t('clickName') }}</p>
        <CilInplace :closable="true">
          <template #display>
            <span style="font-size:18px;font-weight:600;cursor:pointer;border-bottom:2px dashed var(--p-primary-color,#3b82f6)">{{ name }}</span>
          </template>
          <template #content="{ closeCallback }">
            <input
              v-model="name"
              type="text"
              style="padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:16px;font-weight:600;width:220px"
              @keyup.enter="closeCallback"
              @keyup.escape="closeCallback"
            />
          </template>
        </CilInplace>
      </div>
    `})},p={render:()=>({components:{CilInplace:l},setup(){const{t:e}=s({useScope:"local",messages:r});return{t:e}},template:`
      <CilInplace>
        <template #display>
          <span style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;color:var(--p-primary-color,#3b82f6);font-size:14px">
            🖼️ {{ t('viewPhoto') }}
          </span>
        </template>
        <template #content>
          <img src="https://picsum.photos/seed/inplace/400/220" alt="Preview" style="border-radius:8px;max-width:100%;display:block" />
        </template>
      </CilInplace>
    `})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    closable: true
  },
  render: args => ({
    components: {
      CilInplace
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
      <CilInplace v-bind="args">
        <template #display>{{ t('clickEdit') }}</template>
        <template #content><input type="text" value="BRA-2J19" style="padding:6px 10px;border:1px solid var(--p-surface-300,#ccc);border-radius:4px;font-size:14px" /></template>
      </CilInplace>
    \`
  })
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilInplace
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const name = ref('Carlos Mendes');
      return {
        t,
        name
      };
    },
    template: \`
      <div>
        <p style="margin:0 0 8px;font-size:12px;opacity:.6">{{ t('clickName') }}</p>
        <CilInplace :closable="true">
          <template #display>
            <span style="font-size:18px;font-weight:600;cursor:pointer;border-bottom:2px dashed var(--p-primary-color,#3b82f6)">{{ name }}</span>
          </template>
          <template #content="{ closeCallback }">
            <input
              v-model="name"
              type="text"
              style="padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:16px;font-weight:600;width:220px"
              @keyup.enter="closeCallback"
              @keyup.escape="closeCallback"
            />
          </template>
        </CilInplace>
      </div>
    \`
  })
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilInplace
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        t
      };
    },
    template: \`
      <CilInplace>
        <template #display>
          <span style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;color:var(--p-primary-color,#3b82f6);font-size:14px">
            🖼️ {{ t('viewPhoto') }}
          </span>
        </template>
        <template #content>
          <img src="https://picsum.photos/seed/inplace/400/220" alt="Preview" style="border-radius:8px;max-width:100%;display:block" />
        </template>
      </CilInplace>
    \`
  })
}`,...p.parameters?.docs?.source}}};const x=["Default","EditableText","InlineImage"];export{t as Default,a as EditableText,p as InlineImage,x as __namedExportsOrder,u as default};
