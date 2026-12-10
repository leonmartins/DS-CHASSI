import{u as r,c as n}from"./iframe-f2lP7eFx.js";import{_ as o}from"./CilOrgChart-COscp4df.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";import"./index-BsAK6QYO.js";import"./index-p5AFWaey.js";import"./index-muHaXUzt.js";const i={"pt-BR":{clickToSelect:"Clique em um nó para selecioná-lo.",tDiretor:"Diretor Geral — Cilia Tecnologia",tSinistros:"Diretora de Sinistros",tRegulador:"Regulador Sênior",tVistoriador:"Vistoriadora",tAnalistaSin:"Analista de Sinistros",tTi:"Diretor de Tecnologia",tDevLead:"Tech Lead",tDevops:"DevOps",tComercial:"Diretora Comercial",tVendas:"Executivo de Contas"},en:{clickToSelect:"Click on a node to select it.",tDiretor:"General Director — Cilia Tecnologia",tSinistros:"Claims Director",tRegulador:"Senior Claims Adjuster",tVistoriador:"Field Surveyor",tAnalistaSin:"Claims Analyst",tTi:"Technology Director",tDevLead:"Tech Lead",tDevops:"DevOps",tComercial:"Commercial Director",tVendas:"Account Executive"},"es-MX":{clickToSelect:"Haga clic en un nodo para seleccionarlo.",tDiretor:"Director General — Cilia Tecnologia",tSinistros:"Directora de Siniestros",tRegulador:"Regulador Sénior",tVistoriador:"Inspectora de Campo",tAnalistaSin:"Analista de Siniestros",tTi:"Director de Tecnología",tDevLead:"Tech Lead",tDevops:"DevOps",tComercial:"Directora Comercial",tVendas:"Ejecutivo de Cuentas"}};function s(e){return{key:"diretor",type:"person",data:{name:"Ricardo Alves",title:e("tDiretor")},children:[{key:"sinistros",type:"person",data:{name:"Ana Lima",title:e("tSinistros")},children:[{key:"regulador",type:"person",data:{name:"Carlos Mendes",title:e("tRegulador")}},{key:"vistoriador",type:"person",data:{name:"Paula Rocha",title:e("tVistoriador")}},{key:"analista-sin",type:"person",data:{name:"Jorge Neves",title:e("tAnalistaSin")}}]},{key:"ti",type:"person",data:{name:"Bruno Costa",title:e("tTi")},children:[{key:"dev-lead",type:"person",data:{name:"Fernanda Silva",title:e("tDevLead")}},{key:"devops",type:"person",data:{name:"Pedro Matos",title:e("tDevops")}}]},{key:"comercial",type:"person",data:{name:"Marcia Rios",title:e("tComercial")},children:[{key:"vendas",type:"person",data:{name:"Thiago Luz",title:e("tVendas")}}]}]}}const x={title:"Ui/DataDisplay/OrgChart",component:o,tags:["autodocs"],argTypes:{selectionMode:{control:"select",options:["","single","multiple"],description:"Node selection mode."}}},t={render:()=>({components:{CilOrgChart:o},setup(){const{t:e}=r({useScope:"local",messages:i});return{org:n(()=>s(e))}},template:`
      <div style="overflow-x:auto">
        <CilOrgChart :value="org">
          <template #default="{ node }">
            <div
              style="
                display:flex;flex-direction:column;align-items:center;padding:10px 16px;
                border:1px solid var(--p-surface-300,#ddd);border-radius:8px;
                background:var(--p-surface-0,#fff);min-width:130px;text-align:center
              "
            >
              <span style="font-size:14px;font-weight:700;white-space:nowrap">{{ node.data.name }}</span>
              <span style="font-size:11px;color:var(--p-text-muted-color,#888);margin-top:2px">{{ node.data.title }}</span>
            </div>
          </template>
        </CilOrgChart>
      </div>
    `})},a={render:()=>({components:{CilOrgChart:o},setup(){const{t:e}=r({useScope:"local",messages:i});return{org:n(()=>s(e)),t:e}},template:`
      <div>
        <p style="font-size:13px;color:var(--p-text-muted-color,#888);margin-bottom:12px">{{ t('clickToSelect') }}</p>
        <div style="overflow-x:auto">
          <CilOrgChart :value="org" selectionMode="single">
            <template #default="{ node }">
              <div
                style="
                  display:flex;flex-direction:column;align-items:center;padding:10px 16px;
                  border:1px solid var(--p-surface-300,#ddd);border-radius:8px;
                  background:var(--p-surface-0,#fff);min-width:130px;text-align:center
                "
              >
                <span style="font-size:14px;font-weight:700">{{ node.data.name }}</span>
                <span style="font-size:11px;color:var(--p-text-muted-color,#888);margin-top:2px">{{ node.data.title }}</span>
              </div>
            </template>
          </CilOrgChart>
        </div>
      </div>
    `})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilOrgChart
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const org = computed(() => buildOrg(t));
      return {
        org
      };
    },
    template: \`
      <div style="overflow-x:auto">
        <CilOrgChart :value="org">
          <template #default="{ node }">
            <div
              style="
                display:flex;flex-direction:column;align-items:center;padding:10px 16px;
                border:1px solid var(--p-surface-300,#ddd);border-radius:8px;
                background:var(--p-surface-0,#fff);min-width:130px;text-align:center
              "
            >
              <span style="font-size:14px;font-weight:700;white-space:nowrap">{{ node.data.name }}</span>
              <span style="font-size:11px;color:var(--p-text-muted-color,#888);margin-top:2px">{{ node.data.title }}</span>
            </div>
          </template>
        </CilOrgChart>
      </div>
    \`
  })
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilOrgChart
    },
    setup() {
      const {
        t
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const org = computed(() => buildOrg(t));
      return {
        org,
        t
      };
    },
    template: \`
      <div>
        <p style="font-size:13px;color:var(--p-text-muted-color,#888);margin-bottom:12px">{{ t('clickToSelect') }}</p>
        <div style="overflow-x:auto">
          <CilOrgChart :value="org" selectionMode="single">
            <template #default="{ node }">
              <div
                style="
                  display:flex;flex-direction:column;align-items:center;padding:10px 16px;
                  border:1px solid var(--p-surface-300,#ddd);border-radius:8px;
                  background:var(--p-surface-0,#fff);min-width:130px;text-align:center
                "
              >
                <span style="font-size:14px;font-weight:700">{{ node.data.name }}</span>
                <span style="font-size:11px;color:var(--p-text-muted-color,#888);margin-top:2px">{{ node.data.title }}</span>
              </div>
            </template>
          </CilOrgChart>
        </div>
      </div>
    \`
  })
}`,...a.parameters?.docs?.source}}};const f=["Default","Selectable"];export{t as Default,a as Selectable,f as __namedExportsOrder,x as default};
