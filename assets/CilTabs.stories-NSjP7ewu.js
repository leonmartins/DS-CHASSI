import{H as y,m as o,ap as I,Y as j,a2 as p,J as C,ab as E,V as g,o as c,f as m,P as z,e as d,ae as T,ad as K,a5 as $,a4 as U,a7 as G,a8 as v,a6 as q,aO as V,a as u,g as S,b as x,ai as O,aF as J,u as D}from"./iframe-f2lP7eFx.js";import{R as F}from"./index-_zjkA5LJ.js";import{s as P}from"./index-DkqCTD3N.js";import{f as H}from"./index-ZhWAdK_X.js";import{s as Q}from"./index-JfYmRQWr.js";import{s as X}from"./index-DUl-AhbH.js";import{_ as B}from"./CilTabs-CmWo7RvX.js";import"./preload-helper-PPVm8Dsz.js";import"./index-p5AFWaey.js";var Y={root:function(e){var s=e.instance,n=e.props;return["p-tab",{"p-tab-active":s.active,"p-disabled":n.disabled}]}},Z=y.extend({name:"tab",classes:Y}),ee={name:"BaseTab",extends:P,props:{value:{type:[String,Number],default:void 0},disabled:{type:Boolean,default:!1},as:{type:[String,Object],default:"BUTTON"},asChild:{type:Boolean,default:!1}},style:Z,provide:function(){return{$pcTab:this,$parentInstance:this}}},k={name:"Tab",extends:ee,inheritAttrs:!1,inject:["$pcTabs","$pcTabList"],methods:{onFocus:function(){this.$pcTabs.selectOnFocus&&this.changeActiveValue()},onClick:function(){this.changeActiveValue()},onKeydown:function(e){switch(e.code){case"ArrowRight":this.onArrowRightKey(e);break;case"ArrowLeft":this.onArrowLeftKey(e);break;case"Home":this.onHomeKey(e);break;case"End":this.onEndKey(e);break;case"PageDown":this.onPageDownKey(e);break;case"PageUp":this.onPageUpKey(e);break;case"Enter":case"NumpadEnter":case"Space":this.onEnterKey(e);break}},onArrowRightKey:function(e){var s=this.findNextTab(e.currentTarget);s?this.changeFocusedTab(e,s):this.onHomeKey(e),e.preventDefault()},onArrowLeftKey:function(e){var s=this.findPrevTab(e.currentTarget);s?this.changeFocusedTab(e,s):this.onEndKey(e),e.preventDefault()},onHomeKey:function(e){var s=this.findFirstTab();this.changeFocusedTab(e,s),e.preventDefault()},onEndKey:function(e){var s=this.findLastTab();this.changeFocusedTab(e,s),e.preventDefault()},onPageDownKey:function(e){this.scrollInView(this.findLastTab()),e.preventDefault()},onPageUpKey:function(e){this.scrollInView(this.findFirstTab()),e.preventDefault()},onEnterKey:function(e){this.changeActiveValue()},findNextTab:function(e){var s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=s?e:e.nextElementSibling;return n?p(n,"data-p-disabled")||p(n,"data-pc-section")==="activebar"?this.findNextTab(n):C(n,'[data-pc-name="tab"]'):null},findPrevTab:function(e){var s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=s?e:e.previousElementSibling;return n?p(n,"data-p-disabled")||p(n,"data-pc-section")==="activebar"?this.findPrevTab(n):C(n,'[data-pc-name="tab"]'):null},findFirstTab:function(){return this.findNextTab(this.$pcTabList.$refs.tabs.firstElementChild,!0)},findLastTab:function(){return this.findPrevTab(this.$pcTabList.$refs.tabs.lastElementChild,!0)},changeActiveValue:function(){this.$pcTabs.updateValue(this.value)},changeFocusedTab:function(e,s){j(s),this.scrollInView(s)},scrollInView:function(e){var s;e==null||(s=e.scrollIntoView)===null||s===void 0||s.call(e,{block:"nearest"})}},computed:{active:function(){var e;return I((e=this.$pcTabs)===null||e===void 0?void 0:e.d_value,this.value)},id:function(){var e;return"".concat((e=this.$pcTabs)===null||e===void 0?void 0:e.$id,"_tab_").concat(this.value)},ariaControls:function(){var e;return"".concat((e=this.$pcTabs)===null||e===void 0?void 0:e.$id,"_tabpanel_").concat(this.value)},attrs:function(){return o(this.asAttrs,this.a11yAttrs,this.ptmi("root",this.ptParams))},asAttrs:function(){return this.as==="BUTTON"?{type:"button",disabled:this.disabled}:void 0},a11yAttrs:function(){return{id:this.id,tabindex:this.active?this.$pcTabs.tabindex:-1,role:"tab","aria-selected":this.active,"aria-controls":this.ariaControls,"data-pc-name":"tab","data-p-disabled":this.disabled,"data-p-active":this.active,onFocus:this.onFocus,onKeydown:this.onKeydown}},ptParams:function(){return{context:{active:this.active}}},dataP:function(){return H({active:this.active})}},directives:{ripple:F}};function te(t,e,s,n,i,a){var r=E("ripple");return t.asChild?d(t.$slots,"default",{key:1,dataP:a.dataP,class:K(t.cx("root")),active:a.active,a11yAttrs:a.a11yAttrs,onClick:a.onClick}):g((c(),m(T(t.as),o({key:0,class:t.cx("root"),"data-p":a.dataP,onClick:a.onClick},a.attrs),{default:z(function(){return[d(t.$slots,"default")]}),_:3},16,["class","data-p","onClick"])),[[r]])}k.render=te;var ae={root:"p-tablist",content:"p-tablist-content p-tablist-viewport",tabList:"p-tablist-tab-list",activeBar:"p-tablist-active-bar",prevButton:"p-tablist-prev-button p-tablist-nav-button",nextButton:"p-tablist-next-button p-tablist-nav-button"},se=y.extend({name:"tablist",classes:ae}),ne={name:"BaseTabList",extends:P,props:{},style:se,provide:function(){return{$pcTabList:this,$parentInstance:this}}},L={name:"TabList",extends:ne,inheritAttrs:!1,inject:["$pcTabs"],data:function(){return{isPrevButtonEnabled:!1,isNextButtonEnabled:!0}},resizeObserver:void 0,watch:{showNavigators:function(e){e?this.bindResizeObserver():this.unbindResizeObserver()},activeValue:{flush:"post",handler:function(){this.updateInkBar()}}},mounted:function(){var e=this;setTimeout(function(){e.updateInkBar()},150),this.showNavigators&&(this.updateButtonState(),this.bindResizeObserver())},updated:function(){this.showNavigators&&this.updateButtonState()},beforeUnmount:function(){this.unbindResizeObserver()},methods:{onScroll:function(e){this.showNavigators&&this.updateButtonState(),e.preventDefault()},onPrevButtonClick:function(){var e=this.$refs.content,s=this.getVisibleButtonWidths(),n=$(e)-s,i=Math.abs(e.scrollLeft),a=n*.8,r=i-a,l=Math.max(r,0);e.scrollLeft=V(e)?-1*l:l},onNextButtonClick:function(){var e=this.$refs.content,s=this.getVisibleButtonWidths(),n=$(e)-s,i=Math.abs(e.scrollLeft),a=n*.8,r=i+a,l=e.scrollWidth-n,b=Math.min(r,l);e.scrollLeft=V(e)?-1*b:b},bindResizeObserver:function(){var e=this;this.resizeObserver=new ResizeObserver(function(){return e.updateButtonState()}),this.resizeObserver.observe(this.$refs.list)},unbindResizeObserver:function(){var e;(e=this.resizeObserver)===null||e===void 0||e.unobserve(this.$refs.list),this.resizeObserver=void 0},updateInkBar:function(){var e=this.$refs,s=e.content,n=e.inkbar,i=e.tabs;if(n){var a=C(s,'[data-pc-name="tab"][data-p-active="true"]');this.$pcTabs.isVertical()?(n.style.height=G(a)+"px",n.style.top=v(a).top-v(i).top+"px"):(n.style.width=q(a)+"px",n.style.left=v(a).left-v(i).left+"px")}},updateButtonState:function(){var e=this.$refs,s=e.list,n=e.content,i=n.scrollTop,a=n.scrollWidth,r=n.scrollHeight,l=n.offsetWidth,b=n.offsetHeight,R=Math.abs(n.scrollLeft),N=[$(n),U(n)],M=N[0],W=N[1];this.$pcTabs.isVertical()?(this.isPrevButtonEnabled=i!==0,this.isNextButtonEnabled=s.offsetHeight>=b&&parseInt(i)!==r-W):(this.isPrevButtonEnabled=R!==0,this.isNextButtonEnabled=s.offsetWidth>=l&&parseInt(R)!==a-M)},getVisibleButtonWidths:function(){var e=this.$refs,s=e.prevButton,n=e.nextButton,i=0;return this.showNavigators&&(i=(s?.offsetWidth||0)+(n?.offsetWidth||0)),i}},computed:{templates:function(){return this.$pcTabs.$slots},activeValue:function(){return this.$pcTabs.d_value},showNavigators:function(){return this.$pcTabs.showNavigators},prevButtonAriaLabel:function(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.previous:void 0},nextButtonAriaLabel:function(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.next:void 0},dataP:function(){return H({scrollable:this.$pcTabs.scrollable})}},components:{ChevronLeftIcon:Q,ChevronRightIcon:X},directives:{ripple:F}},ie=["data-p"],re=["aria-label","tabindex"],oe=["data-p"],le=["aria-orientation"],ce=["aria-label","tabindex"];function de(t,e,s,n,i,a){var r=E("ripple");return c(),u("div",o({ref:"list",class:t.cx("root"),"data-p":a.dataP},t.ptmi("root")),[a.showNavigators&&i.isPrevButtonEnabled?g((c(),u("button",o({key:0,ref:"prevButton",type:"button",class:t.cx("prevButton"),"aria-label":a.prevButtonAriaLabel,tabindex:a.$pcTabs.tabindex,onClick:e[0]||(e[0]=function(){return a.onPrevButtonClick&&a.onPrevButtonClick.apply(a,arguments)})},t.ptm("prevButton"),{"data-pc-group-section":"navigator"}),[(c(),m(T(a.templates.previcon||"ChevronLeftIcon"),o({"aria-hidden":"true"},t.ptm("prevIcon")),null,16))],16,re)),[[r]]):S("",!0),x("div",o({ref:"content",class:t.cx("content"),onScroll:e[1]||(e[1]=function(){return a.onScroll&&a.onScroll.apply(a,arguments)}),"data-p":a.dataP},t.ptm("content")),[x("div",o({ref:"tabs",class:t.cx("tabList"),role:"tablist","aria-orientation":a.$pcTabs.orientation||"horizontal"},t.ptm("tabList")),[d(t.$slots,"default"),x("span",o({ref:"inkbar",class:t.cx("activeBar"),role:"presentation","aria-hidden":"true"},t.ptm("activeBar")),null,16)],16,le)],16,oe),a.showNavigators&&i.isNextButtonEnabled?g((c(),u("button",o({key:1,ref:"nextButton",type:"button",class:t.cx("nextButton"),"aria-label":a.nextButtonAriaLabel,tabindex:a.$pcTabs.tabindex,onClick:e[2]||(e[2]=function(){return a.onNextButtonClick&&a.onNextButtonClick.apply(a,arguments)})},t.ptm("nextButton"),{"data-pc-group-section":"navigator"}),[(c(),m(T(a.templates.nexticon||"ChevronRightIcon"),o({"aria-hidden":"true"},t.ptm("nextIcon")),null,16))],16,ce)),[[r]]):S("",!0)],16,ie)}L.render=de;var ue={root:function(e){var s=e.instance;return["p-tabpanel",{"p-tabpanel-active":s.active}]}},be=y.extend({name:"tabpanel",classes:ue}),pe={name:"BaseTabPanel",extends:P,props:{value:{type:[String,Number],default:void 0},as:{type:[String,Object],default:"DIV"},asChild:{type:Boolean,default:!1},header:null,headerStyle:null,headerClass:null,headerProps:null,headerActionProps:null,contentStyle:null,contentClass:null,contentProps:null,disabled:Boolean},style:be,provide:function(){return{$pcTabPanel:this,$parentInstance:this}}},w={name:"TabPanel",extends:pe,inheritAttrs:!1,inject:["$pcTabs"],computed:{active:function(){var e;return I((e=this.$pcTabs)===null||e===void 0?void 0:e.d_value,this.value)},id:function(){var e;return"".concat((e=this.$pcTabs)===null||e===void 0?void 0:e.$id,"_tabpanel_").concat(this.value)},ariaLabelledby:function(){var e;return"".concat((e=this.$pcTabs)===null||e===void 0?void 0:e.$id,"_tab_").concat(this.value)},attrs:function(){return o(this.a11yAttrs,this.ptmi("root",this.ptParams))},a11yAttrs:function(){var e;return{id:this.id,tabindex:(e=this.$pcTabs)===null||e===void 0?void 0:e.tabindex,role:"tabpanel","aria-labelledby":this.ariaLabelledby,"data-pc-name":"tabpanel","data-p-active":this.active}},ptParams:function(){return{context:{active:this.active}}}}};function ve(t,e,s,n,i,a){var r,l;return a.$pcTabs?(c(),u(O,{key:1},[t.asChild?d(t.$slots,"default",{key:1,class:K(t.cx("root")),active:a.active,a11yAttrs:a.a11yAttrs}):(c(),u(O,{key:0},[!((r=a.$pcTabs)!==null&&r!==void 0&&r.lazy)||a.active?g((c(),m(T(t.as),o({key:0,class:t.cx("root")},a.attrs),{default:z(function(){return[d(t.$slots,"default")]}),_:3},16,["class"])),[[J,(l=a.$pcTabs)!==null&&l!==void 0&&l.lazy?!0:a.active]]):S("",!0)],64))],64)):d(t.$slots,"default",{key:0})}w.render=ve;var fe={root:"p-tabpanels"},he=y.extend({name:"tabpanels",classes:fe}),ge={name:"BaseTabPanels",extends:P,props:{},style:he,provide:function(){return{$pcTabPanels:this,$parentInstance:this}}},A={name:"TabPanels",extends:ge,inheritAttrs:!1};function me(t,e,s,n,i,a){return c(),u("div",o({class:t.cx("root"),role:"presentation"},t.ptmi("root")),[d(t.$slots,"default")],16)}A.render=me;const _={"pt-BR":{tab0:"Visão Geral",tab1:"Documentos",tab2:"Orçamentos",tab3:"Histórico",lblNumero:"Número",lblStatus:"Status",status:"Em Regulação",lblVeiculo:"Veículo",lblPlaca:"Placa",lblOficina:"Oficina",lblSeguradora:"Seguradora",docs:["Boletim de Ocorrência (BO-20260605)","CNH do Segurado (frente e verso)","CRLV — Honda Civic 2023","Fotos do dano (8 imagens)","Laudo Técnico — AutoTech (pendente)"],history:["05/06/2026 — Sinistro aberto (colisão)","07/06/2026 — Vistoriador designado: Carlos Mendes","10/06/2026 — Vistoria realizada na AutoTech","12/06/2026 — Laudo enviado para aprovação Mapfre"],tabs:[{id:"0",label:"Orçamentos",content:"Gerencie e acompanhe todos os orçamentos de reparo."},{id:"1",label:"Sinistros",content:"Acompanhe o status e histórico dos sinistros em aberto."},{id:"2",label:"Veículos",content:"Cadastro e histórico de veículos segurados."},{id:"3",label:"Oficinas",content:"Rede de oficinas credenciadas e seus indicadores."},{id:"4",label:"Peças",content:"Catálogo de peças e controle de estoque."},{id:"5",label:"Seguradoras",content:"Configurações de integração por seguradora."},{id:"6",label:"Relatórios",content:"Exportação e agendamento de relatórios operacionais."},{id:"7",label:"Configurações",content:"Preferências da conta e parâmetros do sistema."}]},en:{tab0:"Overview",tab1:"Documents",tab2:"Quotes",tab3:"History",lblNumero:"Number",lblStatus:"Status",status:"Under Review",lblVeiculo:"Vehicle",lblPlaca:"Plate",lblOficina:"Workshop",lblSeguradora:"Insurer",docs:["Police Report (BO-20260605)","Insured's Driver's License (front and back)","Vehicle Registration — Honda Civic 2023","Damage photos (8 images)","Technical Report — AutoTech (pending)"],history:["05/06/2026 — Claim opened (collision)","07/06/2026 — Surveyor assigned: Carlos Mendes","10/06/2026 — Survey carried out at AutoTech","12/06/2026 — Report sent for Mapfre approval"],tabs:[{id:"0",label:"Quotes",content:"Manage and track all repair quotes."},{id:"1",label:"Claims",content:"Track the status and history of open claims."},{id:"2",label:"Vehicles",content:"Registry and history of insured vehicles."},{id:"3",label:"Workshops",content:"Network of accredited workshops and their metrics."},{id:"4",label:"Parts",content:"Parts catalog and inventory control."},{id:"5",label:"Insurers",content:"Integration settings per insurer."},{id:"6",label:"Reports",content:"Export and scheduling of operational reports."},{id:"7",label:"Settings",content:"Account preferences and system parameters."}]},"es-MX":{tab0:"Vista General",tab1:"Documentos",tab2:"Presupuestos",tab3:"Historial",lblNumero:"Número",lblStatus:"Estado",status:"En Regulación",lblVeiculo:"Vehículo",lblPlaca:"Placa",lblOficina:"Taller",lblSeguradora:"Aseguradora",docs:["Reporte policial (BO-20260605)","Licencia de conducir del asegurado (frente y reverso)","Tarjeta de circulación — Honda Civic 2023","Fotos del daño (8 imágenes)","Informe técnico — AutoTech (pendiente)"],history:["05/06/2026 — Siniestro abierto (colisión)","07/06/2026 — Inspector asignado: Carlos Mendes","10/06/2026 — Inspección realizada en AutoTech","12/06/2026 — Informe enviado para aprobación Mapfre"],tabs:[{id:"0",label:"Presupuestos",content:"Gestione y realice seguimiento de todos los presupuestos de reparación."},{id:"1",label:"Siniestros",content:"Seguimiento del estado e historial de siniestros abiertos."},{id:"2",label:"Vehículos",content:"Registro e historial de vehículos asegurados."},{id:"3",label:"Talleres",content:"Red de talleres acreditados y sus indicadores."},{id:"4",label:"Refacciones",content:"Catálogo de refacciones y control de inventario."},{id:"5",label:"Aseguradoras",content:"Configuraciones de integración por aseguradora."},{id:"6",label:"Reportes",content:"Exportación y programación de reportes operativos."},{id:"7",label:"Configuración",content:"Preferencias de la cuenta y parámetros del sistema."}]}},Le={title:"Ui/Navigation/Tabs",component:B,tags:["autodocs"],argTypes:{scrollable:{control:"boolean",description:"Enable horizontal scrolling when tabs overflow their container."}}},f={args:{value:"0"},render:t=>({components:{CilTabs:B,TabList:L,Tab:k,TabPanels:A,TabPanel:w},setup(){const{t:e,tm:s}=D({useScope:"local",messages:_});return{args:t,t:e,tm:s}},template:`
      <CilTabs v-bind="args">
        <TabList>
          <Tab value="0">{{ t('tab0') }}</Tab>
          <Tab value="1">{{ t('tab1') }}</Tab>
          <Tab value="2">{{ t('tab2') }}</Tab>
          <Tab value="3">{{ t('tab3') }}</Tab>
        </TabList>
        <TabPanels>
          <TabPanel value="0">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:14px">
              <div><span style="opacity:.6">{{ t('lblNumero') }}</span><br/><strong>SIN-2026-0042</strong></div>
              <div><span style="opacity:.6">{{ t('lblStatus') }}</span><br/><strong style="color:#22c55e">{{ t('status') }}</strong></div>
              <div><span style="opacity:.6">{{ t('lblVeiculo') }}</span><br/><strong>Honda Civic 2023</strong></div>
              <div><span style="opacity:.6">{{ t('lblPlaca') }}</span><br/><strong>BRA-2J19</strong></div>
              <div><span style="opacity:.6">{{ t('lblOficina') }}</span><br/><strong>AutoTech Reparos</strong></div>
              <div><span style="opacity:.6">{{ t('lblSeguradora') }}</span><br/><strong>Mapfre</strong></div>
            </div>
          </TabPanel>
          <TabPanel value="1">
            <ul style="margin:0;padding-left:20px;line-height:2;font-size:14px">
              <li v-for="doc in tm('docs')" :key="doc">{{ doc }}</li>
            </ul>
          </TabPanel>
          <TabPanel value="2">
            <div style="display:flex;flex-direction:column;gap:8px;font-size:14px">
              <div style="display:flex;justify-content:space-between;padding:8px;background:var(--p-surface-50,#fafafa);border-radius:6px">
                <span>ORC-2026-0101 — Para-choque dianteiro</span>
                <strong>R$ 1.289,00</strong>
              </div>
              <div style="display:flex;justify-content:space-between;padding:8px;background:var(--p-surface-50,#fafafa);border-radius:6px">
                <span>ORC-2026-0102 — Farol LED esquerdo</span>
                <strong>R$ 890,00</strong>
              </div>
              <div style="display:flex;justify-content:space-between;padding:8px;background:var(--p-surface-50,#fafafa);border-radius:6px">
                <span>ORC-2026-0103 — Funilaria lateral</span>
                <strong>R$ 2.400,00</strong>
              </div>
            </div>
          </TabPanel>
          <TabPanel value="3">
            <ul style="margin:0;padding-left:20px;line-height:2;font-size:14px">
              <li v-for="item in tm('history')" :key="item">{{ item }}</li>
            </ul>
          </TabPanel>
        </TabPanels>
      </CilTabs>
    `})},h={args:{value:"0",scrollable:!0},render:t=>({components:{CilTabs:B,TabList:L,Tab:k,TabPanels:A,TabPanel:w},setup(){const{tm:e}=D({useScope:"local",messages:_}),s=e("tabs");return{args:t,tabs:s}},template:`
      <div style="max-width:500px">
        <CilTabs v-bind="args">
          <TabList>
            <Tab v-for="tab in tabs" :key="tab.id" :value="tab.id">{{ tab.label }}</Tab>
          </TabList>
          <TabPanels>
            <TabPanel v-for="tab in tabs" :key="tab.id" :value="tab.id">
              <p style="margin:0;line-height:1.7">{{ tab.content }}</p>
            </TabPanel>
          </TabPanels>
        </CilTabs>
      </div>
    `})};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    value: '0'
  },
  render: args => ({
    components: {
      CilTabs,
      TabList,
      Tab,
      TabPanels,
      TabPanel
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
      <CilTabs v-bind="args">
        <TabList>
          <Tab value="0">{{ t('tab0') }}</Tab>
          <Tab value="1">{{ t('tab1') }}</Tab>
          <Tab value="2">{{ t('tab2') }}</Tab>
          <Tab value="3">{{ t('tab3') }}</Tab>
        </TabList>
        <TabPanels>
          <TabPanel value="0">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:14px">
              <div><span style="opacity:.6">{{ t('lblNumero') }}</span><br/><strong>SIN-2026-0042</strong></div>
              <div><span style="opacity:.6">{{ t('lblStatus') }}</span><br/><strong style="color:#22c55e">{{ t('status') }}</strong></div>
              <div><span style="opacity:.6">{{ t('lblVeiculo') }}</span><br/><strong>Honda Civic 2023</strong></div>
              <div><span style="opacity:.6">{{ t('lblPlaca') }}</span><br/><strong>BRA-2J19</strong></div>
              <div><span style="opacity:.6">{{ t('lblOficina') }}</span><br/><strong>AutoTech Reparos</strong></div>
              <div><span style="opacity:.6">{{ t('lblSeguradora') }}</span><br/><strong>Mapfre</strong></div>
            </div>
          </TabPanel>
          <TabPanel value="1">
            <ul style="margin:0;padding-left:20px;line-height:2;font-size:14px">
              <li v-for="doc in tm('docs')" :key="doc">{{ doc }}</li>
            </ul>
          </TabPanel>
          <TabPanel value="2">
            <div style="display:flex;flex-direction:column;gap:8px;font-size:14px">
              <div style="display:flex;justify-content:space-between;padding:8px;background:var(--p-surface-50,#fafafa);border-radius:6px">
                <span>ORC-2026-0101 — Para-choque dianteiro</span>
                <strong>R$ 1.289,00</strong>
              </div>
              <div style="display:flex;justify-content:space-between;padding:8px;background:var(--p-surface-50,#fafafa);border-radius:6px">
                <span>ORC-2026-0102 — Farol LED esquerdo</span>
                <strong>R$ 890,00</strong>
              </div>
              <div style="display:flex;justify-content:space-between;padding:8px;background:var(--p-surface-50,#fafafa);border-radius:6px">
                <span>ORC-2026-0103 — Funilaria lateral</span>
                <strong>R$ 2.400,00</strong>
              </div>
            </div>
          </TabPanel>
          <TabPanel value="3">
            <ul style="margin:0;padding-left:20px;line-height:2;font-size:14px">
              <li v-for="item in tm('history')" :key="item">{{ item }}</li>
            </ul>
          </TabPanel>
        </TabPanels>
      </CilTabs>
    \`
  })
}`,...f.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    value: '0',
    scrollable: true
  },
  render: args => ({
    components: {
      CilTabs,
      TabList,
      Tab,
      TabPanels,
      TabPanel
    },
    setup() {
      const {
        tm
      } = useI18n({
        useScope: 'local',
        messages: MESSAGES
      });
      const tabs = tm('tabs') as TabItem[];
      return {
        args,
        tabs
      };
    },
    template: \`
      <div style="max-width:500px">
        <CilTabs v-bind="args">
          <TabList>
            <Tab v-for="tab in tabs" :key="tab.id" :value="tab.id">{{ tab.label }}</Tab>
          </TabList>
          <TabPanels>
            <TabPanel v-for="tab in tabs" :key="tab.id" :value="tab.id">
              <p style="margin:0;line-height:1.7">{{ tab.content }}</p>
            </TabPanel>
          </TabPanels>
        </CilTabs>
      </div>
    \`
  })
}`,...h.parameters?.docs?.source}}};const we=["Default","Scrollable"];export{f as Default,h as Scrollable,we as __namedExportsOrder,Le as default};
