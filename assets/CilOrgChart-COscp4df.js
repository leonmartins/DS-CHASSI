import{H as x,aM as k,aa as w,o as i,a as c,b as l,Q as z,m as r,f as p,ae as m,g as h,ai as f,al as v,U as K,R as O,q as j,O as B,P as M,M as R,e as D}from"./iframe-f2lP7eFx.js";import{s as P}from"./index-DkqCTD3N.js";import{s as I}from"./index-BsAK6QYO.js";import{s as q}from"./index-muHaXUzt.js";var E=`
    .p-organizationchart-table {
        border-spacing: 0;
        border-collapse: separate;
        margin: 0 auto;
    }

    .p-organizationchart-table > tbody > tr > td {
        text-align: center;
        vertical-align: top;
        padding: 0 dt('organizationchart.gutter');
    }

    .p-organizationchart-node {
        display: inline-block;
        position: relative;
        border: 1px solid dt('organizationchart.node.border.color');
        background: dt('organizationchart.node.background');
        color: dt('organizationchart.node.color');
        padding: dt('organizationchart.node.padding');
        border-radius: dt('organizationchart.node.border.radius');
        transition:
            background dt('organizationchart.transition.duration'),
            border-color dt('organizationchart.transition.duration'),
            color dt('organizationchart.transition.duration'),
            box-shadow dt('organizationchart.transition.duration');
    }

    .p-organizationchart-node:has(.p-organizationchart-node-toggle-button) {
        padding: dt('organizationchart.node.toggleable.padding');
    }

    .p-organizationchart-node.p-organizationchart-node-selectable:not(.p-organizationchart-node-selected):hover {
        background: dt('organizationchart.node.hover.background');
        color: dt('organizationchart.node.hover.color');
    }

    .p-organizationchart-node-selected {
        background: dt('organizationchart.node.selected.background');
        color: dt('organizationchart.node.selected.color');
    }

    .p-organizationchart-node-toggle-button {
        position: absolute;
        inset-block-end: calc(-1 * calc(dt('organizationchart.node.toggle.button.size') / 2));
        margin-inline-start: calc(-1 * calc(dt('organizationchart.node.toggle.button.size') / 2));
        z-index: 2;
        inset-inline-start: 50%;
        user-select: none;
        cursor: pointer;
        width: dt('organizationchart.node.toggle.button.size');
        height: dt('organizationchart.node.toggle.button.size');
        text-decoration: none;
        background: dt('organizationchart.node.toggle.button.background');
        color: dt('organizationchart.node.toggle.button.color');
        border-radius: dt('organizationchart.node.toggle.button.border.radius');
        border: 1px solid dt('organizationchart.node.toggle.button.border.color');
        display: inline-flex;
        justify-content: center;
        align-items: center;
        outline-color: transparent;
        transition:
            background dt('organizationchart.transition.duration'),
            color dt('organizationchart.transition.duration'),
            border-color dt('organizationchart.transition.duration'),
            outline-color dt('organizationchart.transition.duration'),
            box-shadow dt('organizationchart.transition.duration');
    }

    .p-organizationchart-node-toggle-button:hover {
        background: dt('organizationchart.node.toggle.button.hover.background');
        color: dt('organizationchart.node.toggle.button.hover.color');
    }

    .p-organizationchart-node-toggle-button:focus-visible {
        box-shadow: dt('organizationchart.node.toggle.button.focus.ring.shadow');
        outline: dt('organizationchart.node.toggle.button.focus.ring.width') dt('organizationchart.node.toggle.button.focus.ring.style') dt('organizationchart.node.toggle.button.focus.ring.color');
        outline-offset: dt('organizationchart.node.toggle.button.focus.ring.offset');
    }

    .p-organizationchart-node-toggle-button-icon {
        position: relative;
        inset-block-start: 1px;
    }

    .p-organizationchart-connector-down {
        margin: 0 auto;
        height: dt('organizationchart.connector.height');
        width: 1px;
        background: dt('organizationchart.connector.color');
    }

    .p-organizationchart-connector-right {
        border-radius: 0;
    }

    .p-organizationchart-connector-left {
        border-radius: 0;
        border-inline-end: 1px solid dt('organizationchart.connector.color');
    }

    .p-organizationchart-connector-top {
        border-block-start: 1px solid dt('organizationchart.connector.color');
    }

    .p-organizationchart-node-selectable {
        cursor: pointer;
    }

    .p-organizationchart-connectors :nth-child(1 of .p-organizationchart-connector-left) {
        border-inline-end: 0 none;
    }

    .p-organizationchart-connectors :nth-last-child(1 of .p-organizationchart-connector-left) {
        border-start-end-radius: dt('organizationchart.connector.border.radius');
    }

    .p-organizationchart-connectors :nth-child(1 of .p-organizationchart-connector-right) {
        border-inline-start: 1px solid dt('organizationchart.connector.color');
        border-start-start-radius: dt('organizationchart.connector.border.radius');
    }
`,L={root:"p-organizationchart p-component",table:"p-organizationchart-table",node:function(n){var t=n.instance;return["p-organizationchart-node",{"p-organizationchart-node-selectable":t.selectable,"p-organizationchart-node-selected":t.selected}]},nodeToggleButton:function(n){var t=n.instance;return["p-organizationchart-node-toggle-button",{"p-disabled":!t.selectable}]},nodeToggleButtonIcon:"p-organizationchart-node-toggle-button-icon",connectors:"p-organizationchart-connectors",connectorDown:"p-organizationchart-connector-down",connectorLeft:function(n){var t=n.index;return["p-organizationchart-connector-left",{"p-organizationchart-connector-top":t!==0}]},connectorRight:function(n){var t=n.props,a=n.index;return["p-organizationchart-connector-right",{"p-organizationchart-connector-top":a!==t.node.children.length-1}]},nodeChildren:"p-organizationchart-node-children"},V=x.extend({name:"organizationchart",style:E,classes:L}),U={name:"BaseOrganizationChart",extends:P,props:{value:{type:null,default:null},selectionKeys:{type:null,default:null},selectionMode:{type:String,default:null},collapsible:{type:Boolean,default:!1},collapsedKeys:{type:null,default:null}},style:V,provide:function(){return{$pcOrganizationChart:this,$parentInstance:this}}},T={name:"OrganizationChartNode",hostName:"OrganizationChart",extends:P,emits:["node-click","node-toggle"],props:{node:{type:null,default:null},templates:{type:null,default:null},collapsible:{type:Boolean,default:!1},collapsedKeys:{type:null,default:null},selectionKeys:{type:null,default:null},selectionMode:{type:String,default:null}},methods:{getPTOptions:function(n){return this.ptm(n,{context:{expanded:this.expanded,selectable:this.selectable,selected:this.selected,toggleable:this.toggleable,active:this.selected}})},getNodeOptions:function(n,t){return this.ptm(t,{context:{lineTop:n}})},onNodeClick:function(n){k(n.target,"data-pc-section","nodetogglebutton")||k(n.target,"data-pc-section","nodetogglebuttonicon")||this.selectionMode&&this.$emit("node-click",this.node)},onChildNodeClick:function(n){this.$emit("node-click",n)},toggleNode:function(){this.$emit("node-toggle",this.node)},onChildNodeToggle:function(n){this.$emit("node-toggle",n)},onKeydown:function(n){(n.code==="Enter"||n.code==="NumpadEnter"||n.code==="Space")&&(this.toggleNode(),n.preventDefault())}},computed:{leaf:function(){return this.node.leaf===!1?!1:!(this.node.children&&this.node.children.length)},colspan:function(){return this.node.children&&this.node.children.length?this.node.children.length*2:null},childStyle:function(){return{visibility:!this.leaf&&this.expanded?"inherit":"hidden"}},expanded:function(){return this.collapsedKeys[this.node.key]===void 0},selectable:function(){return this.selectionMode&&this.node.selectable!==!1},selected:function(){return this.selectable&&this.selectionKeys&&this.selectionKeys[this.node.key]===!0},toggleable:function(){return this.collapsible&&this.node.collapsible!==!1&&!this.leaf}},components:{ChevronDownIcon:I,ChevronUpIcon:q}},A=["colspan"],F=["colspan"],H=["colspan"];function Q(e,n,t,a,d,o){var y=w("OrganizationChartNode",!0);return i(),c("table",r({class:e.cx("table")},e.ptm("table")),[l("tbody",z(O(e.ptm("body"))),[t.node?(i(),c("tr",z(r({key:0},e.ptm("row"))),[l("td",r({colspan:o.colspan},e.ptm("cell")),[l("div",r({class:[e.cx("node"),t.node.styleClass],onClick:n[2]||(n[2]=function(){return o.onNodeClick&&o.onNodeClick.apply(o,arguments)})},o.getPTOptions("node")),[(i(),p(m(t.templates[t.node.type]||t.templates.default),{node:t.node},null,8,["node"])),o.toggleable?(i(),c("a",r({key:0,tabindex:"0",class:e.cx("nodeToggleButton"),onClick:n[0]||(n[0]=function(){return o.toggleNode&&o.toggleNode.apply(o,arguments)}),onKeydown:n[1]||(n[1]=function(){return o.onKeydown&&o.onKeydown.apply(o,arguments)})},o.getPTOptions("nodeToggleButton")),[t.templates.toggleicon||t.templates.togglericon?(i(),p(m(t.templates.toggleicon||t.templates.togglericon),r({key:0,expanded:o.expanded,class:e.cx("nodeToggleButtonIcon")},o.getPTOptions("nodeToggleButtonIcon")),null,16,["expanded","class"])):(i(),p(m(o.expanded?"ChevronDownIcon":"ChevronUpIcon"),r({key:1,class:e.cx("nodeToggleButtonIcon")},o.getPTOptions("nodeToggleButtonIcon")),null,16,["class"]))],16)):h("",!0)],16)],16,A)],16)):h("",!0),l("tr",r({style:o.childStyle,class:e.cx("connectors")},e.ptm("connectors")),[l("td",r({colspan:o.colspan},e.ptm("lineCell")),[l("div",r({class:e.cx("connectorDown")},e.ptm("connectorDown")),null,16)],16,F)],16),l("tr",r({style:o.childStyle,class:e.cx("connectors")},e.ptm("connectors")),[t.node.children&&t.node.children.length===1?(i(),c("td",r({key:0,colspan:o.colspan},e.ptm("lineCell")),[l("div",r({class:e.cx("connectorDown")},e.ptm("connectorDown")),null,16)],16,H)):h("",!0),t.node.children&&t.node.children.length>1?(i(!0),c(f,{key:1},v(t.node.children,function(g,u){return i(),c(f,{key:g.key},[l("td",r({class:e.cx("connectorLeft",{index:u})},{ref_for:!0},o.getNodeOptions(u!==0,"connectorLeft"))," ",16),l("td",r({class:e.cx("connectorRight",{index:u})},{ref_for:!0},o.getNodeOptions(u!==t.node.children.length-1,"connectorRight"))," ",16)],64)}),128)):h("",!0)],16),l("tr",r({style:o.childStyle,class:e.cx("nodeChildren")},e.ptm("nodeChildren")),[(i(!0),c(f,null,v(t.node.children,function(g){return i(),c("td",r({key:g.key,colspan:"2"},{ref_for:!0},e.ptm("nodeCell")),[K(y,{node:g,templates:t.templates,collapsedKeys:t.collapsedKeys,onNodeToggle:o.onChildNodeToggle,collapsible:t.collapsible,selectionMode:t.selectionMode,selectionKeys:t.selectionKeys,onNodeClick:o.onChildNodeClick,pt:e.pt,unstyled:e.unstyled},null,8,["node","templates","collapsedKeys","onNodeToggle","collapsible","selectionMode","selectionKeys","onNodeClick","pt","unstyled"])],16)}),128))],16)],16)],16)}T.render=Q;function s(e){"@babel/helpers - typeof";return s=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},s(e)}function C(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);n&&(a=a.filter(function(d){return Object.getOwnPropertyDescriptor(e,d).enumerable})),t.push.apply(t,a)}return t}function N(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?C(Object(t),!0).forEach(function(a){G(e,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):C(Object(t)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(t,a))})}return e}function G(e,n,t){return(n=J(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function J(e){var n=W(e,"string");return s(n)=="symbol"?n:n+""}function W(e,n){if(s(e)!="object"||!e)return e;var t=e[Symbol.toPrimitive];if(t!==void 0){var a=t.call(e,n);if(s(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}var S={name:"OrganizationChart",extends:U,inheritAttrs:!1,emits:["node-unselect","node-select","update:selectionKeys","node-expand","node-collapse","update:collapsedKeys"],data:function(){return{d_collapsedKeys:this.collapsedKeys||{}}},watch:{collapsedKeys:function(n){this.d_collapsedKeys=n}},methods:{onNodeClick:function(n){var t=n.key;if(this.selectionMode){var a=this.selectionKeys?N({},this.selectionKeys):{};a[t]?(delete a[t],this.$emit("node-unselect",n)):(this.selectionMode==="single"&&(a={}),a[t]=!0,this.$emit("node-select",n)),this.$emit("update:selectionKeys",a)}},onNodeToggle:function(n){var t=n.key;this.d_collapsedKeys[t]?(delete this.d_collapsedKeys[t],this.$emit("node-expand",n)):(this.d_collapsedKeys[t]=!0,this.$emit("node-collapse",n)),this.d_collapsedKeys=N({},this.d_collapsedKeys),this.$emit("update:collapsedKeys",this.d_collapsedKeys)}},components:{OrganizationChartNode:T}};function X(e,n,t,a,d,o){var y=w("OrganizationChartNode");return i(),c("div",r({class:e.cx("root")},e.ptmi("root")),[K(y,{node:e.value,templates:e.$slots,onNodeToggle:o.onNodeToggle,collapsedKeys:d.d_collapsedKeys,collapsible:e.collapsible,onNodeClick:o.onNodeClick,selectionMode:e.selectionMode,selectionKeys:e.selectionKeys,pt:e.pt,unstyled:e.unstyled},null,8,["node","templates","onNodeToggle","collapsedKeys","collapsible","onNodeClick","selectionMode","selectionKeys","pt","unstyled"])],16)}S.render=X;const b=j({inheritAttrs:!1,__name:"CilOrgChart",props:{value:{},selectionMode:{},selectionKeys:{}},emits:["node-select","node-unselect"],setup(e,{emit:n}){const t=n;return(a,d)=>(i(),p(R(S),{class:"cil-org-chart",value:e.value,"selection-mode":e.selectionMode,"selection-keys":e.selectionKeys,onNodeSelect:d[0]||(d[0]=o=>t("node-select",o)),onNodeUnselect:d[1]||(d[1]=o=>t("node-unselect",o))},B({_:2},[a.$slots.default?{name:"default",fn:M(o=>[D(a.$slots,"default",z(O(o)))]),key:"0"}:void 0]),1032,["value","selection-mode","selection-keys"]))}});b.__docgenInfo=Object.assign({displayName:b.name??b.__name},{exportName:"default",displayName:"CilOrgChart",type:1,props:[{name:"value",global:!1,description:"The tree data model (root node with nested children).",tags:[],required:!1,type:"Record<string, unknown>",declarations:[],schema:"Record<string, unknown>"},{name:"selectionMode",global:!1,description:"Selection mode.",tags:[],required:!1,type:'"single" | "multiple"',declarations:[],schema:{kind:"enum",type:'"single" | "multiple"',schema:['"single"','"multiple"']}},{name:"selectionKeys",global:!1,description:"Keys of selected nodes (v-model:selectionKeys).",tags:[],required:!1,type:"Record<string, boolean>",declarations:[],schema:"Record<string, boolean>"},{name:"style",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"key",global:!1,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!1,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"node-select",description:"",tags:[],type:"[node: unknown]",signature:'(event: "node-select", node: unknown): void',declarations:[],schema:["unknown"]},{name:"node-unselect",description:"",tags:[],type:"[node: unknown]",signature:'(event: "node-unselect", node: unknown): void',declarations:[],schema:["unknown"]}],slots:[{name:"default",type:"any",description:"",declarations:[],schema:"any"}],exposed:[{name:"value",type:"Record<string, unknown>",description:"The tree data model (root node with nested children).",declarations:[],schema:"Record<string, unknown>"},{name:"selectionMode",type:'"single" | "multiple"',description:"Selection mode.",declarations:[],schema:{kind:"enum",type:'"single" | "multiple"',schema:['"single"','"multiple"']}},{name:"selectionKeys",type:"Record<string, boolean>",description:"Keys of selected nodes (v-model:selectionKeys).",declarations:[],schema:"Record<string, boolean>"}],sourceFiles:"/home/lua-mota/Projects/frontend-paddock/packages/chassi/src/ui/data-display/org-chart/CilOrgChart.vue"});export{b as _};
