import{_ as g}from"./CilChart-zeMHS9Oa.js";import"./iframe-f2lP7eFx.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DkqCTD3N.js";const c=["Jan","Fev","Mar","Abr","Mai","Jun"],a="#6366f1",n="#22c55e",l="#f59e0b",d="#ef4444",p="#3b82f6",A={title:"Ui/DataDisplay/Chart",component:g,tags:["autodocs"],argTypes:{type:{control:"select",options:["bar","line","pie","doughnut","radar","polarArea"]}}},o={args:{type:"bar",data:{labels:c,datasets:[{label:"Orcamentos gerados",data:[412,538,490,621,574,710],backgroundColor:a},{label:"Sinistros abertos",data:[188,231,197,278,243,310],backgroundColor:l}]},options:{responsive:!0,plugins:{legend:{position:"top"}}}}},r={args:{type:"line",data:{labels:c,datasets:[{label:"Oficinas ativas",data:[320,345,360,388,402,430],borderColor:a,backgroundColor:"rgba(99,102,241,.1)",fill:!0,tension:.4},{label:"Novos parceiros",data:[12,18,10,24,16,22],borderColor:n,backgroundColor:"rgba(34,197,94,.1)",fill:!0,tension:.4}]},options:{responsive:!0,plugins:{legend:{position:"top"}}}}},e={args:{type:"pie",data:{labels:["Colisao","Roubo/Furto","Incendio","Granizo","Outros"],datasets:[{data:[44,24,12,10,10],backgroundColor:[a,d,l,p,n]}]},options:{responsive:!0,plugins:{legend:{position:"right"}}}}},s={args:{type:"doughnut",data:{labels:["Aprovados","Pendentes","Recusados"],datasets:[{data:[58,28,14],backgroundColor:[n,l,d],hoverOffset:6}]},options:{animation:!1,responsive:!0,plugins:{legend:{position:"bottom"}}}}},t={args:{type:"radar",data:{labels:["Agilidade","Qualidade","Integracao","Comunicacao","Custo","Satisfacao"],datasets:[{label:"Oficina Premium SP",data:[88,92,85,90,78,95],borderColor:a,backgroundColor:"rgba(99,102,241,.15)"},{label:"MasterAuto",data:[76,88,80,74,90,82],borderColor:n,backgroundColor:"rgba(34,197,94,.15)"}]},options:{responsive:!0,scales:{r:{min:0,max:100}}}}},i={args:{type:"polarArea",data:{labels:["Funilaria","Pintura","Mecanica","Eletrica","Vidros"],datasets:[{data:[32,28,22,12,6],backgroundColor:[a,n,l,d,p].map(u=>`${u}cc`)}]},options:{responsive:!0,plugins:{legend:{position:"right"}}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'bar',
    data: {
      labels: MONTHS,
      datasets: [{
        label: 'Orcamentos gerados',
        data: [412, 538, 490, 621, 574, 710],
        backgroundColor: PRIMARY
      }, {
        label: 'Sinistros abertos',
        data: [188, 231, 197, 278, 243, 310],
        backgroundColor: WARN
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'top'
        }
      }
    }
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'line',
    data: {
      labels: MONTHS,
      datasets: [{
        label: 'Oficinas ativas',
        data: [320, 345, 360, 388, 402, 430],
        borderColor: PRIMARY,
        backgroundColor: 'rgba(99,102,241,.1)',
        fill: true,
        tension: 0.4
      }, {
        label: 'Novos parceiros',
        data: [12, 18, 10, 24, 16, 22],
        borderColor: SUCCESS,
        backgroundColor: 'rgba(34,197,94,.1)',
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'top'
        }
      }
    }
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'pie',
    data: {
      labels: ['Colisao', 'Roubo/Furto', 'Incendio', 'Granizo', 'Outros'],
      datasets: [{
        data: [44, 24, 12, 10, 10],
        backgroundColor: [PRIMARY, DANGER, WARN, INFO, SUCCESS]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'right'
        }
      }
    }
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'doughnut',
    data: {
      labels: ['Aprovados', 'Pendentes', 'Recusados'],
      datasets: [{
        data: [58, 28, 14],
        backgroundColor: [SUCCESS, WARN, DANGER],
        hoverOffset: 6
      }]
    },
    options: {
      animation: false,
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'radar',
    data: {
      labels: ['Agilidade', 'Qualidade', 'Integracao', 'Comunicacao', 'Custo', 'Satisfacao'],
      datasets: [{
        label: 'Oficina Premium SP',
        data: [88, 92, 85, 90, 78, 95],
        borderColor: PRIMARY,
        backgroundColor: 'rgba(99,102,241,.15)'
      }, {
        label: 'MasterAuto',
        data: [76, 88, 80, 74, 90, 82],
        borderColor: SUCCESS,
        backgroundColor: 'rgba(34,197,94,.15)'
      }]
    },
    options: {
      responsive: true,
      scales: {
        r: {
          min: 0,
          max: 100
        }
      }
    }
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'polarArea',
    data: {
      labels: ['Funilaria', 'Pintura', 'Mecanica', 'Eletrica', 'Vidros'],
      datasets: [{
        data: [32, 28, 22, 12, 6],
        backgroundColor: [PRIMARY, SUCCESS, WARN, DANGER, INFO].map(c => \`\${c}cc\`)
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'right'
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};const R=["Bar","Line","Pie","Doughnut","Radar","PolarArea"];export{o as Bar,s as Doughnut,r as Line,e as Pie,i as PolarArea,t as Radar,R as __namedExportsOrder,A as default};
