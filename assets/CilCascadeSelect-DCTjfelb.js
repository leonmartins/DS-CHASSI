import{H as U,k as f,J as W,L as G,ap as B,av as F,ax as $,ay as J,aW as Y,a6 as Q,az as X,aA as E,aB as Z,Y as P,aw as _,C as ee,af as b,aa as w,ab as te,o as c,a as y,ai as ne,al as ie,m as r,V as oe,f as v,ae as K,ac as V,ad as I,g as x,b as m,e as O,U as D,P as j,am as ae,ak as se,q as le,M as re}from"./iframe-f2lP7eFx.js";import{s as q}from"./index-CXo8GkAa.js";import{s as ce}from"./index-BsAK6QYO.js";import{s as de}from"./index-vqMxGldH.js";import{s as pe}from"./index-CYCYrHGz.js";import{O as ue}from"./index-f0-MOWs7.js";import{s as he}from"./index-KP84dxIY.js";import{s as fe}from"./index-CF2RvB78.js";import{s as ye}from"./index-DkqCTD3N.js";import{R as be}from"./index-_zjkA5LJ.js";var ve=`
    .p-cascadeselect {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('cascadeselect.background');
        border: 1px solid dt('cascadeselect.border.color');
        transition:
            background dt('cascadeselect.transition.duration'),
            color dt('cascadeselect.transition.duration'),
            border-color dt('cascadeselect.transition.duration'),
            outline-color dt('cascadeselect.transition.duration'),
            box-shadow dt('cascadeselect.transition.duration');
        border-radius: dt('cascadeselect.border.radius');
        outline-color: transparent;
        box-shadow: dt('cascadeselect.shadow');
    }

    .p-cascadeselect:not(.p-disabled):hover {
        border-color: dt('cascadeselect.hover.border.color');
    }

    .p-cascadeselect:not(.p-disabled).p-focus {
        border-color: dt('cascadeselect.focus.border.color');
        box-shadow: dt('cascadeselect.focus.ring.shadow');
        outline: dt('cascadeselect.focus.ring.width') dt('cascadeselect.focus.ring.style') dt('cascadeselect.focus.ring.color');
        outline-offset: dt('cascadeselect.focus.ring.offset');
    }

    .p-cascadeselect.p-variant-filled {
        background: dt('cascadeselect.filled.background');
    }

    .p-cascadeselect.p-variant-filled:not(.p-disabled):hover {
        background: dt('cascadeselect.filled.hover.background');
    }

    .p-cascadeselect.p-variant-filled.p-focus {
        background: dt('cascadeselect.filled.focus.background');
    }

    .p-cascadeselect.p-invalid {
        border-color: dt('cascadeselect.invalid.border.color');
    }

    .p-cascadeselect.p-disabled {
        opacity: 1;
        background: dt('cascadeselect.disabled.background');
    }

    .p-cascadeselect-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('cascadeselect.dropdown.color');
        width: dt('cascadeselect.dropdown.width');
        border-start-end-radius: dt('border.radius.md');
        border-end-end-radius: dt('border.radius.md');
    }

    .p-cascadeselect-clear-icon {
        align-self: center;
        color: dt('cascadeselect.clear.icon.color');
        inset-inline-end: dt('cascadeselect.dropdown.width');
    }

    .p-cascadeselect-label {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        flex: 1 1 auto;
        width: 1%;
        text-overflow: ellipsis;
        cursor: pointer;
        padding: dt('cascadeselect.padding.y') dt('cascadeselect.padding.x');
        background: transparent;
        border: 0 none;
        outline: 0 none;
    }

    .p-cascadeselect-label.p-placeholder {
        color: dt('cascadeselect.placeholder.color');
    }

    .p-cascadeselect.p-invalid .p-cascadeselect-label.p-placeholder {
        color: dt('cascadeselect.invalid.placeholder.color');
    }

    .p-cascadeselect.p-disabled .p-cascadeselect-label {
        color: dt('cascadeselect.disabled.color');
    }

    .p-cascadeselect-label-empty {
        overflow: hidden;
        visibility: hidden;
    }

    .p-cascadeselect-overlay {
        background: dt('cascadeselect.overlay.background');
        color: dt('cascadeselect.overlay.color');
        border: 1px solid dt('cascadeselect.overlay.border.color');
        border-radius: dt('cascadeselect.overlay.border.radius');
        box-shadow: dt('cascadeselect.overlay.shadow');
    }

    .p-cascadeselect .p-cascadeselect-overlay {
        min-width: 100%;
    }

    .p-cascadeselect-option-list {
        display: none;
        min-width: 100%;
        position: absolute;
        z-index: 1;
    }

    .p-cascadeselect-list {
        min-width: 100%;
        margin: 0;
        padding: 0;
        list-style-type: none;
        padding: dt('cascadeselect.list.padding');
        display: flex;
        flex-direction: column;
        gap: dt('cascadeselect.list.gap');
    }

    .p-cascadeselect-option {
        cursor: pointer;
        font-weight: normal;
        white-space: nowrap;
        border: 0 none;
        color: dt('cascadeselect.option.color');
        background: transparent;
        border-radius: dt('cascadeselect.option.border.radius');
    }

    .p-cascadeselect-option-active {
        overflow: visible;
    }

    .p-cascadeselect-option-active > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.focus.background');
        color: dt('cascadeselect.option.focus.color');
    }

    .p-cascadeselect-option:not(.p-cascadeselect-option-selected):not(.p-disabled).p-focus > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.focus.background');
        color: dt('cascadeselect.option.focus.color');
    }

    .p-cascadeselect-option:not(.p-cascadeselect-option-selected):not(.p-disabled):hover > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.focus.background');
        color: dt('cascadeselect.option.focus.color');
    }

    .p-cascadeselect-option:not(.p-cascadeselect-option-selected):not(.p-disabled).p-focus > .p-cascadeselect-option-content > .p-cascadeselect-group-icon-container > .p-cascadeselect-group-icon {
        color: dt('cascadeselect.option.icon.focus.color');
    }

    .p-cascadeselect-option:not(.p-cascadeselect-option-selected):not(.p-disabled):hover > .p-cascadeselect-option-content > .p-cascadeselect-group-icon-container > .p-cascadeselect-group-icon {
        color: dt('cascadeselect.option.icon.focus.color');
    }

    .p-cascadeselect-option-selected > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.selected.background');
        color: dt('cascadeselect.option.selected.color');
    }

    .p-cascadeselect-option-selected.p-focus > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.selected.focus.background');
        color: dt('cascadeselect.option.selected.focus.color');
    }

    .p-cascadeselect-option-active > .p-cascadeselect-option-list {
        inset-inline-start: 100%;
        inset-block-start: 0;
    }

    .p-cascadeselect-option-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        overflow: hidden;
        position: relative;
        padding: dt('cascadeselect.option.padding');
        border-radius: dt('cascadeselect.option.border.radius');
        transition:
            background dt('cascadeselect.transition.duration'),
            color dt('cascadeselect.transition.duration'),
            border-color dt('cascadeselect.transition.duration'),
            box-shadow dt('cascadeselect.transition.duration'),
            outline-color dt('cascadeselect.transition.duration');
    }

    .p-cascadeselect-group-icon {
        font-size: dt('cascadeselect.option.icon.size');
        width: dt('cascadeselect.option.icon.size');
        height: dt('cascadeselect.option.icon.size');
        color: dt('cascadeselect.option.icon.color');
    }

    .p-cascadeselect-group-icon:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-cascadeselect-mobile-active .p-cascadeselect-option-list {
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('tieredmenu.submenu.mobile.indent');
        padding-inline-end: 0;
    }

    .p-cascadeselect-mobile-active .p-cascadeselect-group-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .p-cascadeselect-mobile-active .p-cascadeselect-option-active > .p-cascadeselect-option-content .p-cascadeselect-group-icon {
        transform: rotate(-90deg);
    }

    .p-cascadeselect-sm .p-cascadeselect-label {
        font-size: dt('cascadeselect.sm.font.size');
        padding-block: dt('cascadeselect.sm.padding.y');
        padding-inline: dt('cascadeselect.sm.padding.x');
    }

    .p-cascadeselect-sm .p-cascadeselect-dropdown .p-icon {
        font-size: dt('cascadeselect.sm.font.size');
        width: dt('cascadeselect.sm.font.size');
        height: dt('cascadeselect.sm.font.size');
    }

    .p-cascadeselect-lg .p-cascadeselect-label {
        font-size: dt('cascadeselect.lg.font.size');
        padding-block: dt('cascadeselect.lg.padding.y');
        padding-inline: dt('cascadeselect.lg.padding.x');
    }

    .p-cascadeselect-lg .p-cascadeselect-dropdown .p-icon {
        font-size: dt('cascadeselect.lg.font.size');
        width: dt('cascadeselect.lg.font.size');
        height: dt('cascadeselect.lg.font.size');
    }

    .p-cascadeselect-fluid {
        display: flex;
    }

    .p-cascadeselect-fluid .p-cascadeselect-label {
        width: 1%;
    }

    .p-cascadeselect-fluid .p-cascadeselect-overlay .p-cascadeselect-overlay {
         min-width: 12.5rem;
    }
`,ge={root:function(e){var n=e.props;return{position:n.appendTo==="self"?"relative":void 0}}},me={root:function(e){var n=e.instance,i=e.props;return["p-cascadeselect p-component p-inputwrapper",{"p-cascadeselect-mobile":n.queryMatches,"p-disabled":i.disabled,"p-invalid":n.$invalid,"p-variant-filled":n.$variant==="filled","p-focus":n.focused,"p-inputwrapper-filled":n.$filled,"p-inputwrapper-focus":n.focused||n.overlayVisible,"p-cascadeselect-open":n.overlayVisible,"p-cascadeselect-fluid":n.$fluid,"p-cascadeselect-sm p-inputfield-sm":i.size==="small","p-cascadeselect-lg p-inputfield-lg":i.size==="large"}]},label:function(e){var n,i=e.instance,a=e.props;return["p-cascadeselect-label",{"p-placeholder":i.label===a.placeholder,"p-cascadeselect-label-empty":!i.$slots.value&&(i.label==="p-emptylabel"||((n=i.label)===null||n===void 0?void 0:n.length)===0)}]},clearIcon:"p-cascadeselect-clear-icon",dropdown:"p-cascadeselect-dropdown",loadingIcon:"p-cascadeselect-loading-icon",dropdownIcon:"p-cascadeselect-dropdown-icon",overlay:function(e){var n=e.instance;return["p-cascadeselect-overlay p-component",{"p-cascadeselect-mobile-active":n.queryMatches}]},listContainer:"p-cascadeselect-list-container",list:"p-cascadeselect-list",option:function(e){var n=e.instance,i=e.processedOption;return["p-cascadeselect-option",{"p-cascadeselect-option-active":n.isOptionActive(i),"p-cascadeselect-option-selected":n.isOptionSelected(i),"p-focus":n.isOptionFocused(i),"p-disabled":n.isOptionDisabled(i)}]},optionContent:"p-cascadeselect-option-content",optionText:"p-cascadeselect-option-text",groupIconContainer:"p-cascadeselect-group-icon-container",groupIcon:"p-cascadeselect-group-icon",optionList:"p-cascadeselect-overlay p-cascadeselect-option-list"},Oe=U.extend({name:"cascadeselect",style:ve,classes:me,inlineStyles:ge}),Ie={name:"BaseCascadeSelect",extends:fe,props:{options:Array,optionLabel:null,optionValue:null,optionDisabled:null,optionGroupLabel:null,optionGroupChildren:null,placeholder:String,breakpoint:{type:String,default:"960px"},dataKey:null,showClear:{type:Boolean,default:!1},clearIcon:{type:String,default:void 0},inputId:{type:String,default:null},inputClass:{type:[String,Object],default:null},inputStyle:{type:Object,default:null},inputProps:{type:null,default:null},panelClass:{type:[String,Object],default:null},panelStyle:{type:Object,default:null},panelProps:{type:null,default:null},overlayClass:{type:[String,Object],default:null},overlayStyle:{type:Object,default:null},overlayProps:{type:null,default:null},appendTo:{type:[String,Object],default:"body"},loading:{type:Boolean,default:!1},dropdownIcon:{type:String,default:void 0},loadingIcon:{type:String,default:void 0},optionGroupIcon:{type:String,default:void 0},autoOptionFocus:{type:Boolean,default:!1},selectOnFocus:{type:Boolean,default:!1},focusOnHover:{type:Boolean,default:!0},searchLocale:{type:String,default:void 0},searchMessage:{type:String,default:null},selectionMessage:{type:String,default:null},emptySelectionMessage:{type:String,default:null},emptySearchMessage:{type:String,default:null},emptyMessage:{type:String,default:null},tabindex:{type:Number,default:0},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:Oe,provide:function(){return{$pcCascadeSelect:this,$parentInstance:this}}},H={name:"CascadeSelectSub",hostName:"CascadeSelect",extends:ye,emits:["option-change","option-focus-change","option-focus-enter-change"],container:null,props:{selectId:String,focusedOptionId:String,options:Array,optionLabel:String|Function,optionValue:String,optionDisabled:null,optionGroupIcon:String,optionGroupLabel:String,optionGroupChildren:{type:[String,Array],default:null},activeOptionPath:Array,level:Number,templates:null,value:null},methods:{getOptionId:function(e){return"".concat(this.selectId,"_").concat(e.key)},getOptionLabel:function(e){return this.optionLabel?b(e.option,this.optionLabel):e.option},getOptionValue:function(e){return this.optionValue?b(e.option,this.optionValue):e.option},getPTOptions:function(e,n,i){return this.ptm(i,{context:{option:e,index:n,level:this.level,optionGroup:this.isOptionGroup(e),active:this.isOptionActive(e),focused:this.isOptionFocused(e),disabled:this.isOptionDisabled(e)}})},isOptionDisabled:function(e){return this.optionDisabled?b(e.option,this.optionDisabled):!1},getOptionGroupLabel:function(e){return this.optionGroupLabel?b(e.option,this.optionGroupLabel):null},getOptionGroupChildren:function(e){return e.children},isOptionGroup:function(e){return f(e.children)},isOptionSelected:function(e){return B(this.value,e?.option)},isOptionActive:function(e){return this.activeOptionPath&&this.activeOptionPath.some(function(n){return n.key===e.key})},isOptionFocused:function(e){return this.focusedOptionId===this.getOptionId(e)},getOptionLabelToRender:function(e){return this.isOptionGroup(e)?this.getOptionGroupLabel(e):this.getOptionLabel(e)},onOptionClick:function(e,n){this.$emit("option-change",{originalEvent:e,processedOption:n,isFocus:!0})},onOptionMouseEnter:function(e,n){this.$emit("option-focus-enter-change",{originalEvent:e,processedOption:n})},onOptionMouseMove:function(e,n){this.$emit("option-focus-change",{originalEvent:e,processedOption:n})},containerRef:function(e){this.container=e},listAriaLabel:function(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.listLabel:void 0}},directives:{ripple:be},components:{AngleRightIcon:q}},ke=["id","aria-label","aria-selected","aria-expanded","aria-level","aria-setsize","aria-posinset","data-p-option-group","data-p-active","data-p-focus","data-p-disabled"],we=["onClick","onMouseenter","onMousemove"];function Le(t,e,n,i,a,o){var l=w("AngleRightIcon"),p=w("CascadeSelectSub",!0),h=te("ripple");return c(),y("ul",r({ref:o.containerRef,class:t.cx("list")},n.level===0?t.ptm("list"):t.ptm("optionList")),[(c(!0),y(ne,null,ie(n.options,function(s,d){return c(),y("li",r({key:o.getOptionLabelToRender(s),id:o.getOptionId(s),class:t.cx("option",{processedOption:s}),role:"treeitem","aria-label":o.getOptionLabelToRender(s),"aria-selected":o.isOptionGroup(s)?void 0:o.isOptionSelected(s),"aria-expanded":o.isOptionGroup(s)?o.isOptionActive(s):void 0,"aria-level":n.level+1,"aria-setsize":n.options.length,"aria-posinset":d+1},{ref_for:!0},o.getPTOptions(s,d,"option"),{"data-p-option-group":o.isOptionGroup(s),"data-p-active":o.isOptionActive(s),"data-p-focus":o.isOptionFocused(s),"data-p-disabled":o.isOptionDisabled(s)}),[oe((c(),y("div",r({class:t.cx("optionContent"),onClick:function(g){return o.onOptionClick(g,s)},onMouseenter:function(g){return o.onOptionMouseEnter(g,s)},onMousemove:function(g){return o.onOptionMouseMove(g,s)}},{ref_for:!0},o.getPTOptions(s,d,"optionContent")),[n.templates.option?(c(),v(K(n.templates.option),{key:0,option:s.option,selected:o.isOptionGroup(s)?!1:o.isOptionSelected(s)},null,8,["option","selected"])):(c(),y("span",r({key:1,class:t.cx("optionText")},{ref_for:!0},o.getPTOptions(s,d,"optionText")),V(o.getOptionLabelToRender(s)),17)),o.isOptionGroup(s)?(c(),y("span",{key:2,class:I(t.cx("groupIconContainer"))},[n.templates.optiongroupicon?(c(),v(K(n.templates.optiongroupicon),{key:0,class:I(t.cx("groupIcon"))},null,8,["class"])):n.optionGroupIcon?(c(),y("span",r({key:1,class:[t.cx("groupIcon"),n.optionGroupIcon],"aria-hidden":"true"},{ref_for:!0},o.getPTOptions(s,d,"groupIcon")),null,16)):(c(),v(l,r({key:2,class:t.cx("groupIcon"),"aria-hidden":"true"},{ref_for:!0},o.getPTOptions(s,d,"groupIcon")),null,16,["class"]))],2)):x("",!0)],16,we)),[[h]]),o.isOptionGroup(s)&&o.isOptionActive(s)?(c(),v(p,{key:0,role:"group",class:I(t.cx("optionList")),selectId:n.selectId,focusedOptionId:n.focusedOptionId,options:o.getOptionGroupChildren(s),activeOptionPath:n.activeOptionPath,level:n.level+1,templates:n.templates,optionLabel:n.optionLabel,optionValue:n.optionValue,optionDisabled:n.optionDisabled,optionGroupIcon:n.optionGroupIcon,optionGroupLabel:n.optionGroupLabel,optionGroupChildren:n.optionGroupChildren,value:n.value,onOptionChange:e[0]||(e[0]=function(u){return t.$emit("option-change",u)}),onOptionFocusChange:e[1]||(e[1]=function(u){return t.$emit("option-focus-change",u)}),onOptionFocusEnterChange:e[2]||(e[2]=function(u){return t.$emit("option-focus-enter-change",u)}),pt:t.pt,unstyled:t.unstyled},null,8,["class","selectId","focusedOptionId","options","activeOptionPath","level","templates","optionLabel","optionValue","optionDisabled","optionGroupIcon","optionGroupLabel","optionGroupChildren","value","pt","unstyled"])):x("",!0)],16,ke)}),128))],16)}H.render=Le;function L(t){"@babel/helpers - typeof";return L=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},L(t)}function z(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);e&&(i=i.filter(function(a){return Object.getOwnPropertyDescriptor(t,a).enumerable})),n.push.apply(n,i)}return n}function M(t){for(var e=1;e<arguments.length;e++){var n=arguments[e]!=null?arguments[e]:{};e%2?z(Object(n),!0).forEach(function(i){Se(t,i,n[i])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):z(Object(n)).forEach(function(i){Object.defineProperty(t,i,Object.getOwnPropertyDescriptor(n,i))})}return t}function Se(t,e,n){return(e=Ce(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function Ce(t){var e=Pe(t,"string");return L(e)=="symbol"?e:e+""}function Pe(t,e){if(L(t)!="object"||!t)return t;var n=t[Symbol.toPrimitive];if(n!==void 0){var i=n.call(t,e);if(L(i)!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}var N={name:"CascadeSelect",extends:Ie,inheritAttrs:!1,emits:["change","focus","blur","click","group-change","before-show","before-hide","hide","show"],outsideClickListener:null,matchMediaListener:null,scrollHandler:null,resizeListener:null,overlay:null,searchTimeout:null,searchValue:null,data:function(){return{clicked:!1,focused:!1,focusedOptionInfo:{index:-1,level:0,parentKey:""},activeOptionPath:[],overlayVisible:!1,dirty:!1,mobileActive:!1,query:null,queryMatches:!1}},watch:{options:function(){this.autoUpdateModel()}},mounted:function(){this.autoUpdateModel(),this.bindMatchMediaListener()},beforeUnmount:function(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindMatchMediaListener(),this.scrollHandler&&(this.scrollHandler.destroy(),this.scrollHandler=null),this.overlay&&(E.clear(this.overlay),this.overlay=null),this.mobileActive&&(this.mobileActive=!1)},methods:{getOptionLabel:function(e){return this.optionLabel?b(e,this.optionLabel):e},getOptionValue:function(e){return this.optionValue?b(e,this.optionValue):e},isOptionDisabled:function(e){return this.optionDisabled?b(e,this.optionDisabled):!1},getOptionGroupLabel:function(e){return this.optionGroupLabel?b(e,this.optionGroupLabel):null},getOptionGroupChildren:function(e,n){return ee(this.optionGroupChildren)?b(e,this.optionGroupChildren):b(e,this.optionGroupChildren[n])},isOptionGroup:function(e,n){return Object.prototype.hasOwnProperty.call(e,this.optionGroupChildren[n])},getProccessedOptionLabel:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=this.isProccessedOptionGroup(e);return n?this.getOptionGroupLabel(e.option,e.level):this.getOptionLabel(e.option)},isProccessedOptionGroup:function(e){return f(e?.children)},show:function(e){if(this.$emit("before-show"),this.overlayVisible=!0,this.activeOptionPath=this.$filled?this.findOptionPathByValue(this.d_value):this.activeOptionPath,this.$filled&&f(this.activeOptionPath)){var n=this.activeOptionPath[this.activeOptionPath.length-1];this.focusedOptionInfo={index:n.index,level:n.level,parentKey:n.parentKey}}else this.focusedOptionInfo={index:this.autoOptionFocus?this.findFirstFocusedOptionIndex():this.findSelectedOptionIndex(),level:0,parentKey:""};e&&P(this.$refs.focusInput)},hide:function(e){var n=this,i=function(){n.$emit("before-hide"),n.overlayVisible=!1,n.clicked=!1,n.activeOptionPath=[],n.focusedOptionInfo={index:-1,level:0,parentKey:""},e&&P(n.$refs.focusInput)};setTimeout(function(){i()},0)},onFocus:function(e){this.disabled||(this.focused=!0,this.$emit("focus",e))},onBlur:function(e){var n,i;this.focused=!1,this.focusedOptionInfo={index:-1,level:0,parentKey:""},this.searchValue="",this.$emit("blur",e),(n=(i=this.formField).onBlur)===null||n===void 0||n.call(i)},onKeyDown:function(e){if(this.disabled||this.loading){e.preventDefault();return}var n=e.metaKey||e.ctrlKey;switch(e.code){case"ArrowDown":this.onArrowDownKey(e);break;case"ArrowUp":this.onArrowUpKey(e);break;case"ArrowLeft":this.onArrowLeftKey(e);break;case"ArrowRight":this.onArrowRightKey(e);break;case"Home":this.onHomeKey(e);break;case"End":this.onEndKey(e);break;case"Space":this.onSpaceKey(e);break;case"Enter":case"NumpadEnter":this.onEnterKey(e);break;case"Escape":this.onEscapeKey(e);break;case"Tab":this.onTabKey(e);break;case"PageDown":case"PageUp":case"Backspace":case"ShiftLeft":case"ShiftRight":break;default:!n&&_(e.key)&&(!this.overlayVisible&&this.show(),this.searchOptions(e,e.key));break}this.clicked=!1},onOptionChange:function(e){var n=e.processedOption,i=e.type;if(!G(n)){var a=n.index,o=n.key,l=n.level,p=n.parentKey,h=n.children,s=f(h),d=this.activeOptionPath?this.activeOptionPath.filter(function(u){return u.parentKey!==p&&u.parentKey!==o}):[];this.focusedOptionInfo={index:a,level:l,parentKey:p},!(i=="hover"&&this.queryMatches)&&(s&&d.push(n),this.activeOptionPath=d)}},onOptionClick:function(e){var n=e.originalEvent,i=e.processedOption,a=e.isFocus,o=e.isHide,l=e.preventSelection,p=i.index,h=i.key,s=i.level,d=i.parentKey,u=this.isProccessedOptionGroup(i),g=this.isSelected(i);if(g)this.activeOptionPath=this.activeOptionPath.filter(function(C){return h!==C.key&&h.startsWith(C.key)}),this.focusedOptionInfo={index:p,level:s,parentKey:d};else if(u)this.onOptionChange(e),this.onOptionGroupSelect(n,i);else{var A=this.activeOptionPath.filter(function(C){return C.parentKey!==d});A.push(i),this.focusedOptionInfo={index:p,level:s,parentKey:d},(!l||i?.children.length!==0)&&(this.activeOptionPath=A,this.onOptionSelect(n,i,o))}a&&P(this.$refs.focusInput)},onOptionMouseEnter:function(e){this.focusOnHover&&(e.processedOption.level===0&&(this.dirty=!0),this.dirty||!this.dirty&&f(this.d_value)?this.onOptionChange(M(M({},e),{},{type:"hover"})):!this.dirty&&e.processedOption.level===0&&this.onOptionClick(M(M({},e),{},{type:"hover"})))},onOptionMouseMove:function(e){this.focused&&this.focusOnHover&&this.changeFocusedOptionIndex(e,e.processedOption.index)},onOptionSelect:function(e,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,a=this.getOptionValue(n?.option);this.activeOptionPath.forEach(function(o){return o.selected=!0}),this.updateModel(e,a),i&&this.hide(!0)},onOptionGroupSelect:function(e,n){this.dirty=!0,this.$emit("group-change",{originalEvent:e,value:n.option})},onContainerClick:function(e){this.disabled||this.loading||e.target.getAttribute("data-pc-section")==="clearicon"||e.target.closest('[data-pc-section="clearicon"]')||((!this.overlay||!this.overlay.contains(e.target))&&(this.overlayVisible?this.hide():this.show(),P(this.$refs.focusInput)),this.clicked=!0,this.$emit("click",e))},onClearClick:function(e){this.updateModel(e,null)},onOverlayClick:function(e){ue.emit("overlay-click",{originalEvent:e,target:this.$el})},onOverlayKeyDown:function(e){e.code==="Escape"&&this.onEscapeKey(e)},onArrowDownKey:function(e){if(!this.overlayVisible)this.show();else{var n=this.focusedOptionInfo.index!==-1?this.findNextOptionIndex(this.focusedOptionInfo.index):this.clicked?this.findFirstOptionIndex():this.findFirstFocusedOptionIndex();this.changeFocusedOptionIndex(e,n,!0)}e.preventDefault()},onArrowUpKey:function(e){if(e.altKey){if(this.focusedOptionInfo.index!==-1){var n=this.visibleOptions[this.focusedOptionInfo.index],i=this.isProccessedOptionGroup(n);!i&&this.onOptionChange({originalEvent:e,processedOption:n})}this.overlayVisible&&this.hide(),e.preventDefault()}else{var a=this.focusedOptionInfo.index!==-1?this.findPrevOptionIndex(this.focusedOptionInfo.index):this.clicked?this.findLastOptionIndex():this.findLastFocusedOptionIndex();this.changeFocusedOptionIndex(e,a,!0),!this.overlayVisible&&this.show(),e.preventDefault()}},onArrowLeftKey:function(e){var n=this;if(this.overlayVisible){var i=this.visibleOptions[this.focusedOptionInfo.index],a=this.activeOptionPath.find(function(p){return p.key===i?.parentKey}),o=this.focusedOptionInfo.parentKey===""||a&&a.key===this.focusedOptionInfo.parentKey,l=G(i?.parent);o&&(this.activeOptionPath=this.activeOptionPath.filter(function(p){return p.parentKey!==n.focusedOptionInfo.parentKey})),l||(this.focusedOptionInfo={index:-1,parentKey:a?a.parentKey:""},this.searchValue="",this.onArrowDownKey(e)),e.preventDefault()}},onArrowRightKey:function(e){if(this.overlayVisible){var n=this.visibleOptions[this.focusedOptionInfo.index],i=this.isProccessedOptionGroup(n);if(i){var a=this.activeOptionPath.some(function(o){return n?.key===o.key});a?(this.focusedOptionInfo={index:-1,parentKey:n?.key},this.searchValue="",this.onArrowDownKey(e)):this.onOptionChange({originalEvent:e,processedOption:n})}e.preventDefault()}},onHomeKey:function(e){this.changeFocusedOptionIndex(e,this.findFirstOptionIndex()),!this.overlayVisible&&this.show(),e.preventDefault()},onEndKey:function(e){this.changeFocusedOptionIndex(e,this.findLastOptionIndex()),!this.overlayVisible&&this.show(),e.preventDefault()},onEnterKey:function(e){if(!this.overlayVisible)this.focusedOptionInfo.index,this.onArrowDownKey(e);else if(this.focusedOptionInfo.index!==-1){var n=this.visibleOptions[this.focusedOptionInfo.index],i=this.isProccessedOptionGroup(n);this.onOptionClick({originalEvent:e,processedOption:n,preventSelection:!1}),!i&&this.hide()}e.preventDefault()},onSpaceKey:function(e){this.onEnterKey(e)},onEscapeKey:function(e){this.overlayVisible&&this.hide(!0),e.preventDefault()},onTabKey:function(e){if(this.focusedOptionInfo.index!==-1){var n=this.visibleOptions[this.focusedOptionInfo.index],i=this.isProccessedOptionGroup(n);!i&&this.onOptionChange({originalEvent:e,processedOption:n})}this.overlayVisible&&this.hide()},onOverlayEnter:function(e){E.set("overlay",e,this.$primevue.config.zIndex.overlay),Z(e,{position:"absolute",top:"0"}),this.alignOverlay(),this.scrollInView(),this.$attrSelector&&e.setAttribute(this.$attrSelector,"")},onOverlayAfterEnter:function(){this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),this.$emit("show")},onOverlayLeave:function(){this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener(),this.$emit("hide"),this.overlay=null,this.dirty=!1},onOverlayAfterLeave:function(e){E.clear(e)},alignOverlay:function(){this.appendTo==="self"?Y(this.overlay,this.$el):(this.overlay.style.minWidth=Q(this.$el)+"px",X(this.overlay,this.$el))},bindOutsideClickListener:function(){var e=this;this.outsideClickListener||(this.outsideClickListener=function(n){e.overlayVisible&&e.overlay&&!e.$el.contains(n.target)&&!e.overlay.contains(n.target)&&e.hide()},document.addEventListener("click",this.outsideClickListener,!0))},unbindOutsideClickListener:function(){this.outsideClickListener&&(document.removeEventListener("click",this.outsideClickListener,!0),this.outsideClickListener=null)},bindScrollListener:function(){var e=this;this.scrollHandler||(this.scrollHandler=new J(this.$refs.container,function(){e.overlayVisible&&e.hide()})),this.scrollHandler.bindScrollListener()},unbindScrollListener:function(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener:function(){var e=this;this.resizeListener||(this.resizeListener=function(){e.overlayVisible&&!$()&&e.hide()},window.addEventListener("resize",this.resizeListener))},unbindResizeListener:function(){this.resizeListener&&(window.removeEventListener("resize",this.resizeListener),this.resizeListener=null)},bindMatchMediaListener:function(){var e=this;if(!this.matchMediaListener){var n=matchMedia("(max-width: ".concat(this.breakpoint,")"));this.query=n,this.queryMatches=n.matches,this.matchMediaListener=function(){e.queryMatches=n.matches,e.mobileActive=!1},this.query.addEventListener("change",this.matchMediaListener)}},unbindMatchMediaListener:function(){this.matchMediaListener&&(this.query.removeEventListener("change",this.matchMediaListener),this.matchMediaListener=null)},isOptionMatched:function(e){var n;return this.isValidOption(e)&&((n=this.getProccessedOptionLabel(e))===null||n===void 0?void 0:n.toLocaleLowerCase(this.searchLocale).startsWith(this.searchValue.toLocaleLowerCase(this.searchLocale)))},isValidOption:function(e){return f(e)&&!this.isOptionDisabled(e.option)},isValidSelectedOption:function(e){return this.isValidOption(e)&&this.isSelected(e)},isSelected:function(e){return this.activeOptionPath&&this.activeOptionPath.some(function(n){return n.key===e.key})},findFirstOptionIndex:function(){var e=this;return this.visibleOptions.findIndex(function(n){return e.isValidOption(n)})},findLastOptionIndex:function(){var e=this;return F(this.visibleOptions,function(n){return e.isValidOption(n)})},findNextOptionIndex:function(e){var n=this,i=e<this.visibleOptions.length-1?this.visibleOptions.slice(e+1).findIndex(function(a){return n.isValidOption(a)}):-1;return i>-1?i+e+1:e},findPrevOptionIndex:function(e){var n=this,i=e>0?F(this.visibleOptions.slice(0,e),function(a){return n.isValidOption(a)}):-1;return i>-1?i:e},findSelectedOptionIndex:function(){var e=this;return this.visibleOptions.findIndex(function(n){return e.isValidSelectedOption(n)})},findFirstFocusedOptionIndex:function(){var e=this.findSelectedOptionIndex();return e<0?this.findFirstOptionIndex():e},findLastFocusedOptionIndex:function(){var e=this.findSelectedOptionIndex();return e<0?this.findLastOptionIndex():e},findOptionPathByValue:function(e,n){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0;if(n=n||i===0&&this.processedOptions,!n)return null;if(G(e))return[];for(var a=0;a<n.length;a++){var o=n[a];if(B(e,this.getOptionValue(o.option),this.equalityKey))return[o];var l=this.findOptionPathByValue(e,o.children,i+1);if(l)return l.unshift(o),l}},searchOptions:function(e,n){var i=this;this.searchValue=(this.searchValue||"")+n;var a=-1,o=!1;return f(this.searchValue)&&(this.focusedOptionInfo.index!==-1?(a=this.visibleOptions.slice(this.focusedOptionInfo.index).findIndex(function(l){return i.isOptionMatched(l)}),a=a===-1?this.visibleOptions.slice(0,this.focusedOptionInfo.index).findIndex(function(l){return i.isOptionMatched(l)}):a+this.focusedOptionInfo.index):a=this.visibleOptions.findIndex(function(l){return i.isOptionMatched(l)}),a!==-1&&(o=!0),a===-1&&this.focusedOptionInfo.index===-1&&(a=this.findFirstFocusedOptionIndex()),a!==-1&&this.changeFocusedOptionIndex(e,a)),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(function(){i.searchValue="",i.searchTimeout=null},500),o},changeFocusedOptionIndex:function(e,n,i){this.focusedOptionInfo.index!==n&&(this.focusedOptionInfo.index=n,this.scrollInView(),this.focusOnHover&&this.onOptionClick({originalEvent:e,processedOption:this.visibleOptions[n],isHide:!1,preventSelection:i}),this.selectOnFocus&&this.onOptionChange({originalEvent:e,processedOption:this.visibleOptions[n],isHide:!1}))},scrollInView:function(){var e=this,n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:-1;this.$nextTick(function(){var i=n!==-1?"".concat(e.$id,"_").concat(n):e.focusedOptionId,a=W(e.list,'li[id="'.concat(i,'"]'));a&&a.scrollIntoView&&a.scrollIntoView({block:"nearest",inline:"start"})})},autoUpdateModel:function(){this.selectOnFocus&&this.autoOptionFocus&&!this.$filled&&(this.focusedOptionInfo.index=this.findFirstFocusedOptionIndex(),this.onOptionChange({processedOption:this.visibleOptions[this.focusedOptionInfo.index],isHide:!1}),!this.overlayVisible&&(this.focusedOptionInfo={index:-1,level:0,parentKey:""}))},updateModel:function(e,n){this.writeValue(n,e),this.$emit("change",{originalEvent:e,value:n})},createProcessedOptions:function(e){var n=this,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:"",l=[];return e&&e.forEach(function(p,h){var s=(o!==""?o+"_":"")+h,d={option:p,index:h,level:i,key:s,parent:a,parentKey:o};d.children=n.createProcessedOptions(n.getOptionGroupChildren(p,i),i+1,d,s),l.push(d)}),l},overlayRef:function(e){this.overlay=e}},computed:{hasSelectedOption:function(){return this.$filled},label:function(){var e=this.placeholder||"p-emptylabel";if(this.$filled){var n=this.findOptionPathByValue(this.d_value),i=f(n)?n[n.length-1]:null;return i?this.getOptionLabel(i.option):e}return e},processedOptions:function(){return this.createProcessedOptions(this.options||[])},visibleOptions:function(){var e=this,n=this.activeOptionPath&&this.activeOptionPath.find(function(i){return i.key===e.focusedOptionInfo.parentKey});return n?n.children:this.processedOptions},equalityKey:function(){return this.optionValue?null:this.dataKey},searchResultMessageText:function(){return f(this.visibleOptions)?this.searchMessageText.replaceAll("{0}",this.visibleOptions.length):this.emptySearchMessageText},searchMessageText:function(){return this.searchMessage||this.$primevue.config.locale.searchMessage||""},emptySearchMessageText:function(){return this.emptySearchMessage||this.$primevue.config.locale.emptySearchMessage||""},emptyMessageText:function(){return this.emptyMessage||this.$primevue.config.locale.emptyMessage||""},selectionMessageText:function(){return this.selectionMessage||this.$primevue.config.locale.selectionMessage||""},emptySelectionMessageText:function(){return this.emptySelectionMessage||this.$primevue.config.locale.emptySelectionMessage||""},selectedMessageText:function(){return this.$filled?this.selectionMessageText.replaceAll("{0}","1"):this.emptySelectionMessageText},focusedOptionId:function(){return this.focusedOptionInfo.index!==-1?"".concat(this.$id).concat(f(this.focusedOptionInfo.parentKey)?"_"+this.focusedOptionInfo.parentKey:"","_").concat(this.focusedOptionInfo.index):null},isClearIconVisible:function(){return this.showClear&&this.d_value!=null&&f(this.options)&&!this.disabled&&!this.loading}},components:{CascadeSelectSub:H,Portal:he,ChevronDownIcon:ce,SpinnerIcon:de,AngleRightIcon:q,TimesIcon:pe}};function S(t){"@babel/helpers - typeof";return S=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},S(t)}function R(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);e&&(i=i.filter(function(a){return Object.getOwnPropertyDescriptor(t,a).enumerable})),n.push.apply(n,i)}return n}function k(t){for(var e=1;e<arguments.length;e++){var n=arguments[e]!=null?arguments[e]:{};e%2?R(Object(n),!0).forEach(function(i){Me(t,i,n[i])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):R(Object(n)).forEach(function(i){Object.defineProperty(t,i,Object.getOwnPropertyDescriptor(n,i))})}return t}function Me(t,e,n){return(e=Ve(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function Ve(t){var e=Ke(t,"string");return S(e)=="symbol"?e:e+""}function Ke(t,e){if(S(t)!="object"||!t)return t;var n=t[Symbol.toPrimitive];if(n!==void 0){var i=n.call(t,e);if(S(i)!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}var xe=["id","disabled","placeholder","tabindex","aria-label","aria-labelledby","aria-expanded","aria-controls","aria-activedescendant","aria-invalid"];function Ge(t,e,n,i,a,o){var l=w("SpinnerIcon"),p=w("CascadeSelectSub"),h=w("Portal");return c(),y("div",r({ref:"container",class:t.cx("root"),style:t.sx("root"),onClick:e[5]||(e[5]=function(s){return o.onContainerClick(s)})},t.ptmi("root")),[m("div",r({class:"p-hidden-accessible"},t.ptm("hiddenInputContainer"),{"data-p-hidden-accessible":!0}),[m("input",r({ref:"focusInput",id:t.inputId,type:"text",class:t.inputClass,style:t.inputStyle,readonly:"",disabled:t.disabled,placeholder:t.placeholder,tabindex:t.disabled?-1:t.tabindex,role:"combobox","aria-label":t.ariaLabel,"aria-labelledby":t.ariaLabelledby,"aria-haspopup":"tree","aria-expanded":a.overlayVisible,"aria-controls":a.overlayVisible?t.$id+"_tree":void 0,"aria-activedescendant":a.focused?o.focusedOptionId:void 0,"aria-invalid":t.invalid||void 0,onFocus:e[0]||(e[0]=function(){return o.onFocus&&o.onFocus.apply(o,arguments)}),onBlur:e[1]||(e[1]=function(){return o.onBlur&&o.onBlur.apply(o,arguments)}),onKeydown:e[2]||(e[2]=function(){return o.onKeyDown&&o.onKeyDown.apply(o,arguments)})},k(k({},t.inputProps),t.ptm("hiddenInput"))),null,16,xe)],16),m("span",r({class:t.cx("label")},t.ptm("label")),[O(t.$slots,"value",{value:t.d_value,placeholder:t.placeholder},function(){return[se(V(o.label),1)]})],16),o.isClearIconVisible?O(t.$slots,"clearicon",{key:0,class:I(t.cx("clearIcon")),clearCallback:o.onClearClick},function(){return[(c(),v(K(t.clearIcon?"i":"TimesIcon"),r({ref:"clearIcon",class:[t.cx("clearIcon"),t.clearIcon],onClick:o.onClearClick},t.ptm("clearIcon"),{"data-pc-section":"clearicon"}),null,16,["class","onClick"]))]}):x("",!0),m("div",r({class:t.cx("dropdown"),role:"button",tabindex:"-1"},t.ptm("dropdown")),[t.loading?O(t.$slots,"loadingicon",{key:0,class:I(t.cx("loadingIcon"))},function(){return[t.loadingIcon?(c(),y("span",r({key:0,class:[t.cx("loadingIcon"),"pi-spin",t.loadingIcon],"aria-hidden":"true"},t.ptm("loadingIcon")),null,16)):(c(),v(l,r({key:1,class:t.cx("loadingIcon"),spin:"","aria-hidden":"true"},t.ptm("loadingIcon")),null,16,["class"]))]}):O(t.$slots,"dropdownicon",{key:1,class:I(t.cx("dropdownIcon"))},function(){return[(c(),v(K(t.dropdownIcon?"span":"ChevronDownIcon"),r({class:[t.cx("dropdownIcon"),t.dropdownIcon],"aria-hidden":"true"},t.ptm("dropdownIcon")),null,16,["class"]))]})],16),m("span",r({role:"status","aria-live":"polite",class:"p-hidden-accessible"},t.ptm("hiddenSearchResult"),{"data-p-hidden-accessible":!0}),V(o.searchResultMessageText),17),D(h,{appendTo:t.appendTo},{default:j(function(){return[D(ae,r({name:"p-anchored-overlay",onEnter:o.onOverlayEnter,onAfterEnter:o.onOverlayAfterEnter,onLeave:o.onOverlayLeave,onAfterLeave:o.onOverlayAfterLeave},t.ptm("transition")),{default:j(function(){return[a.overlayVisible?(c(),y("div",r({key:0,ref:o.overlayRef,class:[t.cx("overlay"),t.panelClass,t.overlayClass],style:[t.panelStyle,t.overlayStyle],onClick:e[3]||(e[3]=function(){return o.onOverlayClick&&o.onOverlayClick.apply(o,arguments)}),onKeydown:e[4]||(e[4]=function(){return o.onOverlayKeyDown&&o.onOverlayKeyDown.apply(o,arguments)})},k(k(k({},t.panelProps),t.overlayProps),t.ptm("overlay"))),[O(t.$slots,"header",{value:t.d_value,options:t.options}),m("div",r({class:t.cx("listContainer")},t.ptm("listContainer")),[D(p,{id:t.$id+"_tree",role:"tree","aria-orientation":"horizontal",selectId:t.$id,focusedOptionId:a.focused?o.focusedOptionId:void 0,options:o.processedOptions,activeOptionPath:a.activeOptionPath,level:0,templates:t.$slots,optionLabel:t.optionLabel,optionValue:t.optionValue,optionDisabled:t.optionDisabled,optionGroupIcon:t.optionGroupIcon,optionGroupLabel:t.optionGroupLabel,optionGroupChildren:t.optionGroupChildren,value:t.d_value,onOptionChange:o.onOptionClick,onOptionFocusChange:o.onOptionMouseMove,onOptionFocusEnterChange:o.onOptionMouseEnter,pt:t.pt,unstyled:t.unstyled},null,8,["id","selectId","focusedOptionId","options","activeOptionPath","templates","optionLabel","optionValue","optionDisabled","optionGroupIcon","optionGroupLabel","optionGroupChildren","value","onOptionChange","onOptionFocusChange","onOptionFocusEnterChange","pt","unstyled"])],16),m("span",r({role:"status","aria-live":"polite",class:"p-hidden-accessible"},t.ptm("hiddenSelectedMessage"),{"data-p-hidden-accessible":!0}),V(o.selectedMessageText),17),O(t.$slots,"footer",{value:t.d_value,options:t.options})],16)):x("",!0)]}),_:3},16,["onEnter","onAfterEnter","onLeave","onAfterLeave"])]}),_:3},8,["appendTo"])],16)}N.render=Ge;const T=le({inheritAttrs:!1,__name:"CilCascadeSelect",props:{modelValue:{},options:{},optionLabel:{},optionValue:{},optionGroupLabel:{},optionGroupChildren:{},placeholder:{},disabled:{type:Boolean},invalid:{type:Boolean}},emits:["update:modelValue"],setup(t,{emit:e}){const n=e;return(i,a)=>(c(),v(re(N),{class:"cil-cascade-select","model-value":t.modelValue,options:t.options,"option-label":t.optionLabel,"option-value":t.optionValue,"option-group-label":t.optionGroupLabel,"option-group-children":t.optionGroupChildren,placeholder:t.placeholder,disabled:t.disabled,invalid:t.invalid,"onUpdate:modelValue":a[0]||(a[0]=o=>n("update:modelValue",o))},null,8,["model-value","options","option-label","option-value","option-group-label","option-group-children","placeholder","disabled","invalid"]))}});T.__docgenInfo=Object.assign({displayName:T.name??T.__name},{exportName:"default",displayName:"CilCascadeSelect",type:1,props:[{name:"invalid",global:!1,description:"Whether the input has an error state.",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"disabled",global:!1,description:"When present, the element cannot be interacted with.",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"options",global:!1,description:"An array of selectitems to display as the available options.",tags:[],required:!1,type:"unknown[]",declarations:[],schema:{kind:"array",type:"unknown[]"}},{name:"modelValue",global:!1,description:"The bound value.",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"optionLabel",global:!1,description:"Property name or getter function to use as the label of an option.",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"placeholder",global:!1,description:"Default text to display when no option is selected.",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"optionValue",global:!1,description:"Property name or getter function to use as the value of an option.",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"optionGroupLabel",global:!1,description:"Property name or getter function to use as the label of an option group.",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"optionGroupChildren",global:!1,description:"Property name or getter function to use as the children of an option group.",tags:[],required:!1,type:"string[]",declarations:[],schema:{kind:"array",type:"string[]"}},{name:"style",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"},{name:"key",global:!1,description:"",tags:[],required:!1,type:"PropertyKey",declarations:[],schema:{kind:"enum",type:"PropertyKey",schema:["string","number","symbol"]}},{name:"ref",global:!1,description:"",tags:[],required:!1,type:"VNodeRef",declarations:[],schema:{kind:"enum",type:"VNodeRef",schema:["string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any>, refs: Record<...>): void"}]}},{name:"ref_for",global:!1,description:"",tags:[],required:!1,type:"boolean",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"ref_key",global:!1,description:"",tags:[],required:!1,type:"string",declarations:[],schema:"string"},{name:"class",global:!1,description:"",tags:[],required:!1,type:"unknown",declarations:[],schema:"unknown"}],events:[{name:"update:modelValue",description:"",tags:[],type:"[value: unknown]",signature:'(event: "update:modelValue", value: unknown): void',declarations:[],schema:["unknown"]}],slots:[],exposed:[{name:"invalid",type:"boolean",description:"Whether the input has an error state.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"disabled",type:"boolean",description:"When present, the element cannot be interacted with.",declarations:[],schema:{kind:"enum",type:"boolean",schema:["false","true"]}},{name:"options",type:"unknown[]",description:"An array of selectitems to display as the available options.",declarations:[],schema:{kind:"array",type:"unknown[]"}},{name:"modelValue",type:"unknown",description:"The bound value.",declarations:[],schema:"unknown"},{name:"optionLabel",type:"string",description:"Property name or getter function to use as the label of an option.",declarations:[],schema:"string"},{name:"placeholder",type:"string",description:"Default text to display when no option is selected.",declarations:[],schema:"string"},{name:"optionValue",type:"string",description:"Property name or getter function to use as the value of an option.",declarations:[],schema:"string"},{name:"optionGroupLabel",type:"string",description:"Property name or getter function to use as the label of an option group.",declarations:[],schema:"string"},{name:"optionGroupChildren",type:"string[]",description:"Property name or getter function to use as the children of an option group.",declarations:[],schema:{kind:"array",type:"string[]"}}],sourceFiles:"/home/lua-mota/Projects/frontend-paddock/packages/chassi/src/ui/form/cascade-select/CilCascadeSelect.vue"});export{T as _};
