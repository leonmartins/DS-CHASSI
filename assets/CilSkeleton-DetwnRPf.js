import{H as d,o,a as c,m as p,q as m,f as u,M as f}from"./iframe-f2lP7eFx.js";import{s as h}from"./index-DkqCTD3N.js";import{f as y}from"./index-ZhWAdK_X.js";var g=`
    .p-skeleton {
        display: block;
        overflow: hidden;
        background: dt('skeleton.background');
        border-radius: dt('skeleton.border.radius');
    }

    .p-skeleton::after {
        content: '';
        animation: p-skeleton-animation 1.2s infinite;
        height: 100%;
        left: 0;
        position: absolute;
        right: 0;
        top: 0;
        transform: translateX(-100%);
        z-index: 1;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0), dt('skeleton.animation.background'), rgba(255, 255, 255, 0));
    }

    [dir='rtl'] .p-skeleton::after {
        animation-name: p-skeleton-animation-rtl;
    }

    .p-skeleton-circle {
        border-radius: 50%;
    }

    .p-skeleton-animation-none::after {
        animation: none;
    }

    @keyframes p-skeleton-animation {
        from {
            transform: translateX(-100%);
        }
        to {
            transform: translateX(100%);
        }
    }

    @keyframes p-skeleton-animation-rtl {
        from {
            transform: translateX(100%);
        }
        to {
            transform: translateX(-100%);
        }
    }
`,b={root:{position:"relative"}},k={root:function(t){var n=t.props;return["p-skeleton p-component",{"p-skeleton-circle":n.shape==="circle","p-skeleton-animation-none":n.animation==="none"}]}},v=d.extend({name:"skeleton",style:g,classes:k,inlineStyles:b}),S={name:"BaseSkeleton",extends:h,props:{shape:{type:String,default:"rectangle"},size:{type:String,default:null},width:{type:String,default:"100%"},height:{type:String,default:"1rem"},borderRadius:{type:String,default:null},animation:{type:String,default:"wave"}},style:v,provide:function(){return{$pcSkeleton:this,$parentInstance:this}}};function a(e){"@babel/helpers - typeof";return a=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},a(e)}function w(e,t,n){return(t=P(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function P(e){var t=R(e,"string");return a(t)=="symbol"?t:t+""}function R(e,t){if(a(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(a(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var l={name:"Skeleton",extends:S,inheritAttrs:!1,computed:{containerStyle:function(){return this.size?{width:this.size,height:this.size,borderRadius:this.borderRadius}:{width:this.width,height:this.height,borderRadius:this.borderRadius}},dataP:function(){return y(w({},this.shape,this.shape))}}},_=["data-p"];function q(e,t,n,r,C,s){return o(),c("div",p({class:e.cx("root"),style:[e.sx("root"),s.containerStyle],"aria-hidden":"true"},e.ptmi("root"),{"data-p":s.dataP}),null,16,_)}l.render=q;const i=m({inheritAttrs:!1,__name:"CilSkeleton",props:{width:{default:"100%"},height:{default:"1rem"},shape:{default:"rectangle"},borderRadius:{}},setup(e){return(t,n)=>(o(),u(f(l),{class:"cil-skeleton",width:e.width,height:e.height,shape:e.shape,"border-radius":e.borderRadius},null,8,["width","height","shape","border-radius"]))}});i.__docgenInfo=Object.assign({displayName:i.name??i.__name},{exportName:"default",displayName:"CilSkeleton",type:1,props:[{name:"shape",global:!1,description:"Shape of the placeholder.",tags:[],required:!1,type:'"circle" | "rectangle"',declarations:[],schema:{kind:"enum",type:'"circle" | "rectangle"',schema:['"circle"','"rectangle"']},default:'"rectangle"'},{name:"width",global:!1,description:"Width of the placeholder.",tags:[],required:!1,type:"string",declarations:[],schema:"string",default:'"100%"'},{name:"height",global:!1,description:"Height of the placeholder.",tags:[],required:!1,type:"string",declarations:[],schema:"string",default:'"1rem"'},{name:"borderRadius",global:!1,description:"Custom border radius.",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"style",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"key",global:!1,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!1,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"shape",type:'"circle" | "rectangle"',description:"Shape of the placeholder.",declarations:[],schema:{kind:"enum",type:'"circle" | "rectangle"',schema:['"circle"','"rectangle"']}},{name:"width",type:"string",description:"Width of the placeholder.",declarations:[],schema:"string"},{name:"height",type:"string",description:"Height of the placeholder.",declarations:[],schema:"string"},{name:"borderRadius",type:"string",description:"Custom border radius.",declarations:[],schema:"string"}],sourceFiles:"/home/lua-mota/Projects/frontend-paddock/packages/chassi/src/ui/feedback/skeleton/CilSkeleton.vue"});export{i as _};
