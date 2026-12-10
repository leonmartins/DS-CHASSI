import{H as C,o,a as i,ai as h,al as v,m as s,e as p,ad as P,b as k,ac as g,aa as G,g as b,U as y,q as I,f as N,M as q}from"./iframe-f2lP7eFx.js";import{s as z}from"./index-DkqCTD3N.js";import{f as M}from"./index-ZhWAdK_X.js";var $=`
    .p-metergroup {
        display: flex;
        gap: dt('metergroup.gap');
    }

    .p-metergroup-meters {
        display: flex;
        background: dt('metergroup.meters.background');
        border-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-label-list {
        display: flex;
        flex-wrap: wrap;
        margin: 0;
        padding: 0;
        list-style-type: none;
    }

    .p-metergroup-label {
        display: inline-flex;
        align-items: center;
        gap: dt('metergroup.label.gap');
    }

    .p-metergroup-label-marker {
        display: inline-flex;
        width: dt('metergroup.label.marker.size');
        height: dt('metergroup.label.marker.size');
        border-radius: 100%;
    }

    .p-metergroup-label-icon {
        font-size: dt('metergroup.label.icon.size');
        width: dt('metergroup.label.icon.size');
        height: dt('metergroup.label.icon.size');
    }

    .p-metergroup-horizontal {
        flex-direction: column;
    }

    .p-metergroup-label-list-horizontal {
        gap: dt('metergroup.label.list.horizontal.gap');
    }

    .p-metergroup-horizontal .p-metergroup-meters {
        height: dt('metergroup.meters.size');
    }

    .p-metergroup-horizontal .p-metergroup-meter:first-of-type {
        border-start-start-radius: dt('metergroup.border.radius');
        border-end-start-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-horizontal .p-metergroup-meter:last-of-type {
        border-start-end-radius: dt('metergroup.border.radius');
        border-end-end-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-vertical {
        flex-direction: row;
    }

    .p-metergroup-label-list-vertical {
        flex-direction: column;
        gap: dt('metergroup.label.list.vertical.gap');
    }

    .p-metergroup-vertical .p-metergroup-meters {
        flex-direction: column;
        width: dt('metergroup.meters.size');
        height: 100%;
    }

    .p-metergroup-vertical .p-metergroup-label-list {
        align-items: flex-start;
    }

    .p-metergroup-vertical .p-metergroup-meter:first-of-type {
        border-start-start-radius: dt('metergroup.border.radius');
        border-start-end-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-vertical .p-metergroup-meter:last-of-type {
        border-end-start-radius: dt('metergroup.border.radius');
        border-end-end-radius: dt('metergroup.border.radius');
    }
`,j={root:function(t){var r=t.props;return["p-metergroup p-component",{"p-metergroup-horizontal":r.orientation==="horizontal","p-metergroup-vertical":r.orientation==="vertical"}]},meters:"p-metergroup-meters",meter:"p-metergroup-meter",labelList:function(t){var r=t.props;return["p-metergroup-label-list",{"p-metergroup-label-list-vertical":r.labelOrientation==="vertical","p-metergroup-label-list-horizontal":r.labelOrientation==="horizontal"}]},label:"p-metergroup-label",labelIcon:"p-metergroup-label-icon",labelMarker:"p-metergroup-label-marker",labelText:"p-metergroup-label-text"},L=C.extend({name:"metergroup",style:$,classes:j}),V={name:"MeterGroup",extends:z,props:{value:{type:Array,default:null},min:{type:Number,default:0},max:{type:Number,default:100},orientation:{type:String,default:"horizontal"},labelPosition:{type:String,default:"end"},labelOrientation:{type:String,default:"horizontal"}},style:L,provide:function(){return{$pcMeterGroup:this,$parentInstance:this}}};function m(e){"@babel/helpers - typeof";return m=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},m(e)}function A(e,t,r){return(t=T(t))in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function T(e){var t=x(e,"string");return m(t)=="symbol"?t:t+""}function x(e,t){if(m(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(m(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var O={name:"MeterGroupLabel",hostName:"MeterGroup",extends:z,inheritAttrs:!1,inject:["$pcMeterGroup"],props:{value:{type:Array,default:null},labelPosition:{type:String,default:"end"},labelOrientation:{type:String,default:"horizontal"}},computed:{dataP:function(){return M(A({},this.$pcMeterGroup.labelOrientation,this.$pcMeterGroup.labelOrientation))}}},B=["data-p"];function E(e,t,r,n,w,a){return o(),i("ol",s({class:e.cx("labelList"),"data-p":a.dataP},e.ptm("labelList")),[(o(!0),i(h,null,v(r.value,function(l,u){return o(),i("li",s({key:u+"_label",class:e.cx("label")},{ref_for:!0},e.ptm("label")),[p(e.$slots,"icon",{value:l,class:P(e.cx("labelIcon"))},function(){return[l.icon?(o(),i("i",s({key:0,class:[l.icon,e.cx("labelIcon")],style:{color:l.color}},{ref_for:!0},e.ptm("labelIcon")),null,16)):(o(),i("span",s({key:1,class:e.cx("labelMarker"),style:{backgroundColor:l.color}},{ref_for:!0},e.ptm("labelMarker")),null,16))]}),k("span",s({class:e.cx("labelText")},{ref_for:!0},e.ptm("labelText")),g(l.label)+" ("+g(e.$parentInstance.percentValue(l.value))+")",17)],16)}),128))],16,B)}O.render=E;function d(e){"@babel/helpers - typeof";return d=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},d(e)}function K(e,t,r){return(t=R(t))in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function R(e){var t=F(e,"string");return d(t)=="symbol"?t:t+""}function F(e,t){if(d(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(d(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var S={name:"MeterGroup",extends:V,inheritAttrs:!1,methods:{getPTOptions:function(t,r,n){return this.ptm(t,{context:{value:r,index:n}})},percent:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,r=(t-this.min)/(this.max-this.min)*100;return Math.max(0,Math.min(100,r))},roundedPercent:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return Math.round(this.percent(t))},percentValue:function(t){return this.roundedPercent(t)+"%"},meterCalculatedStyles:function(t){return{backgroundColor:t.color,width:this.orientation==="horizontal"&&this.percent(t.value)+"%",height:this.orientation==="vertical"&&this.percent(t.value)+"%"}}},computed:{totalPercent:function(){return this.roundedPercent(this.value.reduce(function(t,r){return t+r.value},0))},percentages:function(){var t=0,r=[];return this.value.forEach(function(n){t+=n.value,r.push(t)}),r},dataP:function(){return M(K({},this.orientation,this.orientation))}},components:{MeterGroupLabel:O}},W=["aria-valuemin","aria-valuemax","aria-valuenow","data-p"],D=["data-p"],H=["data-p"];function U(e,t,r,n,w,a){var l=G("MeterGroupLabel");return o(),i("div",s({class:e.cx("root"),role:"meter","aria-valuemin":e.min,"aria-valuemax":e.max,"aria-valuenow":a.totalPercent,"data-p":a.dataP},e.ptmi("root")),[e.labelPosition==="start"?p(e.$slots,"label",{key:0,value:e.value,totalPercent:a.totalPercent,percentages:a.percentages},function(){return[y(l,{value:e.value,labelPosition:e.labelPosition,labelOrientation:e.labelOrientation,unstyled:e.unstyled,pt:e.pt},null,8,["value","labelPosition","labelOrientation","unstyled","pt"])]}):b("",!0),p(e.$slots,"start",{value:e.value,totalPercent:a.totalPercent,percentages:a.percentages}),k("div",s({class:e.cx("meters"),"data-p":a.dataP},e.ptm("meters")),[(o(!0),i(h,null,v(e.value,function(u,c){return p(e.$slots,"meter",{key:c,value:u,index:c,class:P(e.cx("meter")),orientation:e.orientation,size:a.percentValue(u.value),totalPercent:a.totalPercent},function(){return[a.roundedPercent(u.value)?(o(),i("span",s({key:0,class:e.cx("meter"),style:a.meterCalculatedStyles(u),"data-p":a.dataP},{ref_for:!0},a.getPTOptions("meter",u,c)),null,16,H)):b("",!0)]})}),128))],16,D),p(e.$slots,"end",{value:e.value,totalPercent:a.totalPercent,percentages:a.percentages}),e.labelPosition==="end"?p(e.$slots,"label",{key:1,value:e.value,totalPercent:a.totalPercent,percentages:a.percentages},function(){return[y(l,{value:e.value,labelPosition:e.labelPosition,labelOrientation:e.labelOrientation,unstyled:e.unstyled,pt:e.pt},null,8,["value","labelPosition","labelOrientation","unstyled","pt"])]}):b("",!0)],16,W)}S.render=U;const f=I({inheritAttrs:!1,__name:"CilMeterGroup",props:{value:{},min:{default:0},max:{default:100},labelPosition:{default:"end"},labelOrientation:{default:"horizontal"}},setup(e){return(t,r)=>(o(),N(q(S),{class:"cil-meter-group",value:e.value,min:e.min,max:e.max,"label-position":e.labelPosition,"label-orientation":e.labelOrientation},null,8,["value","min","max","label-position","label-orientation"]))}});f.__docgenInfo=Object.assign({displayName:f.name??f.__name},{exportName:"default",displayName:"CilMeterGroup",type:1,props:[{name:"min",global:!1,description:"Minimum value boundary.",tags:[],required:!1,type:"number",declarations:[],schema:"number",default:"0"},{name:"max",global:!1,description:"Maximum value boundary.",tags:[],required:!1,type:"number",declarations:[],schema:"number",default:"100"},{name:"labelPosition",global:!1,description:"Whether labels are shown before or after the meters.",tags:[],required:!1,type:'"end" | "start"',declarations:[],schema:{kind:"enum",type:'"end" | "start"',schema:['"end"','"start"']},default:'"end"'},{name:"labelOrientation",global:!1,description:"Orientation of the label list.",tags:[],required:!1,type:'"vertical" | "horizontal"',declarations:[],schema:{kind:"enum",type:'"vertical" | "horizontal"',schema:['"vertical"','"horizontal"']},default:'"horizontal"'},{name:"value",global:!1,description:"Array of meter segments to display.",tags:[],required:!1,type:"MeterItem[]",declarations:[],schema:{kind:"array",type:"MeterItem[]"}},{name:"style",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"key",global:!1,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!1,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[],exposed:[{name:"min",type:"number",description:"Minimum value boundary.",declarations:[],schema:"number"},{name:"max",type:"number",description:"Maximum value boundary.",declarations:[],schema:"number"},{name:"labelPosition",type:'"end" | "start"',description:"Whether labels are shown before or after the meters.",declarations:[],schema:{kind:"enum",type:'"end" | "start"',schema:['"end"','"start"']}},{name:"labelOrientation",type:'"vertical" | "horizontal"',description:"Orientation of the label list.",declarations:[],schema:{kind:"enum",type:'"vertical" | "horizontal"',schema:['"vertical"','"horizontal"']}},{name:"value",type:"MeterItem[]",description:"Array of meter segments to display.",declarations:[],schema:{kind:"array",type:"MeterItem[]"}}],sourceFiles:"/home/lua-mota/Projects/frontend-paddock/packages/chassi/src/ui/feedback/meter-group/CilMeterGroup.vue"});export{f as _};
