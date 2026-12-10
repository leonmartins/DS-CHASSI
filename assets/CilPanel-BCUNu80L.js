import{H as v,aa as w,o as i,a as u,b as d,e as l,ad as P,m as n,g as m,U as f,P as p,V as B,aF as C,am as $,ac as q,f as y,ae as N,q as A,O as D,M as S}from"./iframe-f2lP7eFx.js";import{s as j}from"./index-DD5KAia4.js";import{s as I}from"./index-C1XGKf4F.js";import{s as K}from"./index-_mCFngl7.js";import{R as W}from"./index-_zjkA5LJ.js";import{s as R}from"./index-DkqCTD3N.js";import{f as T}from"./index-ZhWAdK_X.js";var V=`
    .p-panel {
        display: block;
        border: 1px solid dt('panel.border.color');
        border-radius: dt('panel.border.radius');
        background: dt('panel.background');
        color: dt('panel.color');
    }

    .p-panel-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: dt('panel.header.padding');
        background: dt('panel.header.background');
        color: dt('panel.header.color');
        border-style: solid;
        border-width: dt('panel.header.border.width');
        border-color: dt('panel.header.border.color');
        border-radius: dt('panel.header.border.radius');
    }

    .p-panel-toggleable .p-panel-header {
        padding: dt('panel.toggleable.header.padding');
    }

    .p-panel-title {
        line-height: 1;
        font-weight: dt('panel.title.font.weight');
    }

    .p-panel-content-container {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-panel-content-wrapper {
        min-height: 0;
    }

    .p-panel-content {
        padding: dt('panel.content.padding');
    }

    .p-panel-footer {
        padding: dt('panel.footer.padding');
    }
`,E={root:function(a){var c=a.props;return["p-panel p-component",{"p-panel-toggleable":c.toggleable}]},header:"p-panel-header",title:"p-panel-title",headerActions:"p-panel-header-actions",pcToggleButton:"p-panel-toggle-button",contentContainer:"p-panel-content-container",contentWrapper:"p-panel-content-wrapper",content:"p-panel-content",footer:"p-panel-footer"},L=v.extend({name:"panel",style:V,classes:E}),O={name:"BasePanel",extends:R,props:{header:String,toggleable:Boolean,collapsed:Boolean,toggleButtonProps:{type:Object,default:function(){return{severity:"secondary",text:!0,rounded:!0}}}},style:L,provide:function(){return{$pcPanel:this,$parentInstance:this}}},b={name:"Panel",extends:O,inheritAttrs:!1,emits:["update:collapsed","toggle"],data:function(){return{d_collapsed:this.collapsed}},watch:{collapsed:function(a){this.d_collapsed=a}},methods:{toggle:function(a){this.d_collapsed=!this.d_collapsed,this.$emit("update:collapsed",this.d_collapsed),this.$emit("toggle",{originalEvent:a,value:this.d_collapsed})},onKeyDown:function(a){(a.code==="Enter"||a.code==="NumpadEnter"||a.code==="Space")&&(this.toggle(a),a.preventDefault())}},computed:{buttonAriaLabel:function(){return this.toggleButtonProps&&this.toggleButtonProps.ariaLabel?this.toggleButtonProps.ariaLabel:this.header},dataP:function(){return T({toggleable:this.toggleable})}},components:{PlusIcon:I,MinusIcon:j,Button:K},directives:{ripple:W}},H=["data-p"],M=["data-p"],F=["id"],z=["id","aria-labelledby"];function U(e,a,c,r,t,o){var k=w("Button");return i(),u("div",n({class:e.cx("root"),"data-p":o.dataP},e.ptmi("root")),[d("div",n({class:e.cx("header"),"data-p":o.dataP},e.ptm("header")),[l(e.$slots,"header",{id:e.$id+"_header",class:P(e.cx("title")),collapsed:t.d_collapsed},function(){return[e.header?(i(),u("span",n({key:0,id:e.$id+"_header",class:e.cx("title")},e.ptm("title")),q(e.header),17,F)):m("",!0)]}),d("div",n({class:e.cx("headerActions")},e.ptm("headerActions")),[l(e.$slots,"icons"),e.toggleable?l(e.$slots,"togglebutton",{key:0,collapsed:t.d_collapsed,toggleCallback:function(g){return o.toggle(g)},keydownCallback:function(g){return o.onKeyDown(g)}},function(){return[f(k,n({id:e.$id+"_header",class:e.cx("pcToggleButton"),"aria-label":o.buttonAriaLabel,"aria-controls":e.$id+"_content","aria-expanded":!t.d_collapsed,unstyled:e.unstyled,onClick:a[0]||(a[0]=function(s){return o.toggle(s)}),onKeydown:a[1]||(a[1]=function(s){return o.onKeyDown(s)})},e.toggleButtonProps,{pt:e.ptm("pcToggleButton")}),{icon:p(function(s){return[l(e.$slots,e.$slots.toggleicon?"toggleicon":"togglericon",{collapsed:t.d_collapsed},function(){return[(i(),y(N(t.d_collapsed?"PlusIcon":"MinusIcon"),n({class:s.class},e.ptm("pcToggleButton").icon),null,16,["class"]))]})]}),_:3},16,["id","class","aria-label","aria-controls","aria-expanded","unstyled","pt"])]}):m("",!0)],16)],16,M),f($,n({name:"p-collapsible"},e.ptm("transition")),{default:p(function(){return[B(d("div",n({id:e.$id+"_content",class:e.cx("contentContainer"),role:"region","aria-labelledby":e.$id+"_header"},e.ptm("contentContainer")),[d("div",n({class:e.cx("contentWrapper")},e.ptm("contentWrapper")),[d("div",n({class:e.cx("content")},e.ptm("content")),[l(e.$slots,"default")],16),e.$slots.footer?(i(),u("div",n({key:0,class:e.cx("footer")},e.ptm("footer")),[l(e.$slots,"footer")],16)):m("",!0)],16)],16,z),[[C,!t.d_collapsed]])]}),_:3},16)],16,H)}b.render=U;const h=A({inheritAttrs:!1,__name:"CilPanel",props:{header:{},collapsed:{type:Boolean},toggleable:{type:Boolean}},emits:["toggle"],setup(e,{emit:a}){const c=a;return(r,t)=>(i(),y(S(b),{class:"cil-panel",header:e.header,collapsed:e.collapsed,toggleable:e.toggleable,onToggle:t[0]||(t[0]=o=>c("toggle",o))},D({default:p(()=>[l(r.$slots,"default")]),_:2},[r.$slots.header?{name:"header",fn:p(()=>[l(r.$slots,"header")]),key:"0"}:void 0,r.$slots.footer?{name:"footer",fn:p(()=>[l(r.$slots,"footer")]),key:"1"}:void 0]),1032,["header","collapsed","toggleable"]))}});h.__docgenInfo=Object.assign({displayName:h.name??h.__name},{exportName:"default",displayName:"CilPanel",type:1,props:[{name:"header",global:!1,description:"Header text of the panel.",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"collapsed",global:!1,description:"Whether the content is initially collapsed.",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"toggleable",global:!1,description:"Whether the panel can be toggled.",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"style",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"key",global:!1,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!1,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"toggle",description:"",tags:[],type:"[event: unknown]",signature:'(event: "toggle", event: unknown): void',declarations:[],schema:["unknown"]}],slots:[{name:"header",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}},{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}},{name:"footer",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"header",type:"string",description:"Header text of the panel.",declarations:[],schema:"string"},{name:"collapsed",type:"boolean",description:"Whether the content is initially collapsed.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"toggleable",type:"boolean",description:"Whether the panel can be toggled.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/lua-mota/Projects/frontend-paddock/packages/chassi/src/layout/panel/CilPanel.vue"});export{h as _};
