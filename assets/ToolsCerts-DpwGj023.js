import{r as K,g as Q,j as t,b as U,c as V}from"./index-JrD7xt6j.js";import{S as Y,R as ee}from"./SectionHead-CxdM_nGZ.js";var b={},$;function te(){if($)return b;$=1;function a(s){if(typeof window>"u")return;const c=document.createElement("style");return c.setAttribute("type","text/css"),c.innerHTML=s,document.head.appendChild(c),s}Object.defineProperty(b,"__esModule",{value:!0});var e=K();function z(s){return s&&typeof s=="object"&&"default"in s?s:{default:s}}var i=z(e);a(`.rfm-marquee-container {
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  position: relative;
  width: var(--width);
  transform: var(--transform);
}
.rfm-marquee-container:hover div {
  animation-play-state: var(--pause-on-hover);
}
.rfm-marquee-container:active div {
  animation-play-state: var(--pause-on-click);
}

.rfm-overlay {
  position: absolute;
  width: 100%;
  height: 100%;
}
.rfm-overlay::before, .rfm-overlay::after {
  background: linear-gradient(to right, var(--gradient-color), rgba(255, 255, 255, 0));
  content: "";
  height: 100%;
  position: absolute;
  width: var(--gradient-width);
  z-index: 2;
  pointer-events: none;
  touch-action: none;
}
.rfm-overlay::after {
  right: 0;
  top: 0;
  transform: rotateZ(180deg);
}
.rfm-overlay::before {
  left: 0;
  top: 0;
}

.rfm-marquee {
  flex: 0 0 auto;
  min-width: var(--min-width);
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  animation: scroll var(--duration) linear var(--delay) var(--iteration-count);
  animation-play-state: var(--play);
  animation-delay: var(--delay);
  animation-direction: var(--direction);
}
@keyframes scroll {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-100%);
  }
}

.rfm-initial-child-container {
  flex: 0 0 auto;
  display: flex;
  min-width: auto;
  flex-direction: row;
  align-items: center;
}

.rfm-child {
  transform: var(--transform);
}`);const A=e.forwardRef(function({style:c={},className:D="",autoFill:m=!1,play:u=!0,pauseOnHover:w=!1,pauseOnClick:j=!1,direction:n="left",speed:h=50,delay:M=0,loop:N=0,gradient:W=!1,gradientColor:k="white",gradientWidth:x=200,onFinish:I,onCycleComplete:B,onMount:C,children:v},X){const[q,F]=e.useState(0),[g,P]=e.useState(0),[y,_]=e.useState(1),[R,Z]=e.useState(!1),G=e.useRef(null),o=X||G,f=e.useRef(null),p=e.useCallback(()=>{if(f.current&&o.current){const r=o.current.getBoundingClientRect(),S=f.current.getBoundingClientRect();let l=r.width,d=S.width;(n==="up"||n==="down")&&(l=r.height,d=S.height),_(m&&l&&d&&d<l?Math.ceil(l/d):1),F(l),P(d)}},[m,o,n]);e.useEffect(()=>{if(R&&(p(),f.current&&o.current)){const r=new ResizeObserver(()=>p());return r.observe(o.current),r.observe(f.current),()=>{r&&r.disconnect()}}},[p,o,R]),e.useEffect(()=>{p()},[p,v]),e.useEffect(()=>{Z(!0)},[]),e.useEffect(()=>{typeof C=="function"&&C()},[]);const T=e.useMemo(()=>m?g*y/h:g<q?q/h:g/h,[m,q,g,y,h]),H=e.useMemo(()=>Object.assign(Object.assign({},c),{"--pause-on-hover":!u||w?"paused":"running","--pause-on-click":!u||w&&!j||j?"paused":"running","--width":n==="up"||n==="down"?"100vh":"100%","--transform":n==="up"?"rotate(-90deg)":n==="down"?"rotate(90deg)":"none"}),[c,u,w,j,n]),J=e.useMemo(()=>({"--gradient-color":k,"--gradient-width":typeof x=="number"?`${x}px`:x}),[k,x]),O=e.useMemo(()=>({"--play":u?"running":"paused","--direction":n==="left"?"normal":"reverse","--duration":`${T}s`,"--delay":`${M}s`,"--iteration-count":N?`${N}`:"infinite","--min-width":m?"auto":"100%"}),[u,n,T,M,N,m]),E=e.useMemo(()=>({"--transform":n==="up"?"rotate(90deg)":n==="down"?"rotate(-90deg)":"none"}),[n]),L=e.useCallback(r=>[...Array(Number.isFinite(r)&&r>=0?r:0)].map((S,l)=>i.default.createElement(e.Fragment,{key:l},e.Children.map(v,d=>i.default.createElement("div",{style:E,className:"rfm-child"},d)))),[E,v]);return R?i.default.createElement("div",{ref:o,style:H,className:"rfm-marquee-container "+D},W&&i.default.createElement("div",{style:J,className:"rfm-overlay"}),i.default.createElement("div",{className:"rfm-marquee",style:O,onAnimationIteration:B,onAnimationEnd:I},i.default.createElement("div",{className:"rfm-initial-child-container",ref:f},e.Children.map(v,r=>i.default.createElement("div",{style:E,className:"rfm-child"},r))),L(y-1)),i.default.createElement("div",{className:"rfm-marquee",style:O},L(y))):null});return b.default=A,b}var ne=te();const re=Q(ne);function ie(){return t.jsxs("section",{id:"tools","data-sheet":"05","data-sheet-label":"TOOLS+CERTS","data-testid":"tools-section",className:"py-32 md:py-44",children:[t.jsx("div",{className:"px-6 md:px-16 lg:px-24",children:t.jsx(Y,{index:"05",title:"TOOLS",note:"Instrument rack — 13"})}),t.jsx("div",{className:"border-y border-neutral-800 bg-[#0F0F0F] py-6 md:py-8 select-none overflow-hidden","data-testid":"tools-marquee",children:t.jsx(re,{speed:22,gradient:!1,"aria-label":"Tools and methods ticker",children:U.map(a=>t.jsxs("span",{className:"font-mono uppercase text-xl md:text-3xl tracking-[0.08em] text-neutral-400 mx-5 md:mx-8 whitespace-nowrap",children:[a," ",t.jsx("span",{className:"text-ember","aria-hidden":"true",children:"//"})]},a))})}),t.jsxs("div",{className:"px-6 md:px-16 lg:px-24 mt-20 md:mt-28",children:[t.jsx("p",{className:"font-mono text-[10px] tracking-[0.3em] text-faint uppercase mb-8",children:"Certifications — verified (04)"}),t.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 border-t border-l border-neutral-800",children:V.map((a,e)=>t.jsx(ee,{type:"rise",delay:e*.06,className:"h-full",children:t.jsxs("div",{"data-testid":`cert-card-${a.code.toLowerCase()}`,className:"border-r border-b border-neutral-800 p-6 md:p-8 h-full hover:bg-panel transition-colors duration-300",children:[t.jsx("p",{className:"font-mono text-[10px] tracking-[0.25em] text-ember",children:a.code}),t.jsx("h3",{className:"mt-3 font-display font-expanded font-bold uppercase tracking-tight text-2xl md:text-3xl text-paper",children:a.name}),t.jsx("p",{className:"mt-2 font-mono text-[11px] md:text-xs tracking-[0.12em] text-dim uppercase",children:a.desc})]})},a.code))})]})]})}export{ie as default};
