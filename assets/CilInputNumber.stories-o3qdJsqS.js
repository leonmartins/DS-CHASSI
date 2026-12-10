import{_ as c}from"./CilInputNumber-d1gd2aMc.js";import"./iframe-f2lP7eFx.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BXNqMYbw.js";import"./index-CLBn055j.js";import"./index-p5AFWaey.js";import"./index-DkqCTD3N.js";import"./index-CC-WEWR_.js";import"./index-CYCYrHGz.js";import"./index-DilP46Z3.js";import"./index-CF2RvB78.js";import"./index-Y8h1YVE-.js";import"./index-ZhWAdK_X.js";const B={title:"Ui/Form/InputNumber",component:c,tags:["autodocs"],argTypes:{mode:{control:"select",options:["decimal","currency"]},showButtons:{control:"boolean"},buttonLayout:{control:"select",options:["stacked","horizontal","vertical"]},disabled:{control:"boolean"},readonly:{control:"boolean"},invalid:{control:"boolean"}}},e={args:{modelValue:85e3,placeholder:"Valor do veiculo (R$)"}},r={args:{modelValue:1,showButtons:!0,min:1,max:10}},o={args:{modelValue:1,showButtons:!0,buttonLayout:"horizontal",min:1,max:99,step:1}},a={args:{modelValue:4579,mode:"currency",currency:"BRL",locale:"pt-BR"}},n={args:{modelValue:2499,mode:"currency",currency:"USD",locale:"en-US",minFractionDigits:2}},t={args:{modelValue:15,suffix:"%",min:0,max:100}},s={args:{modelValue:4579,disabled:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 85000,
    placeholder: 'Valor do veiculo (R$)'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 1,
    showButtons: true,
    min: 1,
    max: 10
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 1,
    showButtons: true,
    buttonLayout: 'horizontal',
    min: 1,
    max: 99,
    step: 1
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 4579.0,
    mode: 'currency',
    currency: 'BRL',
    locale: 'pt-BR'
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 2499.0,
    mode: 'currency',
    currency: 'USD',
    locale: 'en-US',
    minFractionDigits: 2
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 15,
    suffix: '%',
    min: 0,
    max: 100
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 4579,
    disabled: true
  }
}`,...s.parameters?.docs?.source}}};const x=["Default","WithButtons","HorizontalButtons","Currency","USDCurrency","WithSuffix","Disabled"];export{a as Currency,e as Default,s as Disabled,o as HorizontalButtons,n as USDCurrency,r as WithButtons,t as WithSuffix,x as __namedExportsOrder,B as default};
