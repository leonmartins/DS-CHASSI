import{u as o}from"./iframe-f2lP7eFx.js";import{_ as t}from"./CilImageCompare-CkIsinC4.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";const r={"pt-BR":{caption:"Vistoria SIN-2026-0042 — Honda Civic 2023 | Arraste para comparar antes e depois do reparo.",before:"Antes da Vistoria",after:"Após o Reparo",altBefore:"Antes do reparo",altAfter:"Após o reparo"},en:{caption:"Inspection SIN-2026-0042 — Honda Civic 2023 | Drag to compare before and after repair.",before:"Before Inspection",after:"After Repair",altBefore:"Before repair",altAfter:"After repair"},"es-MX":{caption:"Inspección SIN-2026-0042 — Honda Civic 2023 | Arrastre para comparar antes y después de la reparación.",before:"Antes de la Inspección",after:"Después de la Reparación",altBefore:"Antes de la reparación",altAfter:"Después de la reparación"}},n={title:"Ui/Media/ImageCompare",component:t,tags:["autodocs"]},e={render:()=>({components:{CilImageCompare:t},setup(){const{t:a}=o({useScope:"local",messages:r});return{t:a}},template:`
      <div>
        <p style="font-size:13px;color:var(--p-text-muted-color,#888);margin-bottom:12px">
          {{ t('caption') }}
        </p>
        <CilImageCompare style="width:100%">
          <template #start>
            <div style="position:relative;width:100%">
              <img src="https://picsum.photos/seed/damage-before/900/400" :alt="t('altBefore')" style="width:100%;height:360px;object-fit:cover;display:block" />
              <span style="position:absolute;top:12px;left:12px;background:rgba(0,0,0,.65);color:#fff;font-size:13px;padding:4px 10px;border-radius:4px">{{ t('before') }}</span>
            </div>
          </template>
          <template #end>
            <div style="position:relative;width:100%">
              <img src="https://picsum.photos/seed/damage-after/900/400" :alt="t('altAfter')" style="width:100%;height:360px;object-fit:cover;display:block" />
              <span style="position:absolute;top:12px;right:12px;background:rgba(22,163,74,.85);color:#fff;font-size:13px;padding:4px 10px;border-radius:4px">{{ t('after') }}</span>
            </div>
          </template>
        </CilImageCompare>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilImageCompare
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
      <div>
        <p style="font-size:13px;color:var(--p-text-muted-color,#888);margin-bottom:12px">
          {{ t('caption') }}
        </p>
        <CilImageCompare style="width:100%">
          <template #start>
            <div style="position:relative;width:100%">
              <img src="https://picsum.photos/seed/damage-before/900/400" :alt="t('altBefore')" style="width:100%;height:360px;object-fit:cover;display:block" />
              <span style="position:absolute;top:12px;left:12px;background:rgba(0,0,0,.65);color:#fff;font-size:13px;padding:4px 10px;border-radius:4px">{{ t('before') }}</span>
            </div>
          </template>
          <template #end>
            <div style="position:relative;width:100%">
              <img src="https://picsum.photos/seed/damage-after/900/400" :alt="t('altAfter')" style="width:100%;height:360px;object-fit:cover;display:block" />
              <span style="position:absolute;top:12px;right:12px;background:rgba(22,163,74,.85);color:#fff;font-size:13px;padding:4px 10px;border-radius:4px">{{ t('after') }}</span>
            </div>
          </template>
        </CilImageCompare>
      </div>
    \`
  })
}`,...e.parameters?.docs?.source}}};const d=["Default"];export{e as Default,d as __namedExportsOrder,n as default};
