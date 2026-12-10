import{H as u,o as d,a as s,m as p,e as c,g as f,q as m,f as v,P as h,M as g}from"./iframe-f2lP7eFx.js";import{s as b}from"./index-DkqCTD3N.js";import{f as k}from"./index-ZhWAdK_X.js";var z=`
    .p-divider-horizontal {
        display: flex;
        width: 100%;
        position: relative;
        align-items: center;
        margin: dt('divider.horizontal.margin');
        padding: dt('divider.horizontal.padding');
    }

    .p-divider-horizontal:before {
        position: absolute;
        display: block;
        inset-block-start: 50%;
        inset-inline-start: 0;
        width: 100%;
        content: '';
        border-block-start: 1px solid dt('divider.border.color');
    }

    .p-divider-horizontal .p-divider-content {
        padding: dt('divider.horizontal.content.padding');
    }

    .p-divider-vertical {
        min-height: 100%;
        display: flex;
        position: relative;
        justify-content: center;
        margin: dt('divider.vertical.margin');
        padding: dt('divider.vertical.padding');
    }

    .p-divider-vertical:before {
        position: absolute;
        display: block;
        inset-block-start: 0;
        inset-inline-start: 50%;
        height: 100%;
        content: '';
        border-inline-start: 1px solid dt('divider.border.color');
    }

    .p-divider.p-divider-vertical .p-divider-content {
        padding: dt('divider.vertical.content.padding');
    }

    .p-divider-content {
        z-index: 1;
        background: dt('divider.content.background');
        color: dt('divider.content.color');
    }

    .p-divider-solid.p-divider-horizontal:before {
        border-block-start-style: solid;
    }

    .p-divider-solid.p-divider-vertical:before {
        border-inline-start-style: solid;
    }

    .p-divider-dashed.p-divider-horizontal:before {
        border-block-start-style: dashed;
    }

    .p-divider-dashed.p-divider-vertical:before {
        border-inline-start-style: dashed;
    }

    .p-divider-dotted.p-divider-horizontal:before {
        border-block-start-style: dotted;
    }

    .p-divider-dotted.p-divider-vertical:before {
        border-inline-start-style: dotted;
    }

    .p-divider-left:dir(rtl),
    .p-divider-right:dir(rtl) {
        flex-direction: row-reverse;
    }
`,P={root:function(n){var e=n.props;return{justifyContent:e.layout==="horizontal"?e.align==="center"||e.align===null?"center":e.align==="left"?"flex-start":e.align==="right"?"flex-end":null:null,alignItems:e.layout==="vertical"?e.align==="center"||e.align===null?"center":e.align==="top"?"flex-start":e.align==="bottom"?"flex-end":null:null}}},S={root:function(n){var e=n.props;return["p-divider p-component","p-divider-"+e.layout,"p-divider-"+e.type,{"p-divider-left":e.layout==="horizontal"&&(!e.align||e.align==="left")},{"p-divider-center":e.layout==="horizontal"&&e.align==="center"},{"p-divider-right":e.layout==="horizontal"&&e.align==="right"},{"p-divider-top":e.layout==="vertical"&&e.align==="top"},{"p-divider-center":e.layout==="vertical"&&(!e.align||e.align==="center")},{"p-divider-bottom":e.layout==="vertical"&&e.align==="bottom"}]},content:"p-divider-content"},x=u.extend({name:"divider",style:z,classes:S,inlineStyles:P}),w={name:"BaseDivider",extends:b,props:{align:{type:String,default:null},layout:{type:String,default:"horizontal"},type:{type:String,default:"solid"}},style:x,provide:function(){return{$pcDivider:this,$parentInstance:this}}};function i(t){"@babel/helpers - typeof";return i=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},i(t)}function a(t,n,e){return(n=_(n))in t?Object.defineProperty(t,n,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[n]=e,t}function _(t){var n=q(t,"string");return i(n)=="symbol"?n:n+""}function q(t,n){if(i(t)!="object"||!t)return t;var e=t[Symbol.toPrimitive];if(e!==void 0){var r=e.call(t,n);if(i(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(t)}var y={name:"Divider",extends:w,inheritAttrs:!1,computed:{dataP:function(){return k(a(a(a({},this.align,this.align),this.layout,this.layout),this.type,this.type))}}},C=["aria-orientation","data-p"],$=["data-p"];function j(t,n,e,r,D,l){return d(),s("div",p({class:t.cx("root"),style:t.sx("root"),role:"separator","aria-orientation":t.layout,"data-p":l.dataP},t.ptmi("root")),[t.$slots.default?(d(),s("div",p({key:0,class:t.cx("content"),"data-p":l.dataP},t.ptm("content")),[c(t.$slots,"default")],16,$)):f("",!0)],16,C)}y.render=j;const o=m({inheritAttrs:!1,__name:"CilDivider",props:{layout:{default:"horizontal"},align:{},type:{default:"solid"}},setup(t){return(n,e)=>(d(),v(g(y),{class:"cil-divider",layout:t.layout,align:t.align,type:t.type},{default:h(()=>[c(n.$slots,"default")]),_:3},8,["layout","align","type"]))}});o.__docgenInfo=Object.assign({displayName:o.name??o.__name},{exportName:"default",displayName:"CilDivider",type:1,props:[{name:"type",global:!1,description:"Style of the divider line.",tags:[],required:!1,type:'"solid" | "dashed" | "dotted"',declarations:[],schema:{kind:"enum",type:'"solid" | "dashed" | "dotted"',schema:['"solid"','"dashed"','"dotted"']},default:'"solid"'},{name:"layout",global:!1,description:"Orientation of the divider.",tags:[],required:!1,type:'"vertical" | "horizontal"',declarations:[],schema:{kind:"enum",type:'"vertical" | "horizontal"',schema:['"vertical"','"horizontal"']},default:'"horizontal"'},{name:"align",global:!1,description:"Alignment of the content inside the divider.",tags:[],required:!1,type:'"left" | "right" | "center" | "bottom" | "top"',declarations:[],schema:{kind:"enum",type:'"left" | "right" | "center" | "bottom" | "top"',schema:['"left"','"right"','"center"','"bottom"','"top"']}},{name:"style",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"key",global:!1,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!1,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[{name:"default",type:"{}",description:"",declarations:[],schema:{kind:"object",type:"{}"}}],exposed:[{name:"type",type:'"solid" | "dashed" | "dotted"',description:"Style of the divider line.",declarations:[],schema:{kind:"enum",type:'"solid" | "dashed" | "dotted"',schema:['"solid"','"dashed"','"dotted"']}},{name:"layout",type:'"vertical" | "horizontal"',description:"Orientation of the divider.",declarations:[],schema:{kind:"enum",type:'"vertical" | "horizontal"',schema:['"vertical"','"horizontal"']}},{name:"align",type:'"left" | "right" | "center" | "bottom" | "top"',description:"Alignment of the content inside the divider.",declarations:[],schema:{kind:"enum",type:'"left" | "right" | "center" | "bottom" | "top"',schema:['"left"','"right"','"center"','"bottom"','"top"']}}],sourceFiles:"/home/lua-mota/Projects/frontend-paddock/packages/chassi/src/layout/divider/CilDivider.vue"});export{o as _};
