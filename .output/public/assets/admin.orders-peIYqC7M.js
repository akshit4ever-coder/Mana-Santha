const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./updateOrderStatus.functions-D-Lw36Ne.js","./createServerFn-DKozGXLx.js","./redirect-Dhm19zUi.js","./index-DZil6VRp.js","./client-BhOzVawn.js","./react-dom-BrzbrZAU.js","./link-DaDJSVYB.js","./invariant-DEEwAagU.js","./qss-Bqk2G4CH.js","./root-DLTE-HSj.js"])))=>i.map(i=>d[i]);
import{a as e,l as t,p as n,u as r}from"./client-BhOzVawn.js";import{t as i}from"./useQuery-CDO9p0Wb.js";import{t as a}from"./useMutation-DKSPDrNX.js";import{a as o,i as s,n as c,r as l,t as u}from"./select-BZ5dxN-A.js";import{a as d,n as f,o as p,r as m,t as h}from"./dialog-xAyzIq8_.js";import{n as g}from"./format-CA24X11b.js";import{c as _,g as v,h as y,i as b,o as x}from"./index-DZil6VRp.js";import{a as S,i as C,n as w,o as T,r as E,t as D}from"./table-Cr5hUUiM.js";var O=n(r()),k=t(),A=[`pending`,`confirmed`,`packed`,`out_for_delivery`,`delivered`,`cancelled`,`refunded`],j={pending:[`confirmed`,`cancelled`],confirmed:[`packed`,`cancelled`],packed:[`out_for_delivery`,`cancelled`],out_for_delivery:[`delivered`],delivered:[`refunded`],cancelled:[],refunded:[]},M=e=>e?[e.line1,e.line2,e.city,e.state,e.pincode].filter(Boolean).join(`, `):`Address not available`;function N(e){return e?new Date(e).toLocaleString(`en-IN`,{dateStyle:`medium`,timeStyle:`short`}):`—`}function P(e=[]){return(e||[]).reduce((e,t)=>e+Number(t?.quantity||0),0)}function F(e){let t=[e?.variant_name,e?.unit,e?.variant_unit,e?.weight,e?.size].filter(Boolean);return t.length===0?``:t[0]}function I(e){let t=String(e||``).trim().toLowerCase();if(!t)return A;if(t===`delivered`||t===`cancelled`||t===`refunded`)return[];let n=j[t]||[],r=A.indexOf(t);return n.length>0?[t,...n]:r>=0?[t]:A}function L(){let t=v(),{filter:n}=b.useSearch(),[r,A]=(0,O.useState)(null),{data:L}=i({queryKey:[`admin-orders`,n],queryFn:async()=>{let t=e.from(`orders`).select(`*, order_items(*)`);if(n===`today`){let e=new Date;e.setHours(0,0,0,0),t=t.gte(`created_at`,e.toISOString())}n===`pending`&&(t=t.eq(`status`,`pending`));let{data:r,error:i}=await t.order(`created_at`,{ascending:!1});if(i)throw console.error(`ORDER_ITEMS FETCH ERROR`,{code:i?.code,message:i?.message,details:i?.details,hint:i?.hint}),i;return(r??[]).map(e=>({...e,order_items:Array.isArray(e.order_items)?e.order_items:[]}))}}),R=(0,O.useMemo)(()=>{if(!r)return null;let e=Array.isArray(r.order_items)?r.order_items:[],t=e.reduce((e,t)=>e+Number(t.subtotal||t.price*t.quantity||0),0),n=Number(r.delivery_fee||0),i=Number(r.discount||0),a=Number(r.total||t+n-i);return{...r,lineItems:e,subtotal:t,deliveryFee:n,discount:i,grandTotal:a}},[r]),z=()=>{let e=document.querySelector(`.bill-print`);if(!e){window.print();return}let t=document.createElement(`div`);t.id=`mana-santha-bill-print-root`,t.innerHTML=e.outerHTML;let n=document.getElementById(`mana-santha-bill-print-root`);n&&n.remove(),document.body.appendChild(t);let r=()=>{let e=document.getElementById(`mana-santha-bill-print-root`);e&&e.remove(),document.body.style.padding=``};document.body.style.padding=`0`;let i=document.createElement(`style`);i.textContent=`
      @media print {
        @page { size: A4 portrait; margin: 10mm 8mm; }
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          background: #fff !important;
          height: auto !important;
          overflow: visible !important;
        }
        body > *:not(#mana-santha-bill-print-root) {
          display: none !important;
        }
        #mana-santha-bill-print-root {
          display: block !important;
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          background: #fff !important;
          box-shadow: none !important;
          overflow: visible !important;
          page-break-inside: avoid;
          break-inside: avoid;
        }
        #mana-santha-bill-print-root .bill-print {
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
          border: 1px solid #e5e7eb !important;
          box-shadow: none !important;
          overflow: visible !important;
          page-break-inside: avoid;
          break-inside: avoid;
        }
        .no-print { display: none !important; }
      }
    `,document.head.appendChild(i),window.addEventListener(`afterprint`,r,{once:!0}),window.setTimeout(()=>window.print(),50)},B=a({mutationFn:async({id:e,status:t})=>{let{updateOrderStatus:n}=await x(async()=>{let{updateOrderStatus:e}=await import(`./updateOrderStatus.functions-D-Lw36Ne.js`);return{updateOrderStatus:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url),r=await n({data:{id:e,status:t}});if(!r?.success)throw Error(r?.error||`Invalid order status transition.`);return r},onSuccess:()=>{t.invalidateQueries({queryKey:[`admin-orders`]}),y.success(`Order updated`)},onError:e=>y.error(e.message||`Invalid order status transition.`)});return(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h1`,{className:`mb-4 text-2xl font-bold md:text-3xl`,children:n===`today`?`Today's Orders`:n===`pending`?`Pending Orders`:`Orders`}),(0,k.jsx)(`div`,{className:`rounded-xl border bg-card shadow-card`,children:(0,k.jsxs)(D,{children:[(0,k.jsx)(S,{children:(0,k.jsxs)(T,{children:[(0,k.jsx)(C,{children:`Order`}),(0,k.jsx)(C,{children:`Customer`}),(0,k.jsx)(C,{children:`Delivery`}),(0,k.jsx)(C,{children:`Items`}),(0,k.jsx)(C,{children:`Total`}),(0,k.jsx)(C,{children:`Payment`}),(0,k.jsx)(C,{children:`Status`})]})}),(0,k.jsx)(w,{children:L?.map(e=>{let t=e.address_snapshot?.full_name||`Unknown customer`,n=e.address_snapshot?.phone||`No phone`,r=M(e.address_snapshot),i=String(e.status||``).toLowerCase(),a=i===`cancelled`,d=i===`delivered`,f=i===`refunded`,p=I(i),m=e.cancelled_by===`admin`?`Cancelled by Admin`:`Cancelled by Customer`;return(0,k.jsxs)(T,{children:[(0,k.jsxs)(E,{children:[(0,k.jsx)(`div`,{className:`font-medium`,children:e.order_number}),(0,k.jsx)(`div`,{className:`text-xs text-muted-foreground`,children:new Date(e.created_at).toLocaleString(`en-IN`)})]}),(0,k.jsxs)(E,{className:`text-sm`,children:[(0,k.jsx)(`div`,{className:`font-medium`,children:t}),(0,k.jsx)(`div`,{className:`text-xs text-muted-foreground`,children:n}),a&&(0,k.jsx)(`div`,{className:`mt-1 text-[10px] uppercase tracking-wide text-red-600`,children:m})]}),(0,k.jsxs)(E,{className:`text-sm`,children:[(0,k.jsx)(`div`,{className:`max-w-[220px]`,children:r}),(0,k.jsxs)(`div`,{className:`text-xs text-muted-foreground`,children:[e.address_snapshot?.city||`City not available`,e.address_snapshot?.state?`, ${e.address_snapshot.state}`:``]}),(0,k.jsxs)(`div`,{className:`mt-2 text-xs font-medium text-primary`,children:[`Delivery: `,e.delivery_date?new Date(e.delivery_date).toLocaleDateString(`en-IN`,{day:`numeric`,month:`short`,year:`numeric`}):`Today (same day)`]}),a&&e.cancellation_reason&&(0,k.jsxs)(`div`,{className:`mt-2 rounded bg-red-50 p-2 text-xs text-red-700`,children:[`Reason: `,e.cancellation_reason]})]}),(0,k.jsxs)(E,{className:`text-sm`,children:[(0,k.jsxs)(`div`,{className:`font-medium`,children:[(e.order_items??[]).length,` items`]}),(0,k.jsxs)(`div`,{className:`mt-1 space-y-1 text-xs text-muted-foreground`,children:[(e.order_items??[]).slice(0,3).map(e=>(0,k.jsxs)(`div`,{children:[e.name,F(e)?` — ${F(e)}`:``,` × `,e.quantity]},e.id||`${e.name}-${e.quantity}`)),(e.order_items??[]).length>3&&(0,k.jsxs)(`div`,{children:[`+`,(e.order_items??[]).length-3,` more`]})]}),(0,k.jsxs)(`div`,{className:`mt-1 text-[11px] text-muted-foreground`,children:[P(e.order_items),` qty`]})]}),(0,k.jsx)(E,{className:`font-semibold`,children:g(e.total)}),(0,k.jsx)(E,{className:`text-sm uppercase`,children:e.payment_method}),(0,k.jsx)(E,{children:(0,k.jsxs)(`div`,{className:`space-y-2`,children:[d?(0,k.jsx)(`div`,{className:`inline-flex items-center rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700`,children:`✓ Delivered (Final)`}):a||f?(0,k.jsx)(`div`,{className:`rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600`,children:a?m:`Refunded`}):(0,k.jsxs)(u,{value:e.status,onValueChange:t=>B.mutate({id:e.id,status:t}),children:[(0,k.jsx)(s,{className:`w-44`,children:(0,k.jsx)(o,{})}),(0,k.jsx)(c,{children:p.map(e=>(0,k.jsx)(l,{value:e,disabled:!j[i]?.includes(e)&&e!==i,children:e.replace(/_/g,` `)},e))})]}),(0,k.jsx)(_,{variant:`outline`,size:`sm`,onClick:()=>A(e),children:`View Bill`}),a&&e.updated_at&&(0,k.jsxs)(`div`,{className:`text-[10px] text-muted-foreground`,children:[`Cancelled at: `,new Date(e.updated_at).toLocaleString(`en-IN`)]}),d&&(0,k.jsx)(`div`,{className:`text-[10px] text-muted-foreground`,children:`This order has been delivered and can no longer be modified.`})]})})]},e.id)})})]})}),(0,k.jsx)(h,{open:!!r,onOpenChange:e=>!e&&A(null),children:(0,k.jsxs)(f,{className:`max-h-[90vh] overflow-y-auto sm:max-w-2xl`,children:[(0,k.jsxs)(d,{children:[(0,k.jsx)(p,{children:`Order Bill`}),(0,k.jsxs)(m,{children:[`Proof of purchase for order #`,R?.order_number||r?.order_number||`—`]})]}),R&&(0,k.jsxs)(`div`,{className:`space-y-4`,children:[(0,k.jsx)(`style`,{children:`
                @media print {
                  @page {
                    size: A4 portrait;
                    margin: 10mm 8mm;
                  }

                  html, body {
                    height: auto !important;
                    overflow: visible !important;
                    background: #fff !important;
                  }

                  body * {
                    visibility: hidden;
                  }

                  .bill-print,
                  .bill-print * {
                    visibility: visible;
                  }

                  .bill-print {
                    position: static !important;
                    display: block !important;
                    width: 100% !important;
                    max-width: 100% !important;
                    min-height: auto !important;
                    height: auto !important;
                    margin: 0 !important;
                    padding: 0 !important;
                    border: 1px solid #e5e7eb !important;
                    box-shadow: none !important;
                    overflow: visible !important;
                    break-inside: avoid;
                    page-break-inside: avoid;
                    -webkit-print-color-adjust: exact;
                    print-color-adjust: exact;
                  }

                  .no-print,
                  [data-radix-portal],
                  .dialog-overlay,
                  [role="dialog"] > *:not(.bill-print) {
                    display: none !important;
                    visibility: hidden !important;
                  }
                }
              `}),(0,k.jsxs)(`div`,{className:`bill-print rounded-xl border bg-white p-4 shadow-sm sm:p-5`,children:[(0,k.jsxs)(`div`,{className:`flex items-start justify-between gap-3 border-b pb-3`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`div`,{className:`text-xl font-bold text-emerald-700 sm:text-2xl`,children:`Mana Santa`}),(0,k.jsx)(`div`,{className:`text-[10px] text-muted-foreground sm:text-xs`,children:`Fresh groceries & essentials`})]}),(0,k.jsxs)(`div`,{className:`text-right text-[11px] sm:text-sm`,children:[(0,k.jsxs)(`div`,{className:`font-semibold`,children:[`Bill No: `,R.order_number]}),(0,k.jsx)(`div`,{className:`text-muted-foreground`,children:N(R.created_at)})]})]}),(0,k.jsxs)(`div`,{className:`mt-4 grid gap-3 sm:grid-cols-2`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`div`,{className:`text-[10px] uppercase tracking-wide text-muted-foreground sm:text-xs`,children:`Customer`}),(0,k.jsx)(`div`,{className:`mt-1 text-sm font-medium`,children:R.address_snapshot?.full_name||`Unknown customer`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`div`,{className:`text-[10px] uppercase tracking-wide text-muted-foreground sm:text-xs`,children:`Delivery address`}),(0,k.jsx)(`div`,{className:`mt-1 text-xs text-muted-foreground sm:text-sm`,children:[R.address_snapshot?.line1,R.address_snapshot?.line2,R.address_snapshot?.city,R.address_snapshot?.state,R.address_snapshot?.pincode].filter(Boolean).join(`, `)||`Address not available`})]})]}),(0,k.jsxs)(`div`,{className:`mt-4 rounded-lg border bg-slate-50 p-2 text-[11px] sm:p-3 sm:text-sm`,children:[(0,k.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,k.jsx)(`span`,{className:`text-muted-foreground`,children:`Status`}),(0,k.jsx)(`span`,{className:`font-medium capitalize`,children:String(R.status||`pending`).replace(/_/g,` `)})]}),(0,k.jsxs)(`div`,{className:`mt-2 flex items-center justify-between gap-2`,children:[(0,k.jsx)(`span`,{className:`text-muted-foreground`,children:`Payment`}),(0,k.jsx)(`span`,{className:`font-medium`,children:R.payment_method===`cod`?`Cash on Delivery`:`Paid online`})]})]}),R.status===`cancelled`&&(0,k.jsxs)(`div`,{className:`mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700`,children:[(0,k.jsx)(`div`,{className:`font-semibold`,children:`Cancellation`}),(0,k.jsx)(`div`,{className:`mt-1`,children:R.cancellation_reason||`Order cancelled by customer.`}),R.updated_at&&(0,k.jsxs)(`div`,{className:`mt-1 text-xs`,children:[`Cancelled on: `,N(R.updated_at)]})]}),(0,k.jsx)(`div`,{className:`mt-4 overflow-hidden rounded-lg border`,children:(0,k.jsxs)(`table`,{className:`w-full text-left text-[11px] sm:text-sm`,children:[(0,k.jsx)(`thead`,{className:`bg-slate-100`,children:(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{className:`px-2 py-2 font-medium sm:px-3`,children:`Item`}),(0,k.jsx)(`th`,{className:`px-2 py-2 text-center font-medium sm:px-3`,children:`Qty`}),(0,k.jsx)(`th`,{className:`px-2 py-2 text-right font-medium sm:px-3`,children:`Price`}),(0,k.jsx)(`th`,{className:`px-2 py-2 text-right font-medium sm:px-3`,children:`Total`})]})}),(0,k.jsx)(`tbody`,{children:R.lineItems.map(e=>(0,k.jsxs)(`tr`,{className:`border-t`,children:[(0,k.jsxs)(`td`,{className:`px-2 py-2 sm:px-3`,children:[(0,k.jsx)(`div`,{className:`font-medium`,children:e.name}),F(e)&&(0,k.jsx)(`div`,{className:`text-[10px] text-muted-foreground`,children:F(e)})]}),(0,k.jsx)(`td`,{className:`px-2 py-2 text-center sm:px-3`,children:e.quantity}),(0,k.jsx)(`td`,{className:`px-2 py-2 text-right sm:px-3`,children:g(e.price)}),(0,k.jsx)(`td`,{className:`px-2 py-2 text-right sm:px-3`,children:g(e.subtotal||Number(e.price||0)*Number(e.quantity||0))})]},e.id||e.name))})]})}),(0,k.jsxs)(`div`,{className:`mt-4 ml-auto max-w-[220px] space-y-2 text-[11px] sm:max-w-xs sm:text-sm`,children:[(0,k.jsxs)(`div`,{className:`flex items-center justify-between gap-3`,children:[(0,k.jsx)(`span`,{className:`text-muted-foreground`,children:`Subtotal`}),(0,k.jsx)(`span`,{children:g(R.subtotal)})]}),(0,k.jsxs)(`div`,{className:`flex items-center justify-between gap-3`,children:[(0,k.jsx)(`span`,{className:`text-muted-foreground`,children:`Delivery`}),(0,k.jsx)(`span`,{children:g(R.deliveryFee)})]}),(0,k.jsxs)(`div`,{className:`flex items-center justify-between gap-3`,children:[(0,k.jsx)(`span`,{className:`text-muted-foreground`,children:`Discount`}),(0,k.jsxs)(`span`,{children:[`-`,g(R.discount)]})]}),(0,k.jsxs)(`div`,{className:`flex items-center justify-between gap-3 border-t pt-2 text-sm font-bold sm:text-base`,children:[(0,k.jsx)(`span`,{children:`Total`}),(0,k.jsx)(`span`,{children:g(R.grandTotal)})]})]}),(0,k.jsx)(`div`,{className:`mt-4 border-t pt-3 text-[10px] text-muted-foreground sm:text-xs`,children:`This bill is the official proof of purchase for this order.`})]}),(0,k.jsxs)(`div`,{className:`no-print flex justify-end gap-2`,children:[(0,k.jsx)(_,{variant:`outline`,onClick:z,children:`Print Bill`}),(0,k.jsx)(_,{onClick:()=>A(null),children:`Close`})]})]})]})})]})}export{L as component};