import{H as k,af as b,o as d,a as c,ai as P,al as w,m as l,b as m,e as o,g as x,q as z,f as O,O as T,P as v,M as S,Q as u,R as f}from"./iframe-f2lP7eFx.js";import{s as _}from"./index-DkqCTD3N.js";import{f as C}from"./index-ZhWAdK_X.js";var q=`
    .p-timeline {
        display: flex;
        flex-grow: 1;
        flex-direction: column;
        direction: ltr;
    }

    .p-timeline-left .p-timeline-event-opposite {
        text-align: right;
    }

    .p-timeline-left .p-timeline-event-content {
        text-align: left;
    }

    .p-timeline-right .p-timeline-event {
        flex-direction: row-reverse;
    }

    .p-timeline-right .p-timeline-event-opposite {
        text-align: left;
    }

    .p-timeline-right .p-timeline-event-content {
        text-align: right;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(even) {
        flex-direction: row-reverse;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(odd) .p-timeline-event-opposite {
        text-align: right;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(odd) .p-timeline-event-content {
        text-align: left;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(even) .p-timeline-event-opposite {
        text-align: left;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(even) .p-timeline-event-content {
        text-align: right;
    }

    .p-timeline-vertical .p-timeline-event-opposite,
    .p-timeline-vertical .p-timeline-event-content {
        padding: dt('timeline.vertical.event.content.padding');
    }

    .p-timeline-vertical .p-timeline-event-connector {
        width: dt('timeline.event.connector.size');
    }

    .p-timeline-event {
        display: flex;
        position: relative;
        min-height: dt('timeline.event.min.height');
    }

    .p-timeline-event:last-child {
        min-height: 0;
    }

    .p-timeline-event-opposite {
        flex: 1;
    }

    .p-timeline-event-content {
        flex: 1;
    }

    .p-timeline-event-separator {
        flex: 0;
        display: flex;
        align-items: center;
        flex-direction: column;
    }

    .p-timeline-event-marker {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        position: relative;
        align-self: baseline;
        border-width: dt('timeline.event.marker.border.width');
        border-style: solid;
        border-color: dt('timeline.event.marker.border.color');
        border-radius: dt('timeline.event.marker.border.radius');
        width: dt('timeline.event.marker.size');
        height: dt('timeline.event.marker.size');
        background: dt('timeline.event.marker.background');
    }

    .p-timeline-event-marker::before {
        content: ' ';
        border-radius: dt('timeline.event.marker.content.border.radius');
        width: dt('timeline.event.marker.content.size');
        height: dt('timeline.event.marker.content.size');
        background: dt('timeline.event.marker.content.background');
    }

    .p-timeline-event-marker::after {
        content: ' ';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: dt('timeline.event.marker.border.radius');
        box-shadow: dt('timeline.event.marker.content.inset.shadow');
    }

    .p-timeline-event-connector {
        flex-grow: 1;
        background: dt('timeline.event.connector.color');
    }

    .p-timeline-horizontal {
        flex-direction: row;
    }

    .p-timeline-horizontal .p-timeline-event {
        flex-direction: column;
        flex: 1;
    }

    .p-timeline-horizontal .p-timeline-event:last-child {
        flex: 0;
    }

    .p-timeline-horizontal .p-timeline-event-separator {
        flex-direction: row;
    }

    .p-timeline-horizontal .p-timeline-event-connector {
        width: 100%;
        height: dt('timeline.event.connector.size');
    }

    .p-timeline-horizontal .p-timeline-event-opposite,
    .p-timeline-horizontal .p-timeline-event-content {
        padding: dt('timeline.horizontal.event.content.padding');
    }

    .p-timeline-horizontal.p-timeline-alternate .p-timeline-event:nth-child(even) {
        flex-direction: column-reverse;
    }

    .p-timeline-bottom .p-timeline-event {
        flex-direction: column-reverse;
    }
`,K={root:function(n){var t=n.props;return["p-timeline p-component","p-timeline-"+t.align,"p-timeline-"+t.layout]},event:"p-timeline-event",eventOpposite:"p-timeline-event-opposite",eventSeparator:"p-timeline-event-separator",eventMarker:"p-timeline-event-marker",eventConnector:"p-timeline-event-connector",eventContent:"p-timeline-event-content"},N=k.extend({name:"timeline",style:q,classes:K}),B={name:"BaseTimeline",extends:_,props:{value:null,align:{mode:String,default:"left"},layout:{mode:String,default:"vertical"},dataKey:null},style:N,provide:function(){return{$pcTimeline:this,$parentInstance:this}}};function p(e){"@babel/helpers - typeof";return p=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},p(e)}function y(e,n,t){return(n=j(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function j(e){var n=R(e,"string");return p(n)=="symbol"?n:n+""}function R(e,n){if(p(e)!="object"||!e)return e;var t=e[Symbol.toPrimitive];if(t!==void 0){var r=t.call(e,n);if(p(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}var g={name:"Timeline",extends:B,inheritAttrs:!1,methods:{getKey:function(n,t){return this.dataKey?b(n,this.dataKey):t},getPTOptions:function(n,t){return this.ptm(n,{context:{index:t,count:this.value.length}})}},computed:{dataP:function(){return C(y(y({},this.layout,this.layout),this.align,this.align))}}},A=["data-p"],M=["data-p"],V=["data-p"],$=["data-p"],E=["data-p"],I=["data-p"],F=["data-p"];function H(e,n,t,r,L,i){return d(),c("div",l({class:e.cx("root")},e.ptmi("root"),{"data-p":i.dataP}),[(d(!0),c(P,null,w(e.value,function(s,a){return d(),c("div",l({key:i.getKey(s,a),class:e.cx("event")},{ref_for:!0},i.getPTOptions("event",a),{"data-p":i.dataP}),[m("div",l({class:e.cx("eventOpposite",{index:a})},{ref_for:!0},i.getPTOptions("eventOpposite",a),{"data-p":i.dataP}),[o(e.$slots,"opposite",{item:s,index:a})],16,V),m("div",l({class:e.cx("eventSeparator")},{ref_for:!0},i.getPTOptions("eventSeparator",a),{"data-p":i.dataP}),[o(e.$slots,"marker",{item:s,index:a},function(){return[m("div",l({class:e.cx("eventMarker")},{ref_for:!0},i.getPTOptions("eventMarker",a),{"data-p":i.dataP}),null,16,E)]}),a!==e.value.length-1?o(e.$slots,"connector",{key:0,item:s,index:a},function(){return[m("div",l({class:e.cx("eventConnector")},{ref_for:!0},i.getPTOptions("eventConnector",a),{"data-p":i.dataP}),null,16,I)]}):x("",!0)],16,$),m("div",l({class:e.cx("eventContent")},{ref_for:!0},i.getPTOptions("eventContent",a),{"data-p":i.dataP}),[o(e.$slots,"content",{item:s,index:a})],16,F)],16,M)}),128))],16,A)}g.render=H;const h=z({inheritAttrs:!1,__name:"CilTimeline",props:{value:{},align:{default:"left"},layout:{default:"vertical"}},setup(e){return(n,t)=>(d(),O(S(g),{class:"cil-timeline",value:e.value,align:e.align,layout:e.layout},T({_:2},[n.$slots.content?{name:"content",fn:v(r=>[o(n.$slots,"content",u(f(r)))]),key:"0"}:void 0,n.$slots.opposite?{name:"opposite",fn:v(r=>[o(n.$slots,"opposite",u(f(r)))]),key:"1"}:void 0,n.$slots.marker?{name:"marker",fn:v(r=>[o(n.$slots,"marker",u(f(r)))]),key:"2"}:void 0]),1032,["value","align","layout"]))}});h.__docgenInfo=Object.assign({displayName:h.name??h.__name},{exportName:"default",displayName:"CilTimeline",type:1,props:[{name:"layout",global:!1,description:"Orientation of the timeline.",tags:[],required:!1,type:'"vertical" | "horizontal"',declarations:[],schema:{kind:"enum",type:'"vertical" | "horizontal"',schema:['"vertical"','"horizontal"']},default:'"vertical"'},{name:"align",global:!1,description:"Alignment of the content relative to the timeline axis.",tags:[],required:!1,type:'"left" | "right" | "alternate"',declarations:[],schema:{kind:"enum",type:'"left" | "right" | "alternate"',schema:['"left"','"right"','"alternate"']},default:'"left"'},{name:"value",global:!1,description:"The array of timeline events.",tags:[],required:!1,type:"unknown[]",declarations:[],schema:{kind:"array",type:"unknown[]"}},{name:"style",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"key",global:!1,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!1,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[],slots:[{name:"content",type:"any",description:"",declarations:[],schema:"any"},{name:"opposite",type:"any",description:"",declarations:[],schema:"any"},{name:"marker",type:"any",description:"",declarations:[],schema:"any"}],exposed:[{name:"layout",type:'"vertical" | "horizontal"',description:"Orientation of the timeline.",declarations:[],schema:{kind:"enum",type:'"vertical" | "horizontal"',schema:['"vertical"','"horizontal"']}},{name:"align",type:'"left" | "right" | "alternate"',description:"Alignment of the content relative to the timeline axis.",declarations:[],schema:{kind:"enum",type:'"left" | "right" | "alternate"',schema:['"left"','"right"','"alternate"']}},{name:"value",type:"unknown[]",description:"The array of timeline events.",declarations:[],schema:{kind:"array",type:"unknown[]"}}],sourceFiles:"/home/lua-mota/Projects/frontend-paddock/packages/chassi/src/ui/data-display/timeline/CilTimeline.vue"});export{h as _};
