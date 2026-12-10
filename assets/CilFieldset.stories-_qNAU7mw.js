import{u as a}from"./iframe-f2lP7eFx.js";import{_ as o}from"./CilFieldset-B5sWJ3XD.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DD5KAia4.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-C1XGKf4F.js";import"./index-_zjkA5LJ.js";import"./index-ZhWAdK_X.js";const r={"pt-BR":{legendVehicle:"Dados do Veículo",legendOwner:"Dados do Segurado",legendClaim:"Informações do Sinistro",legendDanger:"Zona de Risco",lblPlaca:"Placa",lblModelo:"Modelo",lblAno:"Ano de Fabricação",lblSeguradora:"Seguradora",lblChassi:"Número do Chassi",lblNome:"Nome Completo",lblCpf:"CPF",lblTipo:"Tipo do Sinistro",lblData:"Data da Ocorrência",dangerText:"Ações irreversíveis. Prossiga com cautela.",cancelClaim:"Cancelar Sinistro"},en:{legendVehicle:"Vehicle Data",legendOwner:"Insured Data",legendClaim:"Claim Information",legendDanger:"Danger Zone",lblPlaca:"Plate",lblModelo:"Model",lblAno:"Year of Manufacture",lblSeguradora:"Insurer",lblChassi:"Chassis Number",lblNome:"Full Name",lblCpf:"Tax ID",lblTipo:"Claim Type",lblData:"Event Date",dangerText:"Irreversible actions. Proceed with caution.",cancelClaim:"Cancel Claim"},"es-MX":{legendVehicle:"Datos del Vehículo",legendOwner:"Datos del Asegurado",legendClaim:"Información del Siniestro",legendDanger:"Zona de Riesgo",lblPlaca:"Placa",lblModelo:"Modelo",lblAno:"Año de Fabricación",lblSeguradora:"Aseguradora",lblChassi:"Número de Chasis",lblNome:"Nombre Completo",lblCpf:"RFC / CURP",lblTipo:"Tipo de Siniestro",lblData:"Fecha del Incidente",dangerText:"Acciones irreversibles. Proceda con cautela.",cancelClaim:"Cancelar Siniestro"}},m={title:"Layout/Fieldset",component:o,tags:["autodocs"],argTypes:{legend:{control:"text"},toggleable:{control:"boolean"},collapsed:{control:"boolean"}}},e={args:{toggleable:!1},render:t=>({components:{CilFieldset:o},setup(){const{t:i}=a({useScope:"local",messages:r});return{args:t,t:i}},template:`
      <CilFieldset v-bind="args" :legend="t('legendVehicle')">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
          <div>
            <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblPlaca') }}</label>
            <input type="text" value="BRA-2J19" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblModelo') }}</label>
            <input type="text" value="Honda Civic 2023" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblAno') }}</label>
            <input type="number" value="2023" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblSeguradora') }}</label>
            <input type="text" value="Mapfre" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
          </div>
          <div style="grid-column:span 2">
            <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblChassi') }}</label>
            <input type="text" value="9BWZZZ377VT004251" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
          </div>
        </div>
      </CilFieldset>
    `})},l={args:{toggleable:!0},render:t=>({components:{CilFieldset:o},setup(){const{t:i}=a({useScope:"local",messages:r});return{args:t,t:i}},template:`
      <div style="display:flex;flex-direction:column;gap:16px">
        <CilFieldset :legend="t('legendOwner')">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
            <div>
              <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblNome') }}</label>
              <input type="text" value="Carlos Eduardo Lima" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblCpf') }}</label>
              <input type="text" value="123.456.789-00" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
            </div>
          </div>
        </CilFieldset>
        <CilFieldset :legend="t('legendClaim')" :toggleable="true">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
            <div>
              <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblTipo') }}</label>
              <input type="text" value="Colisão" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblData') }}</label>
              <input type="text" value="05/06/2026" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
            </div>
          </div>
        </CilFieldset>
        <CilFieldset :legend="t('legendDanger')" :toggleable="true" :collapsed="true">
          <p style="margin:0 0 8px;line-height:1.7;font-size:14px;color:var(--p-red-500,#f44336)">{{ t('dangerText') }}</p>
          <button style="padding:8px 16px;background:#f44336;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px">{{ t('cancelClaim') }}</button>
        </CilFieldset>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    toggleable: false
  },
  render: args => ({
    components: {
      CilFieldset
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
      <CilFieldset v-bind="args" :legend="t('legendVehicle')">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
          <div>
            <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblPlaca') }}</label>
            <input type="text" value="BRA-2J19" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblModelo') }}</label>
            <input type="text" value="Honda Civic 2023" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblAno') }}</label>
            <input type="number" value="2023" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblSeguradora') }}</label>
            <input type="text" value="Mapfre" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
          </div>
          <div style="grid-column:span 2">
            <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblChassi') }}</label>
            <input type="text" value="9BWZZZ377VT004251" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
          </div>
        </div>
      </CilFieldset>
    \`
  })
}`,...e.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    toggleable: true
  },
  render: args => ({
    components: {
      CilFieldset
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
      <div style="display:flex;flex-direction:column;gap:16px">
        <CilFieldset :legend="t('legendOwner')">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
            <div>
              <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblNome') }}</label>
              <input type="text" value="Carlos Eduardo Lima" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblCpf') }}</label>
              <input type="text" value="123.456.789-00" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
            </div>
          </div>
        </CilFieldset>
        <CilFieldset :legend="t('legendClaim')" :toggleable="true">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
            <div>
              <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblTipo') }}</label>
              <input type="text" value="Colisão" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px">{{ t('lblData') }}</label>
              <input type="text" value="05/06/2026" style="width:100%;padding:8px 12px;border:1px solid var(--p-surface-300,#ccc);border-radius:6px;font-size:14px;box-sizing:border-box" />
            </div>
          </div>
        </CilFieldset>
        <CilFieldset :legend="t('legendDanger')" :toggleable="true" :collapsed="true">
          <p style="margin:0 0 8px;line-height:1.7;font-size:14px;color:var(--p-red-500,#f44336)">{{ t('dangerText') }}</p>
          <button style="padding:8px 16px;background:#f44336;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px">{{ t('cancelClaim') }}</button>
        </CilFieldset>
      </div>
    \`
  })
}`,...l.parameters?.docs?.source}}};const f=["Default","Toggleable"];export{e as Default,l as Toggleable,f as __namedExportsOrder,m as default};
