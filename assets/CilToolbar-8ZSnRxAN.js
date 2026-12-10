import{H as p,o as l,a as c,b as o,e as n,m as t,q as m,f as b,O as y,P as s,M as f}from"./iframe-f2lP7eFx.js";import{s as u}from"./index-DkqCTD3N.js";var g=`
    .p-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        padding: dt('toolbar.padding');
        background: dt('toolbar.background');
        border: 1px solid dt('toolbar.border.color');
        color: dt('toolbar.color');
        border-radius: dt('toolbar.border.radius');
        gap: dt('toolbar.gap');
    }

    .p-toolbar-start,
    .p-toolbar-center,
    .p-toolbar-end {
        display: flex;
        align-items: center;
    }
`,k={root:"p-toolbar p-component",start:"p-toolbar-start",center:"p-toolbar-center",end:"p-toolbar-end"},h=p.extend({name:"toolbar",style:g,classes:k}),v={name:"BaseToolbar",extends:u,props:{ariaLabelledby:{type:String,default:null}},style:h,provide:function(){return{$pcToolbar:this,$parentInstance:this}}},i={name:"Toolbar",extends:v,inheritAttrs:!1},$=["aria-labelledby"];function w(e,a,d,C,q,B){return l(),c("div",t({class:e.cx("root"),role:"toolbar","aria-labelledby":e.ariaLabelledby},e.ptmi("root")),[o("div",t({class:e.cx("start")},e.ptm("start")),[n(e.$slots,"start")],16),o("div",t({class:e.cx("center")},e.ptm("center")),[n(e.$slots,"center")],16),o("div",t({class:e.cx("end")},e.ptm("end")),[n(e.$slots,"end")],16)],16,$)}i.render=w;const r=m({inheritAttrs:!1,__name:"CilToolbar",setup(e){return(a,d)=>(l(),b(f(i),{class:"cil-toolbar"},y({_:2},[a.$slots.start?{name:"start",fn:s(()=>[n(a.$slots,"start")]),key:"0"}:void 0,a.$slots.center?{name:"center",fn:s(()=>[n(a.$slots,"center")]),key:"1"}:void 0,a.$slots.end?{name:"end",fn:s(()=>[n(a.$slots,"end")]),key:"2"}:void 0]),1024))}});r.__docgenInfo=Object.assign({displayName:r.name??r.__name},{exportName:"default",displayName:"CilToolbar",type:1,props:[{name:"style",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"key",global:!1,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!1,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[{name:"start",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}},{name:"center",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}},{name:"end",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[],sourceFiles:"/home/lua-mota/Projects/frontend-paddock/packages/chassi/src/layout/toolbar/CilToolbar.vue"});export{r as _};
