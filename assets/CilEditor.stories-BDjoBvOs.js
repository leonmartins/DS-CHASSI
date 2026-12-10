import{u as a}from"./iframe-f2lP7eFx.js";import{_ as l}from"./CilEditor-lvzjLAEH.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Y8h1YVE-.js";import"./index-DkqCTD3N.js";const s={"pt-BR":{placeholder:"Descreva o laudo técnico do sinistro...",sampleHtml:`
<h2>Laudo Técnico — SIN-2026-0042</h2>
<p>Vistoriador: <strong>Carlos Mendes</strong> | Oficina: <strong>AutoTech Reparos</strong></p>
<h3>Veículo Avaliado</h3>
<ol>
  <li>Honda Civic 2023 — Placa BRA-2J19</li>
  <li>Cor: Prata | Chassi: 9BWZZZ377VT004251</li>
  <li>Quilometragem: 34.500 km</li>
</ol>
<h3>Danos Identificados</h3>
<ul>
  <li>Para-choque dianteiro: substituição necessária — <em>R$ 1.289,00</em></li>
  <li>Farol LED esquerdo: trinca e umidade interna — <em>R$ 890,00</em></li>
  <li>Funilaria lateral esquerda: amassado profundo — <em>R$ 2.400,00</em></li>
</ul>
`},en:{placeholder:"Describe the technical claim report...",sampleHtml:`
<h2>Technical Report — SIN-2026-0042</h2>
<p>Surveyor: <strong>Carlos Mendes</strong> | Workshop: <strong>AutoTech Reparos</strong></p>
<h3>Assessed Vehicle</h3>
<ol>
  <li>Honda Civic 2023 — Plate BRA-2J19</li>
  <li>Color: Silver | Chassis: 9BWZZZ377VT004251</li>
  <li>Mileage: 34,500 km</li>
</ol>
<h3>Identified Damages</h3>
<ul>
  <li>Front bumper: replacement required — <em>R$ 1,289.00</em></li>
  <li>Left LED headlight: crack and internal moisture — <em>R$ 890.00</em></li>
  <li>Left body panel: deep dent — <em>R$ 2,400.00</em></li>
</ul>
`},"es-MX":{placeholder:"Describa el informe técnico del siniestro...",sampleHtml:`
<h2>Informe Técnico — SIN-2026-0042</h2>
<p>Inspector: <strong>Carlos Mendes</strong> | Taller: <strong>AutoTech Reparos</strong></p>
<h3>Vehículo Evaluado</h3>
<ol>
  <li>Honda Civic 2023 — Placa BRA-2J19</li>
  <li>Color: Plata | Chasis: 9BWZZZ377VT004251</li>
  <li>Kilometraje: 34.500 km</li>
</ol>
<h3>Daños Identificados</h3>
<ul>
  <li>Parachoques delantero: sustitución necesaria — <em>R$ 1.289,00</em></li>
  <li>Faro LED izquierdo: grieta y humedad interna — <em>R$ 890,00</em></li>
  <li>Carrocería lateral izquierda: abolladura profunda — <em>R$ 2.400,00</em></li>
</ul>
`}},p={title:"Ui/Form/Editor",component:l,tags:["autodocs"],argTypes:{readonly:{control:"boolean"},placeholder:{control:"text"}}},o={render:()=>({components:{CilEditor:l},setup(){const{t:e}=a({useScope:"local",messages:s});return{t:e}},template:`<CilEditor :placeholder="t('placeholder')" />`})},r={render:()=>({components:{CilEditor:l},setup(){const{t:e}=a({useScope:"local",messages:s});return{t:e}},template:`<CilEditor :modelValue="t('sampleHtml')" />`})},t={render:()=>({components:{CilEditor:l},setup(){const{t:e}=a({useScope:"local",messages:s});return{t:e}},template:`<CilEditor :modelValue="t('sampleHtml')" :readonly="true" />`})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilEditor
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
    template: \`<CilEditor :placeholder="t('placeholder')" />\`
  })
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilEditor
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
    template: \`<CilEditor :modelValue="t('sampleHtml')" />\`
  })
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilEditor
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
    template: \`<CilEditor :modelValue="t('sampleHtml')" :readonly="true" />\`
  })
}`,...t.parameters?.docs?.source}}};const u=["Default","WithContent","ReadOnly"];export{o as Default,t as ReadOnly,r as WithContent,u as __namedExportsOrder,p as default};
