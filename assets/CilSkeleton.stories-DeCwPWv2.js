import{_ as l}from"./CilSkeleton-DetwnRPf.js";import"./iframe-f2lP7eFx.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";import"./index-ZhWAdK_X.js";const h={title:"Ui/Feedback/Skeleton",component:l,tags:["autodocs"],argTypes:{shape:{control:"select",options:["rectangle","circle"],description:"Skeleton shape."},width:{control:"text",description:"Width (rectangle) or size (circle)."},height:{control:"text",description:"Height. For circles, set equal to width."},borderRadius:{control:"text",description:"Custom border radius."}}},e={args:{shape:"rectangle",width:"100%",height:"1.2rem",borderRadius:"4px"}},i={args:{shape:"circle",width:"4rem",height:"4rem"}},r={render:()=>({components:{CilSkeleton:l},template:`
      <div style="max-width:340px;border:1px solid var(--p-surface-200,#eee);border-radius:12px;overflow:hidden">
        <!-- Header image placeholder -->
        <CilSkeleton width="100%" height="180px" border-radius="0" />
        <div style="padding:16px;display:flex;flex-direction:column;gap:10px">
          <!-- Badge + date line -->
          <div style="display:flex;gap:8px;align-items:center">
            <CilSkeleton width="60px" height="20px" border-radius="999px" />
            <CilSkeleton width="90px" height="14px" border-radius="4px" />
          </div>
          <!-- Title -->
          <CilSkeleton width="80%" height="20px" border-radius="4px" />
          <!-- Description lines -->
          <CilSkeleton width="100%" height="14px" border-radius="4px" />
          <CilSkeleton width="90%" height="14px" border-radius="4px" />
          <CilSkeleton width="70%" height="14px" border-radius="4px" />
          <!-- Author row -->
          <div style="display:flex;align-items:center;gap:10px;margin-top:4px">
            <CilSkeleton shape="circle" size="36px" />
            <div style="flex:1;display:flex;flex-direction:column;gap:6px">
              <CilSkeleton width="50%" height="12px" border-radius="4px" />
              <CilSkeleton width="35%" height="10px" border-radius="4px" />
            </div>
          </div>
        </div>
      </div>
    `})},t={render:()=>({components:{CilSkeleton:l},template:`
      <div style="border:1px solid var(--p-surface-200,#eee);border-radius:8px;overflow:hidden">
        <!-- Header row -->
        <div style="display:grid;grid-template-columns:60px 1fr 1fr 1fr;gap:16px;padding:12px 16px;background:var(--p-surface-50,#fafafa)">
          <CilSkeleton width="100%" height="14px" />
          <CilSkeleton width="80%" height="14px" />
          <CilSkeleton width="70%" height="14px" />
          <CilSkeleton width="60%" height="14px" />
        </div>
        <!-- Data rows -->
        <div
          v-for="i in 5"
          :key="i"
          style="display:grid;grid-template-columns:60px 1fr 1fr 1fr;gap:16px;padding:14px 16px;border-top:1px solid var(--p-surface-100,#f5f5f5)"
        >
          <CilSkeleton width="100%" height="14px" />
          <CilSkeleton :width="(60 + i * 5) + '%'" height="14px" />
          <CilSkeleton :width="(50 + i * 3) + '%'" height="14px" />
          <CilSkeleton width="40%" height="20px" border-radius="999px" />
        </div>
      </div>
    `})},d={render:()=>({components:{CilSkeleton:l},template:`
      <div style="max-width:300px;display:flex;flex-direction:column;align-items:center;gap:12px;padding:24px">
        <CilSkeleton shape="circle" size="80px" />
        <CilSkeleton width="60%" height="18px" border-radius="4px" />
        <CilSkeleton width="40%" height="14px" border-radius="4px" />
        <div style="display:flex;gap:8px;width:100%;justify-content:center">
          <CilSkeleton width="80px" height="32px" border-radius="6px" />
          <CilSkeleton width="80px" height="32px" border-radius="6px" />
        </div>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    shape: 'rectangle',
    width: '100%',
    height: '1.2rem',
    borderRadius: '4px'
  }
}`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    shape: 'circle',
    width: '4rem',
    height: '4rem'
  }
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSkeleton
    },
    template: \`
      <div style="max-width:340px;border:1px solid var(--p-surface-200,#eee);border-radius:12px;overflow:hidden">
        <!-- Header image placeholder -->
        <CilSkeleton width="100%" height="180px" border-radius="0" />
        <div style="padding:16px;display:flex;flex-direction:column;gap:10px">
          <!-- Badge + date line -->
          <div style="display:flex;gap:8px;align-items:center">
            <CilSkeleton width="60px" height="20px" border-radius="999px" />
            <CilSkeleton width="90px" height="14px" border-radius="4px" />
          </div>
          <!-- Title -->
          <CilSkeleton width="80%" height="20px" border-radius="4px" />
          <!-- Description lines -->
          <CilSkeleton width="100%" height="14px" border-radius="4px" />
          <CilSkeleton width="90%" height="14px" border-radius="4px" />
          <CilSkeleton width="70%" height="14px" border-radius="4px" />
          <!-- Author row -->
          <div style="display:flex;align-items:center;gap:10px;margin-top:4px">
            <CilSkeleton shape="circle" size="36px" />
            <div style="flex:1;display:flex;flex-direction:column;gap:6px">
              <CilSkeleton width="50%" height="12px" border-radius="4px" />
              <CilSkeleton width="35%" height="10px" border-radius="4px" />
            </div>
          </div>
        </div>
      </div>
    \`
  })
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSkeleton
    },
    template: \`
      <div style="border:1px solid var(--p-surface-200,#eee);border-radius:8px;overflow:hidden">
        <!-- Header row -->
        <div style="display:grid;grid-template-columns:60px 1fr 1fr 1fr;gap:16px;padding:12px 16px;background:var(--p-surface-50,#fafafa)">
          <CilSkeleton width="100%" height="14px" />
          <CilSkeleton width="80%" height="14px" />
          <CilSkeleton width="70%" height="14px" />
          <CilSkeleton width="60%" height="14px" />
        </div>
        <!-- Data rows -->
        <div
          v-for="i in 5"
          :key="i"
          style="display:grid;grid-template-columns:60px 1fr 1fr 1fr;gap:16px;padding:14px 16px;border-top:1px solid var(--p-surface-100,#f5f5f5)"
        >
          <CilSkeleton width="100%" height="14px" />
          <CilSkeleton :width="(60 + i * 5) + '%'" height="14px" />
          <CilSkeleton :width="(50 + i * 3) + '%'" height="14px" />
          <CilSkeleton width="40%" height="20px" border-radius="999px" />
        </div>
      </div>
    \`
  })
}`,...t.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CilSkeleton
    },
    template: \`
      <div style="max-width:300px;display:flex;flex-direction:column;align-items:center;gap:12px;padding:24px">
        <CilSkeleton shape="circle" size="80px" />
        <CilSkeleton width="60%" height="18px" border-radius="4px" />
        <CilSkeleton width="40%" height="14px" border-radius="4px" />
        <div style="display:flex;gap:8px;width:100%;justify-content:center">
          <CilSkeleton width="80px" height="32px" border-radius="6px" />
          <CilSkeleton width="80px" height="32px" border-radius="6px" />
        </div>
      </div>
    \`
  })
}`,...d.parameters?.docs?.source}}};const x=["Text","Circle","CardSkeleton","TableSkeleton","ProfileSkeleton"];export{r as CardSkeleton,i as Circle,d as ProfileSkeleton,t as TableSkeleton,e as Text,x as __namedExportsOrder,h as default};
