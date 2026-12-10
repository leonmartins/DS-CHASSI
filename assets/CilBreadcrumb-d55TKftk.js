import{H as O,m as i,o as a,a as o,f as c,ad as x,ae as h,g as l,ac as v,aa as y,b,ai as g,al as M,e as P,U as k,q,P as L,M as N}from"./iframe-f2lP7eFx.js";import{s as R}from"./index-DUl-AhbH.js";import{s as I}from"./index-DkqCTD3N.js";import{_ as A}from"./CilIcon-Ch44HWWn.js";var U=`
    .p-breadcrumb {
        background: dt('breadcrumb.background');
        padding: dt('breadcrumb.padding');
        overflow-x: auto;
    }

    .p-breadcrumb-list {
        margin: 0;
        padding: 0;
        list-style-type: none;
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        gap: dt('breadcrumb.gap');
    }

    .p-breadcrumb-separator {
        display: flex;
        align-items: center;
        color: dt('breadcrumb.separator.color');
    }

    .p-breadcrumb-separator-icon:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-breadcrumb::-webkit-scrollbar {
        display: none;
    }

    .p-breadcrumb-item-link {
        text-decoration: none;
        display: flex;
        align-items: center;
        gap: dt('breadcrumb.item.gap');
        transition:
            background dt('breadcrumb.transition.duration'),
            color dt('breadcrumb.transition.duration'),
            outline-color dt('breadcrumb.transition.duration'),
            box-shadow dt('breadcrumb.transition.duration');
        border-radius: dt('breadcrumb.item.border.radius');
        outline-color: transparent;
        color: dt('breadcrumb.item.color');
    }

    .p-breadcrumb-item-link:focus-visible {
        box-shadow: dt('breadcrumb.item.focus.ring.shadow');
        outline: dt('breadcrumb.item.focus.ring.width') dt('breadcrumb.item.focus.ring.style') dt('breadcrumb.item.focus.ring.color');
        outline-offset: dt('breadcrumb.item.focus.ring.offset');
    }

    .p-breadcrumb-item-link:hover .p-breadcrumb-item-label {
        color: dt('breadcrumb.item.hover.color');
    }

    .p-breadcrumb-item-label {
        transition: inherit;
    }

    .p-breadcrumb-item-icon {
        color: dt('breadcrumb.item.icon.color');
        transition: inherit;
    }

    .p-breadcrumb-item-link:hover .p-breadcrumb-item-icon {
        color: dt('breadcrumb.item.icon.hover.color');
    }
`,V={root:"p-breadcrumb p-component",list:"p-breadcrumb-list",homeItem:"p-breadcrumb-home-item",separator:"p-breadcrumb-separator",separatorIcon:"p-breadcrumb-separator-icon",item:function(r){var t=r.instance;return["p-breadcrumb-item",{"p-disabled":t.disabled()}]},itemLink:"p-breadcrumb-item-link",itemIcon:"p-breadcrumb-item-icon",itemLabel:"p-breadcrumb-item-label"},j=O.extend({name:"breadcrumb",style:U,classes:V}),S={name:"BaseBreadcrumb",extends:I,props:{model:{type:Array,default:null},home:{type:null,default:null}},style:j,provide:function(){return{$pcBreadcrumb:this,$parentInstance:this}}},C={name:"BreadcrumbItem",hostName:"Breadcrumb",extends:I,props:{item:null,templates:null,index:null},methods:{onClick:function(r){this.item.command&&this.item.command({originalEvent:r,item:this.item})},visible:function(){return typeof this.item.visible=="function"?this.item.visible():this.item.visible!==!1},disabled:function(){return typeof this.item.disabled=="function"?this.item.disabled():this.item.disabled},label:function(){return typeof this.item.label=="function"?this.item.label():this.item.label},isCurrentUrl:function(){var r=this.item,t=r.to,s=r.url,m=typeof window<"u"?window.location.pathname:"";return t===m||s===m?"page":void 0}},computed:{ptmOptions:function(){return{context:{item:this.item,index:this.index}}},getMenuItemProps:function(){var r=this;return{action:i({class:this.cx("itemLink"),"aria-current":this.isCurrentUrl(),onClick:function(s){return r.onClick(s)}},this.ptm("itemLink",this.ptmOptions)),icon:i({class:[this.cx("icon"),this.item.icon]},this.ptm("icon",this.ptmOptions)),label:i({class:this.cx("label")},this.ptm("label",this.ptmOptions))}}}},E=["href","target","aria-current"];function z(e,r,t,s,m,n){return n.visible()?(a(),o("li",i({key:0,class:[e.cx("item"),t.item.class]},e.ptm("item",n.ptmOptions)),[t.templates.item?(a(),c(h(t.templates.item),{key:1,item:t.item,label:n.label(),props:n.getMenuItemProps},null,8,["item","label","props"])):(a(),o("a",i({key:0,href:t.item.url||"#",class:e.cx("itemLink"),target:t.item.target,"aria-current":n.isCurrentUrl(),onClick:r[0]||(r[0]=function(){return n.onClick&&n.onClick.apply(n,arguments)})},e.ptm("itemLink",n.ptmOptions)),[t.templates&&t.templates.itemicon?(a(),c(h(t.templates.itemicon),{key:0,item:t.item,class:x(e.cx("itemIcon",n.ptmOptions))},null,8,["item","class"])):t.item.icon?(a(),o("span",i({key:1,class:[e.cx("itemIcon"),t.item.icon]},e.ptm("itemIcon",n.ptmOptions)),null,16)):l("",!0),t.item.label?(a(),o("span",i({key:2,class:e.cx("itemLabel")},e.ptm("itemLabel",n.ptmOptions)),v(n.label()),17)):l("",!0)],16,E))],16)):l("",!0)}C.render=z;var B={name:"Breadcrumb",extends:S,inheritAttrs:!1,components:{BreadcrumbItem:C,ChevronRightIcon:R}};function D(e,r,t,s,m,n){var p=y("BreadcrumbItem"),w=y("ChevronRightIcon");return a(),o("nav",i({class:e.cx("root")},e.ptmi("root")),[b("ol",i({class:e.cx("list")},e.ptm("list")),[e.home?(a(),c(p,i({key:0,item:e.home,class:e.cx("homeItem"),templates:e.$slots,pt:e.pt,unstyled:e.unstyled},e.ptm("homeItem")),null,16,["item","class","templates","pt","unstyled"])):l("",!0),(a(!0),o(g,null,M(e.model,function(f,d){return a(),o(g,{key:f.label+"_"+d},[e.home||d!==0?(a(),o("li",i({key:0,class:e.cx("separator")},{ref_for:!0},e.ptm("separator")),[P(e.$slots,"separator",{},function(){return[k(w,i({"aria-hidden":"true",class:e.cx("separatorIcon")},{ref_for:!0},e.ptm("separatorIcon")),null,16,["class"])]})],16)):l("",!0),k(p,{item:f,index:d,templates:e.$slots,pt:e.pt,unstyled:e.unstyled},null,8,["item","index","templates","pt","unstyled"])],64)}),128))],16)],16)}B.render=D;const u=q({inheritAttrs:!1,__name:"CilBreadcrumb",props:{model:{},home:{}},setup(e){return(r,t)=>(a(),c(N(B),{class:"cil-breadcrumb",model:e.model,home:e.home},{item:L(({item:s,props:m})=>[b("a",i(m.action,{style:{display:"inline-flex","align-items":"center",gap:"4px","text-decoration":"none",color:"inherit"}}),[s.cilIcon?(a(),c(A,{key:0,style:{"font-size":"18px"},name:s.cilIcon},null,8,["name"])):l("",!0),b("span",null,v(s.label),1)],16)]),_:1},8,["model","home"]))}});u.__docgenInfo=Object.assign({displayName:u.name??u.__name},{exportName:"default",displayName:"CilBreadcrumb",type:1,props:[{name:"model",global:!1,description:"Array of breadcrumb items.",tags:[],required:!1,type:"MenuItem[]",declarations:[],schema:{kind:"array",type:"MenuItem[]"}},{name:"home",global:!1,description:"The home item displayed at the start of the breadcrumb.",tags:[],required:!1,type:"MenuItem",declarations:[],schema:{kind:"object",type:"MenuItem"}},{name:"style",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"key",global:!1,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!1,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"model",type:"MenuItem[]",description:"Array of breadcrumb items.",declarations:[],schema:{kind:"array",type:"MenuItem[]"}},{name:"home",type:"MenuItem",description:"The home item displayed at the start of the breadcrumb.",declarations:[],schema:{kind:"object",type:"MenuItem"}}],sourceFiles:"/home/lua-mota/Projects/frontend-paddock/packages/chassi/src/ui/navigation/breadcrumb/CilBreadcrumb.vue"});export{u as _};
