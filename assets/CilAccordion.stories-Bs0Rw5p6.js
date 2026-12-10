import{u as t}from"./iframe-f2lP7eFx.js";import{s as c,a as s,b as l,_ as n}from"./CilAccordion-C-cgNo_Y.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DUl-AhbH.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-muHaXUzt.js";import"./index-BsAK6QYO.js";import"./index-_zjkA5LJ.js";import"./index-ZhWAdK_X.js";const d={"pt-BR":{q1:"O que é um sinistro?",a1:"Um sinistro é um evento coberto pela apólice de seguro — como colisão, roubo, incêndio ou dano por fenômeno natural. Ao registrar um sinistro na plataforma Cilia, a seguradora é notificada automaticamente e um vistoriador é designado.",q2:"Como abrir um sinistro na plataforma?",a2Pre:"Acesse ",a2Nav:"Sinístros › Registrar Sinistro",a2Suf:" e siga as etapas:",a2Steps:["Informe os dados do veículo e da ocorrência.","Anexe o Boletim de Ocorrência (BO) e fotos do dano.","Selecione a oficina credenciada de sua preferência.","Aguarde a designação do vistoriador pela seguradora."],q3:"Quais documentos são necessários?",a3Docs:["CNH do condutor (frente e verso)","Boletim de Ocorrência (BO) ou Declaração de Sinistro","CRLV do veículo","Fotos do dano (mínimo 4 ângulos)","Nota fiscal de peças (quando aplicável)"],q4:"Em quanto tempo recebo o laudo?",a4Pre:"Após a vistoria, o laudo técnico é emitido em até ",a4Em:"2 dias úteis",a4Suf:". Você recebe uma notificação em tempo real no painel e por e-mail assim que o laudo for aprovado pela seguradora.",mVehicle:"Dados do Veículo",mClaim:"Dados do Sinistro",mHistory:"Histórico de Atualizações",lblModelo:"Modelo",lblPlaca:"Placa",lblChassi:"Chassi",lblCor:"Cor",lblNumero:"Número",lblTipo:"Tipo",lblData:"Data do Evento",lblOficina:"Oficina",history:["10/06 — Sinistro aberto e vistoriador designado","12/06 — Vistoria concluída pela AutoTech","14/06 — Laudo aprovado pela Mapfre","15/06 — Reparo autorizado"]},en:{q1:"What is a claim?",a1:"A claim is an event covered by the insurance policy — such as collision, theft, fire or natural disaster. When registering a claim in the Cilia platform, the insurer is automatically notified and a surveyor is assigned.",q2:"How to open a claim in the platform?",a2Pre:"Go to ",a2Nav:"Claims › Register Claim",a2Suf:" and follow the steps:",a2Steps:["Enter the vehicle and incident data.","Attach the Police Report and damage photos.","Select your preferred accredited workshop.","Await the surveyor designation from the insurer."],q3:"What documents are required?",a3Docs:["Driver's License (front and back)","Police Report or Claim Declaration","Vehicle Registration (CRLV)","Damage photos (minimum 4 angles)","Parts invoice (when applicable)"],q4:"How long does it take to receive the report?",a4Pre:"After the survey, the technical report is issued within ",a4Em:"2 business days",a4Suf:". You receive a real-time notification on the dashboard and by email as soon as the report is approved by the insurer.",mVehicle:"Vehicle Data",mClaim:"Claim Data",mHistory:"Update History",lblModelo:"Model",lblPlaca:"Plate",lblChassi:"Chassis",lblCor:"Color",lblNumero:"Number",lblTipo:"Type",lblData:"Event Date",lblOficina:"Workshop",history:["10/06 — Claim opened and surveyor assigned","12/06 — Survey completed at AutoTech","14/06 — Report approved by Mapfre","15/06 — Repair authorized"]},"es-MX":{q1:"¿Qué es un siniestro?",a1:"Un siniestro es un evento cubierto por la póliza de seguro — como colisión, robo, incendio o daño por fenómeno natural. Al registrar un siniestro en la plataforma Cilia, la aseguradora es notificada automáticamente y se designa un inspector.",q2:"¿Cómo abrir un siniestro en la plataforma?",a2Pre:"Ir a ",a2Nav:"Siniestros › Registrar Siniestro",a2Suf:" y siga los pasos:",a2Steps:["Ingrese los datos del vehículo y del incidente.","Adjunte el Reporte Policial y fotos del daño.","Seleccione el taller acreditado de su preferencia.","Espere la designación del inspector por la aseguradora."],q3:"¿Qué documentos son necesarios?",a3Docs:["Licencia de conducir (frente y reverso)","Reporte policial o Declaración de Siniestro","Tarjeta de circulación del vehículo","Fotos del daño (mínimo 4 ángulos)","Factura de refacciones (cuando aplique)"],q4:"¿Cuánto tiempo tarda en llegar el informe?",a4Pre:"Después de la inspección, el informe técnico se emite en hasta ",a4Em:"2 días hábiles",a4Suf:". Recibirá una notificación en tiempo real en el panel y por correo al ser aprobado por la aseguradora.",mVehicle:"Datos del Vehículo",mClaim:"Datos del Siniestro",mHistory:"Historial de Actualizaciones",lblModelo:"Modelo",lblPlaca:"Placa",lblChassi:"Chasis",lblCor:"Color",lblNumero:"Número",lblTipo:"Tipo",lblData:"Fecha del Evento",lblOficina:"Taller",history:["10/06 — Siniestro abierto e inspector asignado","12/06 — Inspección completada en AutoTech","14/06 — Informe aprobado por Mapfre","15/06 — Reparación autorizada"]}},C={title:"Ui/Accordion",component:n,tags:["autodocs"],argTypes:{multiple:{control:"boolean",description:"Allow multiple panels to be open simultaneously."}}},o={args:{value:"0"},render:a=>({components:{CilAccordion:n,AccordionPanel:l,AccordionHeader:s,AccordionContent:c},setup(){const{t:i,tm:r}=t({useScope:"local",messages:d});return{args:a,t:i,tm:r}},template:`
      <CilAccordion v-bind="args">
        <AccordionPanel value="0">
          <AccordionHeader>{{ t('q1') }}</AccordionHeader>
          <AccordionContent>
            <p style="margin:0;line-height:1.7">{{ t('a1') }}</p>
          </AccordionContent>
        </AccordionPanel>
        <AccordionPanel value="1">
          <AccordionHeader>{{ t('q2') }}</AccordionHeader>
          <AccordionContent>
            <p style="margin:0 0 8px;line-height:1.7">{{ t('a2Pre') }}<strong>{{ t('a2Nav') }}</strong>{{ t('a2Suf') }}</p>
            <ol style="margin:0;padding-left:20px;line-height:2;font-size:14px">
              <li v-for="step in tm('a2Steps')" :key="step">{{ step }}</li>
            </ol>
          </AccordionContent>
        </AccordionPanel>
        <AccordionPanel value="2">
          <AccordionHeader>{{ t('q3') }}</AccordionHeader>
          <AccordionContent>
            <ul style="margin:0;padding-left:20px;line-height:2;font-size:14px">
              <li v-for="doc in tm('a3Docs')" :key="doc">{{ doc }}</li>
            </ul>
          </AccordionContent>
        </AccordionPanel>
        <AccordionPanel value="3">
          <AccordionHeader>{{ t('q4') }}</AccordionHeader>
          <AccordionContent>
            <p style="margin:0;line-height:1.7">{{ t('a4Pre') }}<strong>{{ t('a4Em') }}</strong>{{ t('a4Suf') }}</p>
          </AccordionContent>
        </AccordionPanel>
      </CilAccordion>
    `})},e={args:{multiple:!0,value:["0","2"]},render:a=>({components:{CilAccordion:n,AccordionPanel:l,AccordionHeader:s,AccordionContent:c},setup(){const{t:i,tm:r}=t({useScope:"local",messages:d});return{args:a,t:i,tm:r}},template:`
      <CilAccordion v-bind="args">
        <AccordionPanel value="0">
          <AccordionHeader>{{ t('mVehicle') }}</AccordionHeader>
          <AccordionContent>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:14px">
              <div><span style="opacity:.6">{{ t('lblModelo') }}</span><br/><strong>Honda Civic 2023</strong></div>
              <div><span style="opacity:.6">{{ t('lblPlaca') }}</span><br/><strong>BRA-2J19</strong></div>
              <div><span style="opacity:.6">{{ t('lblChassi') }}</span><br/><strong>9BWZZZ377VT004251</strong></div>
              <div><span style="opacity:.6">{{ t('lblCor') }}</span><br/><strong>Prata</strong></div>
            </div>
          </AccordionContent>
        </AccordionPanel>
        <AccordionPanel value="1">
          <AccordionHeader>{{ t('mClaim') }}</AccordionHeader>
          <AccordionContent>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:14px">
              <div><span style="opacity:.6">{{ t('lblNumero') }}</span><br/><strong>SIN-2026-0042</strong></div>
              <div><span style="opacity:.6">{{ t('lblTipo') }}</span><br/><strong>Colisão</strong></div>
              <div><span style="opacity:.6">{{ t('lblData') }}</span><br/><strong>05/06/2026</strong></div>
              <div><span style="opacity:.6">{{ t('lblOficina') }}</span><br/><strong>AutoTech Reparos</strong></div>
            </div>
          </AccordionContent>
        </AccordionPanel>
        <AccordionPanel value="2">
          <AccordionHeader>{{ t('mHistory') }}</AccordionHeader>
          <AccordionContent>
            <ul style="margin:0;padding-left:20px;line-height:2;font-size:14px">
              <li v-for="item in tm('history')" :key="item">{{ item }}</li>
            </ul>
          </AccordionContent>
        </AccordionPanel>
      </CilAccordion>
    `})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    value: '0'
  },
  render: args => ({
    components: {
      CilAccordion,
      AccordionPanel,
      AccordionHeader,
      AccordionContent
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        args,
        t,
        tm
      };
    },
    template: \`
      <CilAccordion v-bind="args">
        <AccordionPanel value="0">
          <AccordionHeader>{{ t('q1') }}</AccordionHeader>
          <AccordionContent>
            <p style="margin:0;line-height:1.7">{{ t('a1') }}</p>
          </AccordionContent>
        </AccordionPanel>
        <AccordionPanel value="1">
          <AccordionHeader>{{ t('q2') }}</AccordionHeader>
          <AccordionContent>
            <p style="margin:0 0 8px;line-height:1.7">{{ t('a2Pre') }}<strong>{{ t('a2Nav') }}</strong>{{ t('a2Suf') }}</p>
            <ol style="margin:0;padding-left:20px;line-height:2;font-size:14px">
              <li v-for="step in tm('a2Steps')" :key="step">{{ step }}</li>
            </ol>
          </AccordionContent>
        </AccordionPanel>
        <AccordionPanel value="2">
          <AccordionHeader>{{ t('q3') }}</AccordionHeader>
          <AccordionContent>
            <ul style="margin:0;padding-left:20px;line-height:2;font-size:14px">
              <li v-for="doc in tm('a3Docs')" :key="doc">{{ doc }}</li>
            </ul>
          </AccordionContent>
        </AccordionPanel>
        <AccordionPanel value="3">
          <AccordionHeader>{{ t('q4') }}</AccordionHeader>
          <AccordionContent>
            <p style="margin:0;line-height:1.7">{{ t('a4Pre') }}<strong>{{ t('a4Em') }}</strong>{{ t('a4Suf') }}</p>
          </AccordionContent>
        </AccordionPanel>
      </CilAccordion>
    \`
  })
}`,...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: true,
    value: ['0', '2']
  },
  render: args => ({
    components: {
      CilAccordion,
      AccordionPanel,
      AccordionHeader,
      AccordionContent
    },
    setup() {
      const {
        t,
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      return {
        args,
        t,
        tm
      };
    },
    template: \`
      <CilAccordion v-bind="args">
        <AccordionPanel value="0">
          <AccordionHeader>{{ t('mVehicle') }}</AccordionHeader>
          <AccordionContent>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:14px">
              <div><span style="opacity:.6">{{ t('lblModelo') }}</span><br/><strong>Honda Civic 2023</strong></div>
              <div><span style="opacity:.6">{{ t('lblPlaca') }}</span><br/><strong>BRA-2J19</strong></div>
              <div><span style="opacity:.6">{{ t('lblChassi') }}</span><br/><strong>9BWZZZ377VT004251</strong></div>
              <div><span style="opacity:.6">{{ t('lblCor') }}</span><br/><strong>Prata</strong></div>
            </div>
          </AccordionContent>
        </AccordionPanel>
        <AccordionPanel value="1">
          <AccordionHeader>{{ t('mClaim') }}</AccordionHeader>
          <AccordionContent>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:14px">
              <div><span style="opacity:.6">{{ t('lblNumero') }}</span><br/><strong>SIN-2026-0042</strong></div>
              <div><span style="opacity:.6">{{ t('lblTipo') }}</span><br/><strong>Colisão</strong></div>
              <div><span style="opacity:.6">{{ t('lblData') }}</span><br/><strong>05/06/2026</strong></div>
              <div><span style="opacity:.6">{{ t('lblOficina') }}</span><br/><strong>AutoTech Reparos</strong></div>
            </div>
          </AccordionContent>
        </AccordionPanel>
        <AccordionPanel value="2">
          <AccordionHeader>{{ t('mHistory') }}</AccordionHeader>
          <AccordionContent>
            <ul style="margin:0;padding-left:20px;line-height:2;font-size:14px">
              <li v-for="item in tm('history')" :key="item">{{ item }}</li>
            </ul>
          </AccordionContent>
        </AccordionPanel>
      </CilAccordion>
    \`
  })
}`,...e.parameters?.docs?.source}}};const P=["Default","Multiple"];export{o as Default,e as Multiple,P as __namedExportsOrder,C as default};
