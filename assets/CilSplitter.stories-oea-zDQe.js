import{H as u,o as c,a as S,e as g,m as v,u as p,c as m}from"./iframe-f2lP7eFx.js";import{s as x}from"./index-DkqCTD3N.js";import{_ as i}from"./CilSplitter-BgLgFuDQ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-ZhWAdK_X.js";var y={root:function(e){var s=e.instance;return["p-splitterpanel",{"p-splitterpanel-nested":s.isNested}]}},h=u.extend({name:"splitterpanel",classes:y}),f={name:"BaseSplitterPanel",extends:x,props:{size:{type:Number,default:null},minSize:{type:Number,default:null}},style:h,provide:function(){return{$pcSplitterPanel:this,$parentInstance:this}}},a={name:"SplitterPanel",extends:f,inheritAttrs:!1,data:function(){return{nestedState:null}},computed:{isNested:function(){var e=this;return this.$slots.default().some(function(s){return e.nestedState=s.type.name==="Splitter"?!0:null,e.nestedState})},getPTOptions:function(){return{context:{nested:this.isNested}}}}};function b(t,e,s,P,R,d){return c(),S("div",v({ref:"container",class:t.cx("root")},t.ptmi("root",d.getPTOptions)),[g(t.$slots,"default")],16)}a.render=b;const n={"pt-BR":{hSidebarTitle:"Sinistros",lblVeiculo:"Veículo",lblStatus:"Status",lblOficina:"Oficina",lblSeguradora:"Seguradora",statusActive:"Em Regulação",vFilterTitle:"Filtro de Orçamentos",vResultsTitle:"Resultados",vRecords:"registros",colNumero:"Número",colVeiculo:"Veículo",colValor:"Valor",colStatus:"Status",rows:[{numero:"ORC-2026-0101",veiculo:"Honda Civic 2023",valor:"R$ 4.579",status:"Aprovado"},{numero:"ORC-2026-0102",veiculo:"Toyota Corolla 2022",valor:"R$ 2.890",status:"Pendente"},{numero:"ORC-2026-0103",veiculo:"Fiat Strada 2024",valor:"R$ 1.760",status:"Aprovado"},{numero:"ORC-2026-0104",veiculo:"VW Polo 2023",valor:"R$ 3.120",status:"Pendente"},{numero:"ORC-2026-0105",veiculo:"Chevrolet Onix 2022",valor:"R$ 980",status:"Aprovado"}],tpNav:"Navegação",tpNavSub:"Orçamentos / Sinistros",tpDetails:"Detalhes",tpDetailsSub:"Sinistro SIN-2026-0042",tpActions:"Ações",tpActionsSub:"Editar / Exportar PDF"},en:{hSidebarTitle:"Claims",lblVeiculo:"Vehicle",lblStatus:"Status",lblOficina:"Workshop",lblSeguradora:"Insurer",statusActive:"Under Review",vFilterTitle:"Quote Filter",vResultsTitle:"Results",vRecords:"records",colNumero:"Number",colVeiculo:"Vehicle",colValor:"Amount",colStatus:"Status",rows:[{numero:"ORC-2026-0101",veiculo:"Honda Civic 2023",valor:"R$ 4,579",status:"Approved"},{numero:"ORC-2026-0102",veiculo:"Toyota Corolla 2022",valor:"R$ 2,890",status:"Pending"},{numero:"ORC-2026-0103",veiculo:"Fiat Strada 2024",valor:"R$ 1,760",status:"Approved"},{numero:"ORC-2026-0104",veiculo:"VW Polo 2023",valor:"R$ 3,120",status:"Pending"},{numero:"ORC-2026-0105",veiculo:"Chevrolet Onix 2022",valor:"R$ 980",status:"Approved"}],tpNav:"Navigation",tpNavSub:"Quotes / Claims",tpDetails:"Details",tpDetailsSub:"Claim SIN-2026-0042",tpActions:"Actions",tpActionsSub:"Edit / Export PDF"},"es-MX":{hSidebarTitle:"Siniestros",lblVeiculo:"Vehículo",lblStatus:"Estado",lblOficina:"Taller",lblSeguradora:"Aseguradora",statusActive:"En Regulación",vFilterTitle:"Filtro de Presupuestos",vResultsTitle:"Resultados",vRecords:"registros",colNumero:"Número",colVeiculo:"Vehículo",colValor:"Importe",colStatus:"Estado",rows:[{numero:"ORC-2026-0101",veiculo:"Honda Civic 2023",valor:"R$ 4.579",status:"Aprobado"},{numero:"ORC-2026-0102",veiculo:"Toyota Corolla 2022",valor:"R$ 2.890",status:"Pendiente"},{numero:"ORC-2026-0103",veiculo:"Fiat Strada 2024",valor:"R$ 1.760",status:"Aprobado"},{numero:"ORC-2026-0104",veiculo:"VW Polo 2023",valor:"R$ 3.120",status:"Pendiente"},{numero:"ORC-2026-0105",veiculo:"Chevrolet Onix 2022",valor:"R$ 980",status:"Aprobado"}],tpNav:"Navegación",tpNavSub:"Presupuestos / Siniestros",tpDetails:"Detalles",tpDetailsSub:"Siniestro SIN-2026-0042",tpActions:"Acciones",tpActionsSub:"Editar / Exportar PDF"}},O={title:"Ui/Splitter",component:i,tags:["autodocs"],argTypes:{layout:{control:"select",options:["horizontal","vertical"]}}},o={render:()=>({components:{CilSplitter:i,SplitterPanel:a},setup(){const{t}=p({useScope:"local",messages:n});return{t,sinistros:["SIN-2026-0042","SIN-2026-0051","SIN-2026-0063","SIN-2026-0078","SIN-2026-0085"]}},template:`
      <CilSplitter style="height:280px">
        <SplitterPanel :size="30" style="padding:16px;overflow:auto">
          <h4 style="margin:0 0 12px;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;opacity:.6">{{ t('hSidebarTitle') }}</h4>
          <div v-for="s in sinistros" :key="s" style="padding:6px 8px;border-radius:4px;font-size:13px;cursor:pointer">{{ s }}</div>
        </SplitterPanel>
        <SplitterPanel :size="70" style="padding:16px;overflow:auto">
          <h4 style="margin:0 0 8px;font-size:14px;font-weight:600">SIN-2026-0042</h4>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13px">
            <div><span style="opacity:.6">{{ t('lblVeiculo') }}</span><br/><strong>Honda Civic 2023</strong></div>
            <div><span style="opacity:.6">{{ t('lblStatus') }}</span><br/><strong style="color:#22c55e">{{ t('statusActive') }}</strong></div>
            <div><span style="opacity:.6">{{ t('lblOficina') }}</span><br/><strong>AutoTech Reparos</strong></div>
            <div><span style="opacity:.6">{{ t('lblSeguradora') }}</span><br/><strong>Mapfre</strong></div>
          </div>
        </SplitterPanel>
      </CilSplitter>
    `})},l={render:()=>({components:{CilSplitter:i,SplitterPanel:a},setup(){const{t,tm:e}=p({useScope:"local",messages:n}),s=m(()=>e("rows"));return{t,rows:s}},template:`
      <CilSplitter layout="vertical" style="height:360px">
        <SplitterPanel :size="40" style="padding:16px">
          <h4 style="margin:0 0 8px;font-size:14px;font-weight:600">{{ t('vFilterTitle') }}</h4>
          <pre style="margin:0;font-size:13px;font-family:monospace;line-height:1.6">SELECT numero, veiculo, valor, status
FROM orcamentos
WHERE seguradora = 'Mapfre'
  AND status IN ('aprovado', 'pendente')
ORDER BY data_criacao DESC;</pre>
        </SplitterPanel>
        <SplitterPanel :size="60" style="padding:16px;overflow:auto">
          <h4 style="margin:0 0 8px;font-size:14px;font-weight:600">{{ t('vResultsTitle') }} — {{ rows.length }} {{ t('vRecords') }}</h4>
          <table style="width:100%;font-size:13px;border-collapse:collapse">
            <thead>
              <tr style="border-bottom:2px solid var(--p-surface-200,#eee)">
                <th style="text-align:left;padding:4px 8px">{{ t('colNumero') }}</th>
                <th style="text-align:left;padding:4px 8px">{{ t('colVeiculo') }}</th>
                <th style="text-align:left;padding:4px 8px">{{ t('colValor') }}</th>
                <th style="text-align:left;padding:4px 8px">{{ t('colStatus') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in rows" :key="r.numero" style="border-bottom:1px solid var(--p-surface-100,#f5f5f5)">
                <td style="padding:6px 8px">{{ r.numero }}</td>
                <td style="padding:6px 8px;opacity:.7">{{ r.veiculo }}</td>
                <td style="padding:6px 8px">{{ r.valor }}</td>
                <td style="padding:6px 8px">{{ r.status }}</td>
              </tr>
            </tbody>
          </table>
        </SplitterPanel>
      </CilSplitter>
    `})},r={render:()=>({components:{CilSplitter:i,SplitterPanel:a},setup(){const{t}=p({useScope:"local",messages:n});return{t}},template:`
      <CilSplitter style="height:200px">
        <SplitterPanel :size="25" style="padding:16px">
          <h4 style="margin:0 0 8px;font-size:13px;font-weight:600">{{ t('tpNav') }}</h4>
          <p style="margin:0;font-size:13px;opacity:.7">{{ t('tpNavSub') }}</p>
        </SplitterPanel>
        <SplitterPanel :size="50" style="padding:16px">
          <h4 style="margin:0 0 8px;font-size:13px;font-weight:600">{{ t('tpDetails') }}</h4>
          <p style="margin:0;font-size:13px;opacity:.7">{{ t('tpDetailsSub') }}</p>
        </SplitterPanel>
        <SplitterPanel :size="25" style="padding:16px">
          <h4 style="margin:0 0 8px;font-size:13px;font-weight:600">{{ t('tpActions') }}</h4>
          <p style="margin:0;font-size:13px;opacity:.7">{{ t('tpActionsSub') }}</p>
        </SplitterPanel>
      </CilSplitter>
    `})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSplitter,
      SplitterPanel
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        t,
        sinistros: ['SIN-2026-0042', 'SIN-2026-0051', 'SIN-2026-0063', 'SIN-2026-0078', 'SIN-2026-0085']
      };
    },
    template: \`
      <CilSplitter style="height:280px">
        <SplitterPanel :size="30" style="padding:16px;overflow:auto">
          <h4 style="margin:0 0 12px;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;opacity:.6">{{ t('hSidebarTitle') }}</h4>
          <div v-for="s in sinistros" :key="s" style="padding:6px 8px;border-radius:4px;font-size:13px;cursor:pointer">{{ s }}</div>
        </SplitterPanel>
        <SplitterPanel :size="70" style="padding:16px;overflow:auto">
          <h4 style="margin:0 0 8px;font-size:14px;font-weight:600">SIN-2026-0042</h4>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13px">
            <div><span style="opacity:.6">{{ t('lblVeiculo') }}</span><br/><strong>Honda Civic 2023</strong></div>
            <div><span style="opacity:.6">{{ t('lblStatus') }}</span><br/><strong style="color:#22c55e">{{ t('statusActive') }}</strong></div>
            <div><span style="opacity:.6">{{ t('lblOficina') }}</span><br/><strong>AutoTech Reparos</strong></div>
            <div><span style="opacity:.6">{{ t('lblSeguradora') }}</span><br/><strong>Mapfre</strong></div>
          </div>
        </SplitterPanel>
      </CilSplitter>
    \`
  })
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSplitter,
      SplitterPanel
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const rows = computed(() => tm('rows') as Row[]);
      return {
        t,
        rows
      };
    },
    template: \`
      <CilSplitter layout="vertical" style="height:360px">
        <SplitterPanel :size="40" style="padding:16px">
          <h4 style="margin:0 0 8px;font-size:14px;font-weight:600">{{ t('vFilterTitle') }}</h4>
          <pre style="margin:0;font-size:13px;font-family:monospace;line-height:1.6">SELECT numero, veiculo, valor, status
FROM orcamentos
WHERE seguradora = 'Mapfre'
  AND status IN ('aprovado', 'pendente')
ORDER BY data_criacao DESC;</pre>
        </SplitterPanel>
        <SplitterPanel :size="60" style="padding:16px;overflow:auto">
          <h4 style="margin:0 0 8px;font-size:14px;font-weight:600">{{ t('vResultsTitle') }} — {{ rows.length }} {{ t('vRecords') }}</h4>
          <table style="width:100%;font-size:13px;border-collapse:collapse">
            <thead>
              <tr style="border-bottom:2px solid var(--p-surface-200,#eee)">
                <th style="text-align:left;padding:4px 8px">{{ t('colNumero') }}</th>
                <th style="text-align:left;padding:4px 8px">{{ t('colVeiculo') }}</th>
                <th style="text-align:left;padding:4px 8px">{{ t('colValor') }}</th>
                <th style="text-align:left;padding:4px 8px">{{ t('colStatus') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in rows" :key="r.numero" style="border-bottom:1px solid var(--p-surface-100,#f5f5f5)">
                <td style="padding:6px 8px">{{ r.numero }}</td>
                <td style="padding:6px 8px;opacity:.7">{{ r.veiculo }}</td>
                <td style="padding:6px 8px">{{ r.valor }}</td>
                <td style="padding:6px 8px">{{ r.status }}</td>
              </tr>
            </tbody>
          </table>
        </SplitterPanel>
      </CilSplitter>
    \`
  })
}`,...l.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSplitter,
      SplitterPanel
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
      <CilSplitter style="height:200px">
        <SplitterPanel :size="25" style="padding:16px">
          <h4 style="margin:0 0 8px;font-size:13px;font-weight:600">{{ t('tpNav') }}</h4>
          <p style="margin:0;font-size:13px;opacity:.7">{{ t('tpNavSub') }}</p>
        </SplitterPanel>
        <SplitterPanel :size="50" style="padding:16px">
          <h4 style="margin:0 0 8px;font-size:13px;font-weight:600">{{ t('tpDetails') }}</h4>
          <p style="margin:0;font-size:13px;opacity:.7">{{ t('tpDetailsSub') }}</p>
        </SplitterPanel>
        <SplitterPanel :size="25" style="padding:16px">
          <h4 style="margin:0 0 8px;font-size:13px;font-weight:600">{{ t('tpActions') }}</h4>
          <p style="margin:0;font-size:13px;opacity:.7">{{ t('tpActionsSub') }}</p>
        </SplitterPanel>
      </CilSplitter>
    \`
  })
}`,...r.parameters?.docs?.source}}};const E=["Horizontal","Vertical","ThreePanels"];export{o as Horizontal,r as ThreePanels,l as Vertical,E as __namedExportsOrder,O as default};
