import{H,k as I,L as D,J as R,ax as q,ay as U,aW as W,a6 as Y,az as J,aY as F,aA as T,aB as X,Y as g,ag as Z,X as G,Z as Q,aa as K,o as s,a as c,b as f,m as o,e as u,ad as y,g as m,U as E,P as b,am as _,f as C,aj as ee,O as te,ak as P,ac as S,ai as v,al as ne,ae as M,q as le,M as re}from"./iframe-f2lP7eFx.js";import{s as ie}from"./index-BsAK6QYO.js";import{s as ae}from"./index-CYCYrHGz.js";import{s as oe}from"./index-B82Q01Dz.js";import{O as se}from"./index-f0-MOWs7.js";import{s as de}from"./index-KP84dxIY.js";import{R as ce}from"./index-_zjkA5LJ.js";import{s as ue}from"./index-C2_-S0X0.js";import{s as pe}from"./index-CF2RvB78.js";var fe=`
    .p-treeselect {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('treeselect.background');
        border: 1px solid dt('treeselect.border.color');
        transition:
            background dt('treeselect.transition.duration'),
            color dt('treeselect.transition.duration'),
            border-color dt('treeselect.transition.duration'),
            outline-color dt('treeselect.transition.duration'),
            box-shadow dt('treeselect.transition.duration');
        border-radius: dt('treeselect.border.radius');
        outline-color: transparent;
        box-shadow: dt('treeselect.shadow');
    }

    .p-treeselect:not(.p-disabled):hover {
        border-color: dt('treeselect.hover.border.color');
    }

    .p-treeselect:not(.p-disabled).p-focus {
        border-color: dt('treeselect.focus.border.color');
        box-shadow: dt('treeselect.focus.ring.shadow');
        outline: dt('treeselect.focus.ring.width') dt('treeselect.focus.ring.style') dt('treeselect.focus.ring.color');
        outline-offset: dt('treeselect.focus.ring.offset');
    }

    .p-treeselect.p-variant-filled {
        background: dt('treeselect.filled.background');
    }

    .p-treeselect.p-variant-filled:not(.p-disabled):hover {
        background: dt('treeselect.filled.hover.background');
    }

    .p-treeselect.p-variant-filled.p-focus {
        background: dt('treeselect.filled.focus.background');
    }

    .p-treeselect.p-invalid {
        border-color: dt('treeselect.invalid.border.color');
    }

    .p-treeselect.p-disabled {
        opacity: 1;
        background: dt('treeselect.disabled.background');
    }

    .p-treeselect-clear-icon {
        align-self: center;
        color: dt('treeselect.clear.icon.color');
        inset-inline-end: dt('treeselect.dropdown.width');
    }

    .p-treeselect-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('treeselect.dropdown.color');
        width: dt('treeselect.dropdown.width');
        border-start-end-radius: dt('border.radius.md');
        border-end-end-radius: dt('border.radius.md');
    }

    .p-treeselect-label-container {
        overflow: hidden;
        flex: 1 1 auto;
        cursor: pointer;
    }

    .p-treeselect-label {
        display: flex;
        align-items: center;
        gap: calc(dt('treeselect.padding.y') / 2);
        white-space: nowrap;
        cursor: pointer;
        overflow: hidden;
        text-overflow: ellipsis;
        padding: dt('treeselect.padding.y') dt('treeselect.padding.x');
        color: dt('treeselect.color');
    }

    .p-treeselect-label.p-placeholder {
        color: dt('treeselect.placeholder.color');
    }

    .p-treeselect.p-invalid .p-treeselect-label.p-placeholder {
        color: dt('treeselect.invalid.placeholder.color');
    }

    .p-treeselect:has(.p-select-clear-icon) .p-treeselect-label {
        padding-inline-end: dt('treeselect.padding.x');
    }

    .p-treeselect.p-disabled .p-treeselect-label {
        color: dt('treeselect.disabled.color');
    }

    .p-treeselect-label-empty {
        overflow: hidden;
        visibility: hidden;
    }

    .p-treeselect-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('treeselect.overlay.background');
        color: dt('treeselect.overlay.color');
        border: 1px solid dt('treeselect.overlay.border.color');
        border-radius: dt('treeselect.overlay.border.radius');
        box-shadow: dt('treeselect.overlay.shadow');
        overflow: hidden;
        min-width: 100%;
        will-change: transform;
    }

    .p-treeselect-tree-container {
        overflow: auto;
    }

    .p-treeselect-empty-message {
        padding: dt('treeselect.empty.message.padding');
        background: transparent;
    }

    .p-treeselect-fluid {
        display: flex;
    }

    .p-treeselect-overlay .p-tree {
        padding: dt('treeselect.tree.padding');
    }

    .p-treeselect-overlay .p-tree-loading {
        min-height: 3rem;
    }

    .p-treeselect-label .p-chip {
        padding-block-start: calc(dt('treeselect.padding.y') / 2);
        padding-block-end: calc(dt('treeselect.padding.y') / 2);
        border-radius: dt('treeselect.chip.border.radius');
    }

    .p-treeselect-label:has(.p-chip) {
        padding: calc(dt('treeselect.padding.y') / 2) calc(dt('treeselect.padding.x') / 2);
    }

    .p-treeselect-sm .p-treeselect-label {
        font-size: dt('treeselect.sm.font.size');
        padding-block: dt('treeselect.sm.padding.y');
        padding-inline: dt('treeselect.sm.padding.x');
    }

    .p-treeselect-sm .p-treeselect-dropdown .p-icon {
        font-size: dt('treeselect.sm.font.size');
        width: dt('treeselect.sm.font.size');
        height: dt('treeselect.sm.font.size');
    }

    .p-treeselect-lg .p-treeselect-label {
        font-size: dt('treeselect.lg.font.size');
        padding-block: dt('treeselect.lg.padding.y');
        padding-inline: dt('treeselect.lg.padding.x');
    }

    .p-treeselect-lg .p-treeselect-dropdown .p-icon {
        font-size: dt('treeselect.lg.font.size');
        width: dt('treeselect.lg.font.size');
        height: dt('treeselect.lg.font.size');
    }
`,he={root:function(t){var n=t.props;return{position:n.appendTo==="self"?"relative":void 0}}},ye={root:function(t){var n=t.instance,l=t.props;return["p-treeselect p-component p-inputwrapper",{"p-treeselect-display-chip":l.display==="chip","p-disabled":l.disabled,"p-invalid":n.$invalid,"p-focus":n.focused,"p-variant-filled":n.$variant==="filled","p-inputwrapper-filled":n.$filled,"p-inputwrapper-focus":n.focused||n.overlayVisible,"p-treeselect-open":n.overlayVisible,"p-treeselect-fluid":n.$fluid,"p-treeselect-sm p-inputfield-sm":l.size==="small","p-treeselect-lg p-inputfield-lg":l.size==="large"}]},labelContainer:"p-treeselect-label-container",label:function(t){var n=t.instance,l=t.props;return["p-treeselect-label",{"p-placeholder":n.label===l.placeholder,"p-treeselect-label-empty":!l.placeholder&&n.emptyValue}]},clearIcon:"p-treeselect-clear-icon",chip:"p-treeselect-chip-item",pcChip:"p-treeselect-chip",dropdown:"p-treeselect-dropdown",dropdownIcon:"p-treeselect-dropdown-icon",panel:"p-treeselect-overlay p-component",treeContainer:"p-treeselect-tree-container",emptyMessage:"p-treeselect-empty-message"},me=H.extend({name:"treeselect",style:fe,classes:ye,inlineStyles:he}),be={name:"BaseTreeSelect",extends:pe,props:{options:Array,scrollHeight:{type:String,default:"20rem"},placeholder:{type:String,default:null},tabindex:{type:Number,default:null},selectionMode:{type:String,default:"single"},selectedItemsLabel:{type:String,default:null},maxSelectedLabels:{type:Number,default:null},appendTo:{type:[String,Object],default:"body"},emptyMessage:{type:String,default:null},display:{type:String,default:"comma"},metaKeySelection:{type:Boolean,default:!1},loading:{type:Boolean,default:!1},loadingIcon:{type:String,default:void 0},loadingMode:{type:String,default:"mask"},showClear:{type:Boolean,default:!1},clearIcon:{type:String,default:void 0},filter:{type:Boolean,default:!1},filterBy:{type:[String,Function],default:"label"},filterMode:{type:String,default:"lenient"},filterPlaceholder:{type:String,default:null},filterLocale:{type:String,default:void 0},inputId:{type:String,default:null},inputClass:{type:[String,Object],default:null},inputStyle:{type:Object,default:null},inputProps:{type:null,default:null},panelClass:{type:[String,Object],default:null},panelProps:{type:null,default:null},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null},expandedKeys:{type:null,default:null}},style:me,provide:function(){return{$pcTreeSelect:this,$parentInstance:this}}};function k(e){"@babel/helpers - typeof";return k=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},k(e)}function V(e,t){var n=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=B(e))||t){n&&(e=n);var l=0,a=function(){};return{s:a,n:function(){return l>=e.length?{done:!0}:{done:!1,value:e[l++]}},e:function(i){throw i},f:a}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var r,h=!0,p=!1;return{s:function(){n=n.call(e)},n:function(){var i=n.next();return h=i.done,i},e:function(i){p=!0,r=i},f:function(){try{h||n.return==null||n.return()}finally{if(p)throw r}}}}function $(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);t&&(l=l.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,l)}return n}function A(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?$(Object(n),!0).forEach(function(l){ge(e,l,n[l])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):$(Object(n)).forEach(function(l){Object.defineProperty(e,l,Object.getOwnPropertyDescriptor(n,l))})}return e}function ge(e,t,n){return(t=ve(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ve(e){var t=ke(e,"string");return k(t)=="symbol"?t:t+""}function ke(e,t){if(k(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var l=n.call(e,t);if(k(l)!="object")return l;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function we(e){return Ce(e)||Oe(e)||B(e)||Se()}function Se(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function B(e,t){if(e){if(typeof e=="string")return N(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?N(e,t):void 0}}function Oe(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Ce(e){if(Array.isArray(e))return N(e)}function N(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,l=Array(t);n<t;n++)l[n]=e[n];return l}var x={name:"TreeSelect",extends:be,inheritAttrs:!1,emits:["before-show","before-hide","change","show","hide","node-select","node-unselect","node-expand","node-collapse","focus","blur","update:expandedKeys"],inject:{$pcFluid:{default:null}},data:function(){return{focused:!1,overlayVisible:!1,d_expandedKeys:this.expandedKeys||{}}},watch:{modelValue:{handler:function(){this.selfChange||this.updateTreeState(),this.selfChange=!1},immediate:!0},options:function(){this.updateTreeState()},expandedKeys:function(t){this.d_expandedKeys=t}},outsideClickListener:null,resizeListener:null,scrollHandler:null,overlay:null,selfChange:!1,selfClick:!1,beforeUnmount:function(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.scrollHandler&&(this.scrollHandler.destroy(),this.scrollHandler=null),this.overlay&&(T.clear(this.overlay),this.overlay=null)},mounted:function(){this.updateTreeState()},methods:{show:function(){this.$emit("before-show"),this.overlayVisible=!0},hide:function(){this.$emit("before-hide"),this.overlayVisible=!1,this.$refs.focusInput.focus()},onFocus:function(t){this.focused=!0,this.$emit("focus",t)},onBlur:function(t){var n,l;this.focused=!1,this.$emit("blur",t),(n=(l=this.formField).onBlur)===null||n===void 0||n.call(l)},onClick:function(t){this.disabled||t.target.tagName==="INPUT"||t.target.getAttribute("data-pc-section")==="clearicon"||t.target.closest('[data-pc-section="clearicon"]')||(!this.overlay||!this.overlay.contains(t.target))&&(this.overlayVisible?this.hide():this.show(),g(this.$refs.focusInput))},onClearClick:function(){this.onSelectionChange(null)},onSelectionChange:function(t){this.selfChange=!0,this.writeValue(t),this.$emit("change",t)},onNodeSelect:function(t){this.$emit("node-select",t),this.selectionMode==="single"&&this.hide()},onNodeUnselect:function(t){this.$emit("node-unselect",t)},onNodeToggle:function(t){this.d_expandedKeys=t,this.$emit("update:expandedKeys",this.d_expandedKeys)},getSelectedItemsLabel:function(){var t=/{(.*?)}/,n=this.selectedItemsLabel||this.$primevue.config.locale.selectionMessage;return t.test(n)?n.replace(n.match(t)[0],Object.keys(this.d_value).length+""):n},onFirstHiddenFocus:function(t){var n=t.relatedTarget===this.$refs.focusInput?Q(this.overlay,':not([data-p-hidden-focusable="true"])'):this.$refs.focusInput;g(n)},onLastHiddenFocus:function(t){var n=t.relatedTarget===this.$refs.focusInput?G(this.overlay,':not([data-p-hidden-focusable="true"])'):this.$refs.focusInput;g(n)},onKeyDown:function(t){switch(t.code){case"ArrowDown":this.onArrowDownKey(t);break;case"Space":case"Enter":case"NumpadEnter":this.onEnterKey(t);break;case"Escape":this.onEscapeKey(t);break;case"Tab":this.onTabKey(t);break}},onArrowDownKey:function(t){var n=this;this.overlayVisible||(this.show(),this.$nextTick(function(){var l=Z(n.$refs.tree.$el,'[data-pc-section="treeitem"]'),a=we(l).find(function(r){return r.getAttribute("tabindex")==="0"});g(a)}),t.preventDefault())},onEnterKey:function(t){this.overlayVisible?this.hide():this.onArrowDownKey(t),t.preventDefault()},onEscapeKey:function(t){this.overlayVisible&&(this.hide(),t.preventDefault())},onTabKey:function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;n||this.overlayVisible&&this.hasFocusableElements()&&(g(this.$refs.firstHiddenFocusableElementOnOverlay),t.preventDefault())},hasFocusableElements:function(){return F(this.overlay,':not([data-p-hidden-focusable="true"])').length>0},onOverlayEnter:function(t){T.set("overlay",t,this.$primevue.config.zIndex.overlay),X(t,{position:"absolute",top:"0"}),this.alignOverlay(),this.focus(),this.$attrSelector&&t.setAttribute(this.$attrSelector,"")},onOverlayAfterEnter:function(){this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),this.scrollValueInView(),this.$emit("show")},onOverlayLeave:function(){this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener(),this.$emit("hide"),this.overlay=null},onOverlayAfterLeave:function(t){T.clear(t)},focus:function(){var t=F(this.overlay);t&&t.length>0&&t[0].focus()},alignOverlay:function(){this.appendTo==="self"?W(this.overlay,this.$el):(this.overlay.style.minWidth=Y(this.$el)+"px",J(this.overlay,this.$el))},bindOutsideClickListener:function(){var t=this;this.outsideClickListener||(this.outsideClickListener=function(n){t.overlayVisible&&!t.selfClick&&t.isOutsideClicked(n)&&t.hide(),t.selfClick=!1},document.addEventListener("click",this.outsideClickListener,!0))},unbindOutsideClickListener:function(){this.outsideClickListener&&(document.removeEventListener("click",this.outsideClickListener,!0),this.outsideClickListener=null)},bindScrollListener:function(){var t=this;this.scrollHandler||(this.scrollHandler=new U(this.$refs.container,function(){t.overlayVisible&&t.hide()})),this.scrollHandler.bindScrollListener()},unbindScrollListener:function(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener:function(){var t=this;this.resizeListener||(this.resizeListener=function(){t.overlayVisible&&!q()&&t.hide()},window.addEventListener("resize",this.resizeListener))},unbindResizeListener:function(){this.resizeListener&&(window.removeEventListener("resize",this.resizeListener),this.resizeListener=null)},isOutsideClicked:function(t){return!(this.$el.isSameNode(t.target)||this.$el.contains(t.target)||this.overlay&&this.overlay.contains(t.target))},overlayRef:function(t){this.overlay=t},onOverlayClick:function(t){se.emit("overlay-click",{originalEvent:t,target:this.$el}),this.selfClick=!0},onOverlayKeydown:function(t){t.code==="Escape"&&this.hide()},fillNodeMap:function(t,n){var l=this;n[t.key]=t,t.children&&t.children.length>0&&t.children.forEach(function(a){return l.fillNodeMap(a,n)})},isSelected:function(t,n){return this.selectionMode==="checkbox"?n[t?.key]&&n[t?.key].checked:n[t?.key]},updateTreeState:function(){var t=A({},this.d_value);t&&this.options&&this.options.length>0&&this.updateTreeBranchState(null,null,t)},updateTreeBranchState:function(t,n,l){if(t){if(this.isSelected(t,l)&&(this.expandPath(n),delete l[t.key]),Object.keys(l).length&&t.children){var a=V(t.children),r;try{for(a.s();!(r=a.n()).done;){var h=r.value;n.push(t.key),this.updateTreeBranchState(h,n,l)}}catch(L){a.e(L)}finally{a.f()}}}else{var p=V(this.options),d;try{for(p.s();!(d=p.n()).done;){var i=d.value;this.updateTreeBranchState(i,[],l)}}catch(L){p.e(L)}finally{p.f()}}},expandPath:function(t){if(t.length>0){var n=V(t),l;try{for(n.s();!(l=n.n()).done;){var a=l.value;this.d_expandedKeys[a]=!0}}catch(r){n.e(r)}finally{n.f()}this.d_expandedKeys=A({},this.d_expandedKeys),this.$emit("update:expandedKeys",this.d_expandedKeys)}},scrollValueInView:function(){if(this.overlay){var t=R(this.overlay,'[data-p-selected="true"]');t&&t.scrollIntoView({block:"nearest",inline:"start"})}}},computed:{nodeMap:function(){var t,n=this,l={};return(t=this.options)===null||t===void 0||t.forEach(function(a){return n.fillNodeMap(a,l)}),l},selectedNodes:function(){var t=this,n=[];return this.d_value&&this.options&&this.options.length>0&&Object.keys(this.d_value).forEach(function(l){var a=t.nodeMap[l];t.isSelected(a,t.d_value)&&n.push(a)}),n},label:function(){var t=this.selectedNodes,n;return t.length?I(this.maxSelectedLabels)&&t.length>this.maxSelectedLabels?n=this.getSelectedItemsLabel():n=t.map(function(l){return l.label}).join(", "):n=this.placeholder,n},chipSelectedItems:function(){return I(this.maxSelectedLabels)&&this.d_value&&Object.keys(this.d_value).length>this.maxSelectedLabels},emptyMessageText:function(){return this.emptyMessage||this.$primevue.config.locale.emptyMessage},emptyValue:function(){return!this.$filled},emptyOptions:function(){return!this.options||this.options.length===0},listId:function(){return this.$id+"_list"},hasFluid:function(){return D(this.fluid)?!!this.$pcFluid:this.fluid},isClearIconVisible:function(){return this.showClear&&this.d_value!=null&&I(this.options)&&!this.disabled&&!this.loading}},components:{TSTree:ue,Chip:oe,Portal:de,ChevronDownIcon:ie,TimesIcon:ae},directives:{ripple:ce}};function w(e){"@babel/helpers - typeof";return w=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},w(e)}function z(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);t&&(l=l.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,l)}return n}function O(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?z(Object(n),!0).forEach(function(l){Le(e,l,n[l])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):z(Object(n)).forEach(function(l){Object.defineProperty(e,l,Object.getOwnPropertyDescriptor(n,l))})}return e}function Le(e,t,n){return(t=Ie(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Ie(e){var t=Te(e,"string");return w(t)=="symbol"?t:t+""}function Te(e,t){if(w(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var l=n.call(e,t);if(w(l)!="object")return l;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Ke=["id","disabled","tabindex","aria-labelledby","aria-label","aria-expanded","aria-controls"],Ee={key:0},Pe=["aria-expanded"];function Ve(e,t,n,l,a,r){var h=K("Chip"),p=K("TSTree"),d=K("Portal");return s(),c("div",o({ref:"container",class:e.cx("root"),style:e.sx("root"),onClick:t[10]||(t[10]=function(){return r.onClick&&r.onClick.apply(r,arguments)})},e.ptmi("root")),[f("div",o({class:"p-hidden-accessible"},e.ptm("hiddenInputContainer"),{"data-p-hidden-accessible":!0}),[f("input",o({ref:"focusInput",id:e.inputId,type:"text",role:"combobox",class:e.inputClass,style:e.inputStyle,readonly:"",disabled:e.disabled,tabindex:e.disabled?-1:e.tabindex,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,"aria-haspopup":"tree","aria-expanded":a.overlayVisible,"aria-controls":a.overlayVisible?r.listId:void 0,onFocus:t[0]||(t[0]=function(i){return r.onFocus(i)}),onBlur:t[1]||(t[1]=function(i){return r.onBlur(i)}),onKeydown:t[2]||(t[2]=function(i){return r.onKeyDown(i)})},O(O({},e.inputProps),e.ptm("hiddenInput"))),null,16,Ke)],16),f("div",o({class:e.cx("labelContainer")},e.ptm("labelContainer")),[f("div",o({class:e.cx("label")},e.ptm("label")),[u(e.$slots,"value",{value:r.selectedNodes,placeholder:e.placeholder},function(){return[e.display==="comma"?(s(),c(v,{key:0},[P(S(r.label||"empty"),1)],64)):e.display==="chip"?(s(),c(v,{key:1},[r.chipSelectedItems?(s(),c("span",Ee,S(r.label),1)):(s(),c(v,{key:1},[(s(!0),c(v,null,ne(r.selectedNodes,function(i){return s(),c("div",o({key:i.key,class:e.cx("chipItem")},{ref_for:!0},e.ptm("chipItem")),[E(h,{class:y(e.cx("pcChip")),label:i.label,unstyled:e.unstyled,pt:e.ptm("pcChip")},null,8,["class","label","unstyled","pt"])],16)}),128)),r.emptyValue?(s(),c(v,{key:0},[P(S(e.placeholder||"empty"),1)],64)):m("",!0)],64))],64)):m("",!0)]})],16)],16),r.isClearIconVisible?u(e.$slots,"clearicon",{key:0,class:y(e.cx("clearIcon")),clearCallback:r.onClearClick},function(){return[(s(),C(M(e.clearIcon?"i":"TimesIcon"),o({ref:"clearIcon",class:[e.cx("clearIcon"),e.clearIcon],onClick:r.onClearClick},e.ptm("clearIcon"),{"data-pc-section":"clearicon"}),null,16,["class","onClick"]))]}):m("",!0),f("div",o({class:e.cx("dropdown"),role:"button","aria-haspopup":"tree","aria-expanded":a.overlayVisible},e.ptm("dropdown")),[u(e.$slots,e.$slots.dropdownicon?"dropdownicon":"triggericon",{class:y(e.cx("dropdownIcon"))},function(){return[(s(),C(M("ChevronDownIcon"),o({class:e.cx("dropdownIcon")},e.ptm("dropdownIcon")),null,16,["class"]))]})],16,Pe),E(d,{appendTo:e.appendTo},{default:b(function(){return[E(_,o({name:"p-anchored-overlay",onEnter:r.onOverlayEnter,onAfterEnter:r.onOverlayAfterEnter,onLeave:r.onOverlayLeave,onAfterLeave:r.onOverlayAfterLeave},e.ptm("transition")),{default:b(function(){return[a.overlayVisible?(s(),c("div",o({key:0,ref:r.overlayRef,onClick:t[8]||(t[8]=function(){return r.onOverlayClick&&r.onOverlayClick.apply(r,arguments)}),class:[e.cx("panel"),e.panelClass],onKeydown:t[9]||(t[9]=function(){return r.onOverlayKeydown&&r.onOverlayKeydown.apply(r,arguments)})},O(O({},e.panelProps),e.ptm("panel"))),[f("span",o({ref:"firstHiddenFocusableElementOnOverlay",role:"presentation",class:"p-hidden-accessible p-hidden-focusable",tabindex:0,onFocus:t[3]||(t[3]=function(){return r.onFirstHiddenFocus&&r.onFirstHiddenFocus.apply(r,arguments)})},e.ptm("hiddenFirstFocusableEl"),{"data-p-hidden-accessible":!0,"data-p-hidden-focusable":!0}),null,16),u(e.$slots,"header",{value:e.d_value,options:e.options}),f("div",o({class:e.cx("treeContainer"),style:{"max-height":e.scrollHeight}},e.ptm("treeContainer")),[e.options&&e.options.length>0?(s(),C(p,{key:0,ref:"tree",id:r.listId,value:e.options,selectionMode:e.selectionMode,loading:e.loading,loadingIcon:e.loadingIcon,loadingMode:e.loadingMode,filter:e.filter,filterBy:e.filterBy,filterMode:e.filterMode,filterPlaceholder:e.filterPlaceholder,filterLocale:e.filterLocale,"onUpdate:selectionKeys":r.onSelectionChange,selectionKeys:e.d_value,expandedKeys:a.d_expandedKeys,"onUpdate:expandedKeys":r.onNodeToggle,metaKeySelection:e.metaKeySelection,onNodeExpand:t[4]||(t[4]=function(i){return e.$emit("node-expand",i)}),onNodeCollapse:t[5]||(t[5]=function(i){return e.$emit("node-collapse",i)}),onNodeSelect:r.onNodeSelect,onNodeUnselect:r.onNodeUnselect,onClick:t[6]||(t[6]=ee(function(){},["stop"])),level:0,unstyled:e.unstyled,pt:e.ptm("pcTree")},te({_:2},[e.$slots.option?{name:"default",fn:b(function(i){return[u(e.$slots,"option",{node:i.node,expanded:i.expanded,selected:i.selected})]}),key:"0"}:void 0,e.$slots.itemtoggleicon?{name:"toggleicon",fn:b(function(i){return[u(e.$slots,"itemtoggleicon",{node:i.node,expanded:i.expanded,class:y(i.class)})]}),key:"1"}:e.$slots.itemtogglericon?{name:"togglericon",fn:b(function(i){return[u(e.$slots,"itemtogglericon",{node:i.node,expanded:i.expanded,class:y(i.class)})]}),key:"2"}:void 0,e.$slots.itemcheckboxicon?{name:"checkboxicon",fn:b(function(i){return[u(e.$slots,"itemcheckboxicon",{checked:i.checked,partialChecked:i.partialChecked,class:y(i.class)})]}),key:"3"}:void 0]),1032,["id","value","selectionMode","loading","loadingIcon","loadingMode","filter","filterBy","filterMode","filterPlaceholder","filterLocale","onUpdate:selectionKeys","selectionKeys","expandedKeys","onUpdate:expandedKeys","metaKeySelection","onNodeSelect","onNodeUnselect","unstyled","pt"])):m("",!0),r.emptyOptions&&!e.loading?(s(),c("div",o({key:1,class:e.cx("emptyMessage")},e.ptm("emptyMessage")),[u(e.$slots,"empty",{},function(){return[P(S(r.emptyMessageText),1)]})],16)):m("",!0)],16),u(e.$slots,"footer",{value:e.d_value,options:e.options}),f("span",o({ref:"lastHiddenFocusableElementOnOverlay",role:"presentation",class:"p-hidden-accessible p-hidden-focusable",tabindex:0,onFocus:t[7]||(t[7]=function(){return r.onLastHiddenFocus&&r.onLastHiddenFocus.apply(r,arguments)})},e.ptm("hiddenLastFocusableEl"),{"data-p-hidden-accessible":!0,"data-p-hidden-focusable":!0}),null,16)],16)):m("",!0)]}),_:3},16,["onEnter","onAfterEnter","onLeave","onAfterLeave"])]}),_:3},8,["appendTo"])],16)}x.render=Ve;const j=le({inheritAttrs:!1,__name:"CilTreeSelect",props:{modelValue:{},options:{},placeholder:{},selectionMode:{default:"single"},display:{default:"comma"},filter:{type:Boolean},filterPlaceholder:{},disabled:{type:Boolean},invalid:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(l,a)=>(s(),C(re(x),{class:"cil-tree-select","model-value":e.modelValue,options:e.options,placeholder:e.placeholder,"selection-mode":e.selectionMode,display:e.display,filter:e.filter,"filter-placeholder":e.filterPlaceholder,disabled:e.disabled,invalid:e.invalid,"onUpdate:modelValue":a[0]||(a[0]=r=>n("update:modelValue",r))},null,8,["model-value","options","placeholder","selection-mode","display","filter","filter-placeholder","disabled","invalid"]))}});j.__docgenInfo=Object.assign({displayName:j.name??j.__name},{exportName:"default",displayName:"CilTreeSelect",type:1,props:[{name:"selectionMode",global:!1,description:"Selection mode.",tags:[],required:!1,type:'"checkbox" | "single" | "multiple"',declarations:[],schema:{kind:"enum",type:'"checkbox" | "single" | "multiple"',schema:['"checkbox"','"single"','"multiple"']},default:'"single"'},{name:"display",global:!1,description:"How selected items are displayed in the trigger.",tags:[],required:!1,type:'"chip" | "comma"',declarations:[],schema:{kind:"enum",type:'"chip" | "comma"',schema:['"chip"','"comma"']},default:'"comma"'},{name:"invalid",global:!1,description:"Whether the input has an error state.",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"filter",global:!1,description:"Whether to show a filter input.",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"disabled",global:!1,description:"When present, the element cannot be interacted with.",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"options",global:!1,description:"Tree nodes to display.",tags:[],required:!1,type:"unknown[]",declarations:[],schema:{kind:"array",type:"unknown[]"}},{name:"modelValue",global:!1,description:"The bound value (node keys).",tags:[],required:!1,type:"Record<string, boolean>",declarations:[],schema:"Record<string, boolean>"},{name:"filterPlaceholder",global:!1,description:"Placeholder text for the filter input.",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"placeholder",global:!1,description:"Placeholder text when nothing is selected.",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"style",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"key",global:!1,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!1,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:modelValue",description:"",tags:[],type:"[value: Record<string, boolean>]",signature:'(event: "update:modelValue", value: Record<string, boolean>): void',declarations:[],schema:["Record<string, boolean>"]}],slots:[],exposed:[{name:"selectionMode",type:'"checkbox" | "single" | "multiple"',description:"Selection mode.",declarations:[],schema:{kind:"enum",type:'"checkbox" | "single" | "multiple"',schema:['"checkbox"','"single"','"multiple"']}},{name:"display",type:'"chip" | "comma"',description:"How selected items are displayed in the trigger.",declarations:[],schema:{kind:"enum",type:'"chip" | "comma"',schema:['"chip"','"comma"']}},{name:"invalid",type:"boolean",description:"Whether the input has an error state.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"filter",type:"boolean",description:"Whether to show a filter input.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"disabled",type:"boolean",description:"When present, the element cannot be interacted with.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"options",type:"unknown[]",description:"Tree nodes to display.",declarations:[],schema:{kind:"array",type:"unknown[]"}},{name:"modelValue",type:"Record<string, boolean>",description:"The bound value (node keys).",declarations:[],schema:"Record<string, boolean>"},{name:"filterPlaceholder",type:"string",description:"Placeholder text for the filter input.",declarations:[],schema:"string"},{name:"placeholder",type:"string",description:"Placeholder text when nothing is selected.",declarations:[],schema:"string"}],sourceFiles:"/home/lua-mota/Projects/frontend-paddock/packages/chassi/src/ui/form/tree-select/CilTreeSelect.vue"});export{j as _};
