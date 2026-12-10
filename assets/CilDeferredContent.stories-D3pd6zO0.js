import{u as t}from"./iframe-f2lP7eFx.js";import{_ as o}from"./CilDeferredContent-VRZnnbSS.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";const i={"pt-BR":{scrollHint:"Role para baixo para ativar a renderização diferida:",spacer:"↑ Espaçador — Role para baixo",loaded:"Sinistros carregados!",loadedDesc:"Os dados do sinistro foram carregados assim que o componente entrou na área visível.",catalog:"Catálogo de Oficinas Parceiras",catalogHint:"As oficinas abaixo são carregadas sob demanda — role para visualizar:",scrollDown:"Role para baixo",workshop:"Oficina Parceira"},en:{scrollHint:"Scroll down to trigger deferred rendering:",spacer:"↑ Spacer — Scroll me down",loaded:"Claims loaded!",loadedDesc:"The claim data was loaded as soon as the component entered the visible area.",catalog:"Partner Workshop Catalog",catalogHint:"The workshops below are loaded on demand — scroll to view:",scrollDown:"Scroll down",workshop:"Partner Workshop"},"es-MX":{scrollHint:"Desplázate hacia abajo para activar la renderización diferida:",spacer:"↑ Espaciador — Desplázame",loaded:"¡Siniestros cargados!",loadedDesc:"Los datos del siniestro se cargaron en cuanto el componente entró en el área visible.",catalog:"Catálogo de Talleres Asociados",catalogHint:"Los talleres a continuación se cargan bajo demanda — desplázate para ver:",scrollDown:"Desplázate",workshop:"Taller Asociado"}},l={title:"Layout/DeferredContent",component:o,tags:["autodocs"],parameters:{docs:{description:{component:"CilDeferredContent delays rendering of its slot content until the component is scrolled into view. Use it to defer expensive rendering of images, charts, or lists until they become visible in the viewport."}}}},e={render:()=>({components:{CilDeferredContent:o},setup(){const{t:a}=t({useScope:"local",messages:i});return{t:a}},template:`
      <div style="height:300px;overflow-y:auto;border:1px solid var(--p-surface-200,#eee);border-radius:8px;padding:16px">
        <p style="margin:0 0 16px;font-size:14px;opacity:.6">{{ t('scrollHint') }}</p>
        <div style="height:250px;display:flex;align-items:center;justify-content:center;background:var(--p-surface-50,#fafafa);border-radius:8px;margin-bottom:16px">
          {{ t('spacer') }}
        </div>
        <CilDeferredContent>
          <div style="padding:20px;background:var(--p-primary-50,#e8f4fd);border:1px solid var(--p-primary-200,#90caf9);border-radius:8px;text-align:center">
            <div style="font-size:28px;margin-bottom:8px;color:var(--p-green-600,#16a34a)">&#10003;</div>
            <p style="margin:0;font-weight:600">{{ t('loaded') }}</p>
            <p style="margin:4px 0 0;font-size:13px;opacity:.7">{{ t('loadedDesc') }}</p>
          </div>
        </CilDeferredContent>
      </div>
    `})},r={render:()=>({components:{CilDeferredContent:o},setup(){const{t:a}=t({useScope:"local",messages:i});return{t:a}},template:`
      <div style="height:320px;overflow-y:auto;border:1px solid var(--p-surface-200,#eee);border-radius:8px;padding:16px">
        <p style="margin:0 0 16px;font-size:14px;font-weight:600">{{ t('catalog') }}</p>
        <p style="margin:0 0 8px;font-size:13px;opacity:.6">{{ t('catalogHint') }}</p>
        <div style="height:180px;background:var(--p-surface-50,#fafafa);border-radius:8px;margin-bottom:16px;display:flex;align-items:center;justify-content:center;opacity:.5;font-size:13px">
          {{ t('scrollDown') }}
        </div>
        <CilDeferredContent>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
            <div v-for="i in 6" :key="i" style="border-radius:8px;overflow:hidden;border:1px solid var(--p-surface-200,#eee)">
              <img :src="'https://picsum.photos/seed/garage' + i + '/200/120'" style="width:100%;display:block" :alt="t('workshop') + ' ' + i" />
              <div style="padding:8px;font-size:13px;font-weight:500">{{ t('workshop') }} {{ i }}</div>
            </div>
          </div>
        </CilDeferredContent>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilDeferredContent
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
      <div style="height:300px;overflow-y:auto;border:1px solid var(--p-surface-200,#eee);border-radius:8px;padding:16px">
        <p style="margin:0 0 16px;font-size:14px;opacity:.6">{{ t('scrollHint') }}</p>
        <div style="height:250px;display:flex;align-items:center;justify-content:center;background:var(--p-surface-50,#fafafa);border-radius:8px;margin-bottom:16px">
          {{ t('spacer') }}
        </div>
        <CilDeferredContent>
          <div style="padding:20px;background:var(--p-primary-50,#e8f4fd);border:1px solid var(--p-primary-200,#90caf9);border-radius:8px;text-align:center">
            <div style="font-size:28px;margin-bottom:8px;color:var(--p-green-600,#16a34a)">&#10003;</div>
            <p style="margin:0;font-weight:600">{{ t('loaded') }}</p>
            <p style="margin:4px 0 0;font-size:13px;opacity:.7">{{ t('loadedDesc') }}</p>
          </div>
        </CilDeferredContent>
      </div>
    \`
  })
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilDeferredContent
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
      <div style="height:320px;overflow-y:auto;border:1px solid var(--p-surface-200,#eee);border-radius:8px;padding:16px">
        <p style="margin:0 0 16px;font-size:14px;font-weight:600">{{ t('catalog') }}</p>
        <p style="margin:0 0 8px;font-size:13px;opacity:.6">{{ t('catalogHint') }}</p>
        <div style="height:180px;background:var(--p-surface-50,#fafafa);border-radius:8px;margin-bottom:16px;display:flex;align-items:center;justify-content:center;opacity:.5;font-size:13px">
          {{ t('scrollDown') }}
        </div>
        <CilDeferredContent>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
            <div v-for="i in 6" :key="i" style="border-radius:8px;overflow:hidden;border:1px solid var(--p-surface-200,#eee)">
              <img :src="'https://picsum.photos/seed/garage' + i + '/200/120'" style="width:100%;display:block" :alt="t('workshop') + ' ' + i" />
              <div style="padding:8px;font-size:13px;font-weight:500">{{ t('workshop') }} {{ i }}</div>
            </div>
          </div>
        </CilDeferredContent>
      </div>
    \`
  })
}`,...r.parameters?.docs?.source}}};const c=["Default","LazyImages"];export{e as Default,r as LazyImages,c as __namedExportsOrder,l as default};
