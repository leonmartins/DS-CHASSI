import{H as p,o,a as c,f as l,m as r,ae as y,g as d,e as m,b as f,ac as b,q as v,M as h}from"./iframe-f2lP7eFx.js";import{s as k}from"./index-DkqCTD3N.js";import{f as w}from"./index-ZhWAdK_X.js";var P=`
    .p-tag {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: dt('tag.primary.background');
        color: dt('tag.primary.color');
        font-size: dt('tag.font.size');
        font-weight: dt('tag.font.weight');
        padding: dt('tag.padding');
        border-radius: dt('tag.border.radius');
        gap: dt('tag.gap');
    }

    .p-tag-icon {
        font-size: dt('tag.icon.size');
        width: dt('tag.icon.size');
        height: dt('tag.icon.size');
    }

    .p-tag-rounded {
        border-radius: dt('tag.rounded.border.radius');
    }

    .p-tag-success {
        background: dt('tag.success.background');
        color: dt('tag.success.color');
    }

    .p-tag-info {
        background: dt('tag.info.background');
        color: dt('tag.info.color');
    }

    .p-tag-warn {
        background: dt('tag.warn.background');
        color: dt('tag.warn.color');
    }

    .p-tag-danger {
        background: dt('tag.danger.background');
        color: dt('tag.danger.color');
    }

    .p-tag-secondary {
        background: dt('tag.secondary.background');
        color: dt('tag.secondary.color');
    }

    .p-tag-contrast {
        background: dt('tag.contrast.background');
        color: dt('tag.contrast.color');
    }
`,S={root:function(n){var a=n.props;return["p-tag p-component",{"p-tag-info":a.severity==="info","p-tag-success":a.severity==="success","p-tag-warn":a.severity==="warn","p-tag-danger":a.severity==="danger","p-tag-secondary":a.severity==="secondary","p-tag-contrast":a.severity==="contrast","p-tag-rounded":a.rounded}]},icon:"p-tag-icon",label:"p-tag-label"},q=p.extend({name:"tag",style:P,classes:S}),C={name:"BaseTag",extends:k,props:{value:null,severity:null,rounded:Boolean,icon:String},style:q,provide:function(){return{$pcTag:this,$parentInstance:this}}};function t(e){"@babel/helpers - typeof";return t=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},t(e)}function $(e,n,a){return(n=T(n))in e?Object.defineProperty(e,n,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[n]=a,e}function T(e){var n=B(e,"string");return t(n)=="symbol"?n:n+""}function B(e,n){if(t(e)!="object"||!e)return e;var a=e[Symbol.toPrimitive];if(a!==void 0){var s=a.call(e,n);if(t(s)!="object")return s;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}var u={name:"Tag",extends:C,inheritAttrs:!1,computed:{dataP:function(){return w($({rounded:this.rounded},this.severity,this.severity))}}},N=["data-p"];function j(e,n,a,s,z,g){return o(),c("span",r({class:e.cx("root"),"data-p":g.dataP},e.ptmi("root")),[e.$slots.icon?(o(),l(y(e.$slots.icon),r({key:0,class:e.cx("icon")},e.ptm("icon")),null,16,["class"])):e.icon?(o(),c("span",r({key:1,class:[e.cx("icon"),e.icon]},e.ptm("icon")),null,16)):d("",!0),e.value!=null||e.$slots.default?m(e.$slots,"default",{key:2},function(){return[f("span",r({class:e.cx("label")},e.ptm("label")),b(e.value),17)]}):d("",!0)],16,N)}u.render=j;const i=v({inheritAttrs:!1,__name:"CilTag",props:{value:{},severity:{},rounded:{type:Boolean},icon:{}},setup(e){return(n,a)=>(o(),l(h(u),{class:"cil-tag",value:e.value,severity:e.severity,rounded:e.rounded,icon:e.icon},null,8,["value","severity","rounded","icon"]))}});i.__docgenInfo=Object.assign({displayName:i.name??i.__name},{exportName:"default",displayName:"CilTag",type:1,props:[{name:"value",global:!1,description:"Text content of the tag.",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"severity",global:!1,description:"Color variant of the tag.",tags:[],required:!1,type:'"info" | "secondary" | "success" | "warn" | "contrast" | "danger"',declarations:[],schema:{kind:"enum",type:'"info" | "secondary" | "success" | "warn" | "contrast" | "danger"',schema:['"info"','"secondary"','"success"','"warn"','"contrast"','"danger"']}},{name:"icon",global:!1,description:"Icon class name displayed before the value.",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"rounded",global:!1,description:"When true, renders with fully rounded corners.",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"style",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"key",global:!1,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!1,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"value",type:"string",description:"Text content of the tag.",declarations:[],schema:"string"},{name:"severity",type:'"info" | "secondary" | "success" | "warn" | "contrast" | "danger"',description:"Color variant of the tag.",declarations:[],schema:{kind:"enum",type:'"info" | "secondary" | "success" | "warn" | "contrast" | "danger"',schema:['"info"','"secondary"','"success"','"warn"','"contrast"','"danger"']}},{name:"icon",type:"string",description:"Icon class name displayed before the value.",declarations:[],schema:"string"},{name:"rounded",type:"boolean",description:"When true, renders with fully rounded corners.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/lua-mota/Projects/frontend-paddock/packages/chassi/src/ui/data-display/tag/CilTag.vue"});export{i as _};
