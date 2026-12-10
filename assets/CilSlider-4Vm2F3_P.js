import{H as p,a2 as c,aO as y,aZ as v,aV as k,o,a as u,b as w,m as l,g as h,q as S,f as D,M as P}from"./iframe-f2lP7eFx.js";import{s as E}from"./index-Y8h1YVE-.js";import{f as L}from"./index-ZhWAdK_X.js";var V=`
    .p-slider {
        display: block;
        position: relative;
        background: dt('slider.track.background');
        border-radius: dt('slider.track.border.radius');
    }

    .p-slider-handle {
        cursor: grab;
        touch-action: none;
        user-select: none;
        display: flex;
        justify-content: center;
        align-items: center;
        height: dt('slider.handle.height');
        width: dt('slider.handle.width');
        background: dt('slider.handle.background');
        border-radius: dt('slider.handle.border.radius');
        transition:
            background dt('slider.transition.duration'),
            color dt('slider.transition.duration'),
            border-color dt('slider.transition.duration'),
            box-shadow dt('slider.transition.duration'),
            outline-color dt('slider.transition.duration');
        outline-color: transparent;
    }

    .p-slider-handle::before {
        content: '';
        width: dt('slider.handle.content.width');
        height: dt('slider.handle.content.height');
        display: block;
        background: dt('slider.handle.content.background');
        border-radius: dt('slider.handle.content.border.radius');
        box-shadow: dt('slider.handle.content.shadow');
        transition: background dt('slider.transition.duration');
    }

    .p-slider:not(.p-disabled) .p-slider-handle:hover {
        background: dt('slider.handle.hover.background');
    }

    .p-slider:not(.p-disabled) .p-slider-handle:hover::before {
        background: dt('slider.handle.content.hover.background');
    }

    .p-slider-handle:focus-visible {
        box-shadow: dt('slider.handle.focus.ring.shadow');
        outline: dt('slider.handle.focus.ring.width') dt('slider.handle.focus.ring.style') dt('slider.handle.focus.ring.color');
        outline-offset: dt('slider.handle.focus.ring.offset');
    }

    .p-slider-range {
        display: block;
        background: dt('slider.range.background');
        border-radius: dt('slider.track.border.radius');
    }

    .p-slider.p-slider-horizontal {
        height: dt('slider.track.size');
    }

    .p-slider-horizontal .p-slider-range {
        inset-block-start: 0;
        inset-inline-start: 0;
        height: 100%;
    }

    .p-slider-horizontal .p-slider-handle {
        inset-block-start: 50%;
        margin-block-start: calc(-1 * calc(dt('slider.handle.height') / 2));
        margin-inline-start: calc(-1 * calc(dt('slider.handle.width') / 2));
    }

    .p-slider-vertical {
        min-height: 100px;
        width: dt('slider.track.size');
    }

    .p-slider-vertical .p-slider-handle {
        inset-inline-start: 50%;
        margin-inline-start: calc(-1 * calc(dt('slider.handle.width') / 2));
        margin-block-end: calc(-1 * calc(dt('slider.handle.height') / 2));
    }

    .p-slider-vertical .p-slider-range {
        inset-block-end: 0;
        inset-inline-start: 0;
        width: 100%;
    }
`,x={handle:{position:"absolute"},range:{position:"absolute"}},z={root:function(e){var t=e.instance,i=e.props;return["p-slider p-component",{"p-disabled":i.disabled,"p-invalid":t.$invalid,"p-slider-horizontal":i.orientation==="horizontal","p-slider-vertical":i.orientation==="vertical"}]},range:"p-slider-range",handle:"p-slider-handle"},B=p.extend({name:"slider",style:V,classes:z,inlineStyles:x}),M={name:"BaseSlider",extends:E,props:{min:{type:Number,default:0},max:{type:Number,default:100},orientation:{type:String,default:"horizontal"},step:{type:Number,default:null},range:{type:Boolean,default:!1},tabindex:{type:Number,default:0},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:B,provide:function(){return{$pcSlider:this,$parentInstance:this}}};function d(n){"@babel/helpers - typeof";return d=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},d(n)}function A(n,e,t){return(e=T(e))in n?Object.defineProperty(n,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):n[e]=t,n}function T(n){var e=C(n,"string");return d(e)=="symbol"?e:e+""}function C(n,e){if(d(n)!="object"||!n)return n;var t=n[Symbol.toPrimitive];if(t!==void 0){var i=t.call(n,e);if(d(i)!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(n)}function H(n){return N(n)||K(n)||I(n)||q()}function q(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function I(n,e){if(n){if(typeof n=="string")return f(n,e);var t={}.toString.call(n).slice(8,-1);return t==="Object"&&n.constructor&&(t=n.constructor.name),t==="Map"||t==="Set"?Array.from(n):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?f(n,e):void 0}}function K(n){if(typeof Symbol<"u"&&n[Symbol.iterator]!=null||n["@@iterator"]!=null)return Array.from(n)}function N(n){if(Array.isArray(n))return f(n)}function f(n,e){(e==null||e>n.length)&&(e=n.length);for(var t=0,i=Array(e);t<e;t++)i[t]=n[t];return i}var b={name:"Slider",extends:M,inheritAttrs:!1,emits:["change","slideend"],dragging:!1,handleIndex:null,initX:null,initY:null,barWidth:null,barHeight:null,dragListener:null,dragEndListener:null,beforeUnmount:function(){this.unbindDragListeners()},methods:{updateDomData:function(){var e=this.$el.getBoundingClientRect();this.initX=e.left+v(),this.initY=e.top+k(),this.barWidth=this.$el.offsetWidth,this.barHeight=this.$el.offsetHeight},setValue:function(e){var t,i=e.touches?e.touches[0].pageX:e.pageX,s=e.touches?e.touches[0].pageY:e.pageY;this.orientation==="horizontal"?y(this.$el)?t=(this.initX+this.barWidth-i)*100/this.barWidth:t=(i-this.initX)*100/this.barWidth:t=(this.initY+this.barHeight-s)*100/this.barHeight;var a=(this.max-this.min)*(t/100)+this.min;if(this.step){var r=this.range?this.value[this.handleIndex]:this.value,g=a-r;g<0?a=r+Math.ceil(a/this.step-r/this.step)*this.step:g>0&&(a=r+Math.floor(a/this.step-r/this.step)*this.step)}else a=Math.floor(a);this.updateModel(e,a)},updateModel:function(e,t){var i=Math.round(t*100)/100,s;this.range?(s=this.value?H(this.value):[],this.handleIndex==0?(i<this.min?i=this.min:i>=this.max&&(i=this.max),s[0]=i):(i>this.max?i=this.max:i<=this.min&&(i=this.min),s[1]=i)):(i<this.min?i=this.min:i>this.max&&(i=this.max),s=i),this.writeValue(s,e),this.$emit("change",s)},onDragStart:function(e,t){this.disabled||(this.$el.setAttribute("data-p-sliding",!0),this.dragging=!0,this.updateDomData(),this.range&&this.value[0]===this.max?this.handleIndex=0:this.handleIndex=t,e.currentTarget.focus())},onDrag:function(e){this.dragging&&this.setValue(e)},onDragEnd:function(e){this.dragging&&(this.dragging=!1,this.$el.setAttribute("data-p-sliding",!1),this.$emit("slideend",{originalEvent:e,value:this.value}))},onBarClick:function(e){this.disabled||c(e.target,"data-pc-section")!=="handle"&&(this.updateDomData(),this.setValue(e))},onMouseDown:function(e,t){this.bindDragListeners(),this.onDragStart(e,t)},onKeyDown:function(e,t){switch(this.handleIndex=t,e.code){case"ArrowDown":case"ArrowLeft":this.decrementValue(e,t),e.preventDefault();break;case"ArrowUp":case"ArrowRight":this.incrementValue(e,t),e.preventDefault();break;case"PageDown":this.decrementValue(e,t,!0),e.preventDefault();break;case"PageUp":this.incrementValue(e,t,!0),e.preventDefault();break;case"Home":this.updateModel(e,this.min),e.preventDefault();break;case"End":this.updateModel(e,this.max),e.preventDefault();break}},onBlur:function(e,t){var i,s;(i=(s=this.formField).onBlur)===null||i===void 0||i.call(s,e)},decrementValue:function(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,s;this.range?this.step?s=this.value[t]-this.step:s=this.value[t]-1:this.step?s=this.value-this.step:!this.step&&i?s=this.value-10:s=this.value-1,this.updateModel(e,s),e.preventDefault()},incrementValue:function(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,s;this.range?this.step?s=this.value[t]+this.step:s=this.value[t]+1:this.step?s=this.value+this.step:!this.step&&i?s=this.value+10:s=this.value+1,this.updateModel(e,s),e.preventDefault()},bindDragListeners:function(){this.dragListener||(this.dragListener=this.onDrag.bind(this),document.addEventListener("mousemove",this.dragListener)),this.dragEndListener||(this.dragEndListener=this.onDragEnd.bind(this),document.addEventListener("mouseup",this.dragEndListener))},unbindDragListeners:function(){this.dragListener&&(document.removeEventListener("mousemove",this.dragListener),this.dragListener=null),this.dragEndListener&&(document.removeEventListener("mouseup",this.dragEndListener),this.dragEndListener=null)},rangeStyle:function(){if(this.range){var e=this.rangeEndPosition>this.rangeStartPosition?this.rangeEndPosition-this.rangeStartPosition:this.rangeStartPosition-this.rangeEndPosition,t=this.rangeEndPosition>this.rangeStartPosition?this.rangeStartPosition:this.rangeEndPosition;return this.horizontal?{"inset-inline-start":t+"%",width:e+"%"}:{bottom:t+"%",height:e+"%"}}else return this.horizontal?{width:this.handlePosition+"%"}:{height:this.handlePosition+"%"}},handleStyle:function(){return this.horizontal?{"inset-inline-start":this.handlePosition+"%"}:{bottom:this.handlePosition+"%"}},rangeStartHandleStyle:function(){return this.horizontal?{"inset-inline-start":this.rangeStartPosition+"%"}:{bottom:this.rangeStartPosition+"%"}},rangeEndHandleStyle:function(){return this.horizontal?{"inset-inline-start":this.rangeEndPosition+"%"}:{bottom:this.rangeEndPosition+"%"}}},computed:{value:function(){var e;if(this.range){var t,i,s,a;return[(t=(i=this.d_value)===null||i===void 0?void 0:i[0])!==null&&t!==void 0?t:this.min,(s=(a=this.d_value)===null||a===void 0?void 0:a[1])!==null&&s!==void 0?s:this.max]}return(e=this.d_value)!==null&&e!==void 0?e:this.min},horizontal:function(){return this.orientation==="horizontal"},vertical:function(){return this.orientation==="vertical"},handlePosition:function(){return this.value<this.min?0:this.value>this.max?100:(this.value-this.min)*100/(this.max-this.min)},rangeStartPosition:function(){return this.value&&this.value[0]!==void 0?this.value[0]<this.min?0:(this.value[0]-this.min)*100/(this.max-this.min):0},rangeEndPosition:function(){return this.value&&this.value.length===2&&this.value[1]!==void 0?this.value[1]>this.max?100:(this.value[1]-this.min)*100/(this.max-this.min):100},dataP:function(){return L(A({},this.orientation,this.orientation))}}},W=["data-p"],j=["data-p"],O=["tabindex","aria-valuemin","aria-valuenow","aria-valuemax","aria-labelledby","aria-label","aria-orientation","data-p"],X=["tabindex","aria-valuemin","aria-valuenow","aria-valuemax","aria-labelledby","aria-label","aria-orientation","data-p"],R=["tabindex","aria-valuemin","aria-valuenow","aria-valuemax","aria-labelledby","aria-label","aria-orientation","data-p"];function U(n,e,t,i,s,a){return o(),u("div",l({class:n.cx("root"),onClick:e[18]||(e[18]=function(){return a.onBarClick&&a.onBarClick.apply(a,arguments)})},n.ptmi("root"),{"data-p-sliding":!1,"data-p":a.dataP}),[w("span",l({class:n.cx("range"),style:[n.sx("range"),a.rangeStyle()]},n.ptm("range"),{"data-p":a.dataP}),null,16,j),n.range?h("",!0):(o(),u("span",l({key:0,class:n.cx("handle"),style:[n.sx("handle"),a.handleStyle()],onTouchstartPassive:e[0]||(e[0]=function(r){return a.onDragStart(r)}),onTouchmovePassive:e[1]||(e[1]=function(r){return a.onDrag(r)}),onTouchend:e[2]||(e[2]=function(r){return a.onDragEnd(r)}),onMousedown:e[3]||(e[3]=function(r){return a.onMouseDown(r)}),onKeydown:e[4]||(e[4]=function(r){return a.onKeyDown(r)}),onBlur:e[5]||(e[5]=function(r){return a.onBlur(r)}),tabindex:n.tabindex,role:"slider","aria-valuemin":n.min,"aria-valuenow":n.d_value,"aria-valuemax":n.max,"aria-labelledby":n.ariaLabelledby,"aria-label":n.ariaLabel,"aria-orientation":n.orientation},n.ptm("handle"),{"data-p":a.dataP}),null,16,O)),n.range?(o(),u("span",l({key:1,class:n.cx("handle"),style:[n.sx("handle"),a.rangeStartHandleStyle()],onTouchstartPassive:e[6]||(e[6]=function(r){return a.onDragStart(r,0)}),onTouchmovePassive:e[7]||(e[7]=function(r){return a.onDrag(r)}),onTouchend:e[8]||(e[8]=function(r){return a.onDragEnd(r)}),onMousedown:e[9]||(e[9]=function(r){return a.onMouseDown(r,0)}),onKeydown:e[10]||(e[10]=function(r){return a.onKeyDown(r,0)}),onBlur:e[11]||(e[11]=function(r){return a.onBlur(r,0)}),tabindex:n.tabindex,role:"slider","aria-valuemin":n.min,"aria-valuenow":n.d_value?n.d_value[0]:null,"aria-valuemax":n.max,"aria-labelledby":n.ariaLabelledby,"aria-label":n.ariaLabel,"aria-orientation":n.orientation},n.ptm("startHandler"),{"data-p":a.dataP}),null,16,X)):h("",!0),n.range?(o(),u("span",l({key:2,class:n.cx("handle"),style:[n.sx("handle"),a.rangeEndHandleStyle()],onTouchstartPassive:e[12]||(e[12]=function(r){return a.onDragStart(r,1)}),onTouchmovePassive:e[13]||(e[13]=function(r){return a.onDrag(r)}),onTouchend:e[14]||(e[14]=function(r){return a.onDragEnd(r)}),onMousedown:e[15]||(e[15]=function(r){return a.onMouseDown(r,1)}),onKeydown:e[16]||(e[16]=function(r){return a.onKeyDown(r,1)}),onBlur:e[17]||(e[17]=function(r){return a.onBlur(r,1)}),tabindex:n.tabindex,role:"slider","aria-valuemin":n.min,"aria-valuenow":n.d_value?n.d_value[1]:null,"aria-valuemax":n.max,"aria-labelledby":n.ariaLabelledby,"aria-label":n.ariaLabel,"aria-orientation":n.orientation},n.ptm("endHandler"),{"data-p":a.dataP}),null,16,R)):h("",!0)],16,W)}b.render=U;const m=S({inheritAttrs:!1,__name:"CilSlider",props:{modelValue:{},min:{default:0},max:{default:100},step:{default:1},range:{type:Boolean},orientation:{default:"horizontal"},disabled:{type:Boolean}},emits:["update:modelValue"],setup(n,{emit:e}){const t=e;return(i,s)=>(o(),D(P(b),{class:"cil-slider","model-value":n.modelValue,min:n.min,max:n.max,step:n.step,range:n.range,orientation:n.orientation,disabled:n.disabled,"onUpdate:modelValue":s[0]||(s[0]=a=>t("update:modelValue",a))},null,8,["model-value","min","max","step","range","orientation","disabled"]))}});m.__docgenInfo=Object.assign({displayName:m.name??m.__name},{exportName:"default",displayName:"CilSlider",type:1,props:[{name:"orientation",global:!1,description:"Orientation of the slider.",tags:[],required:!1,type:'"vertical" | "horizontal"',declarations:[],schema:{kind:"enum",type:'"vertical" | "horizontal"',schema:['"vertical"','"horizontal"']},default:'"horizontal"'},{name:"min",global:!1,description:"Minimum boundary.",tags:[],required:!1,type:"number",declarations:[],schema:"number",default:"0"},{name:"max",global:!1,description:"Maximum boundary.",tags:[],required:!1,type:"number",declarations:[],schema:"number",default:"100"},{name:"step",global:!1,description:"Step amount.",tags:[],required:!1,type:"number",declarations:[],schema:"number",default:"1"},{name:"disabled",global:!1,description:"When present, the element cannot be interacted with.",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"modelValue",global:!1,description:"The bound numeric value (or [min, max] tuple when range is true).",tags:[],required:!1,type:"number | number[]",declarations:[],schema:{kind:"enum",type:"number | number[]",schema:["number",{kind:"array",type:"number[]"}]}},{name:"range",global:!1,description:"When true, enables range selection with two handles.",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"style",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"key",global:!1,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!1,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:modelValue",description:"",tags:[],type:"[value: number | number[]]",signature:'(event: "update:modelValue", value: number | number[]): void',declarations:[],schema:[{kind:"enum",type:"number | number[]",schema:["number",{kind:"array",type:"number[]"}]}]}],slots:[],exposed:[{name:"orientation",type:'"vertical" | "horizontal"',description:"Orientation of the slider.",declarations:[],schema:{kind:"enum",type:'"vertical" | "horizontal"',schema:['"vertical"','"horizontal"']}},{name:"min",type:"number",description:"Minimum boundary.",declarations:[],schema:"number"},{name:"max",type:"number",description:"Maximum boundary.",declarations:[],schema:"number"},{name:"step",type:"number",description:"Step amount.",declarations:[],schema:"number"},{name:"disabled",type:"boolean",description:"When present, the element cannot be interacted with.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"modelValue",type:"number | number[]",description:"The bound numeric value (or [min, max] tuple when range is true).",declarations:[],schema:{kind:"enum",type:"number | number[]",schema:["number",{kind:"array",type:"number[]"}]}},{name:"range",type:"boolean",description:"When true, enables range selection with two handles.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}}],sourceFiles:"/home/lua-mota/Projects/frontend-paddock/packages/chassi/src/ui/form/slider/CilSlider.vue"});export{m as _};
