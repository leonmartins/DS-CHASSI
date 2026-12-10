import{u as i,r as p}from"./iframe-f2lP7eFx.js";import{_ as o}from"./CilPopover-Cymv-vV1.js";import"./preload-helper-PPVm8Dsz.js";import"./index-EmzAx6SE.js";import"./index-f0-MOWs7.js";import"./index-KP84dxIY.js";import"./index-_zjkA5LJ.js";import"./index-DkqCTD3N.js";const r={"pt-BR":{btn:"Ver detalhes do veículo",placa:"Placa",chassi:"Chassi",seguradora:"Seguradora",apolice:"Apólice"},en:{btn:"View vehicle details",placa:"Plate",chassi:"Chassis",seguradora:"Insurer",apolice:"Policy"},"es-MX":{btn:"Ver detalles del vehículo",placa:"Placa",chassi:"Chasis",seguradora:"Aseguradora",apolice:"Póliza"}},x={title:"Ui/Overlay/Popover",component:o,tags:["autodocs"]},e={render:()=>({components:{CilPopover:o},setup(){const{t:a}=i({useScope:"local",messages:r}),t=p();return{t:a,popover:t,toggle:s=>t.value?.toggle(s)}},template:`
      <div style="padding:16px">
        <button @click="toggle" style="padding:8px 16px;cursor:pointer;border-radius:4px">{{ t('btn') }}</button>
        <CilPopover ref="popover">
          <div style="padding:12px;min-width:200px">
            <div style="font-size:13px;font-weight:600;margin-bottom:8px">Honda Civic 2023</div>
            <div style="font-size:12px;display:flex;flex-direction:column;gap:4px">
              <div><span style="opacity:.6">{{ t('placa') }}:</span> BRA-2J19</div>
              <div><span style="opacity:.6">{{ t('chassi') }}:</span> 9BWZZZ377VT004251</div>
              <div><span style="opacity:.6">{{ t('seguradora') }}:</span> Mapfre</div>
              <div><span style="opacity:.6">{{ t('apolice') }}:</span> AP-2026-98421</div>
            </div>
          </div>
        </CilPopover>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilPopover
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const popover = ref();
      const toggle = (e: MouseEvent) => popover.value?.toggle(e);
      return {
        t,
        popover,
        toggle
      };
    },
    template: \`
      <div style="padding:16px">
        <button @click="toggle" style="padding:8px 16px;cursor:pointer;border-radius:4px">{{ t('btn') }}</button>
        <CilPopover ref="popover">
          <div style="padding:12px;min-width:200px">
            <div style="font-size:13px;font-weight:600;margin-bottom:8px">Honda Civic 2023</div>
            <div style="font-size:12px;display:flex;flex-direction:column;gap:4px">
              <div><span style="opacity:.6">{{ t('placa') }}:</span> BRA-2J19</div>
              <div><span style="opacity:.6">{{ t('chassi') }}:</span> 9BWZZZ377VT004251</div>
              <div><span style="opacity:.6">{{ t('seguradora') }}:</span> Mapfre</div>
              <div><span style="opacity:.6">{{ t('apolice') }}:</span> AP-2026-98421</div>
            </div>
          </div>
        </CilPopover>
      </div>
    \`
  })
}`,...e.parameters?.docs?.source}}};const f=["Default"];export{e as Default,f as __namedExportsOrder,x as default};
