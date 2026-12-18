import {useEffect,useState} from 'react'
import {Link,useParams} from 'react-router-dom'
import ConfirmDialog from '../components/ConfirmDialog'
import {getOrder,listOrders,cancelOrder,IS_DEMO} from '../api/orders'
import OrderItemsList from '../components/OrderItemsList'
import PriceSummary from '../components/PriceSummary'
import {buttonClasses} from '../components/Button'
export default function Orders(){
 const {id}=useParams()
 const [target,setTarget]=useState(null)
 const [busy,setBusy]=useState(false)
 const [notice,setNotice]=useState('')
 async function cancel(){
   if(!target||busy)return
   setBusy(true)
   setNotice('')
   try{
     await cancelOrder(target.id)
     setRows(prev=>prev.map(o=>o.id===target.id?{...o,status:'CANCELLED',demoRefund:IS_DEMO&&o.status==='PAID'}:o))
   }catch(e){setNotice(e.response?.data?.message||e.message)}
   finally{setBusy(false);setTarget(null)}
 }
 const [rows,setRows]=useState(null)
 const [error,setError]=useState('')
 useEffect(()=>{
 let active=true
 const request=id?getOrder(id).then(o=>[o]):listOrders()
 request.then(data=>{if(active)setRows(data)}).catch(e=>{if(active)setError(e.response?.data?.message||e.message)})
 return ()=>{active=false}
 },[id])
 return <main className={id?"mx-auto max-w-2xl px-4 py-8":"mx-auto max-w-6xl px-4 py-8"}><h1 className="font-bold text-3xl mb-6">{id?'Order details':'My orders'}</h1>
 <ConfirmDialog open={!!target} title="Cancel order?" message={target?.status==='PAID'?'This will simulate a full refund. No money will move.':'This order will be cancelled.'} confirmText="Yes, cancel order" cancelText="Keep order" loading={busy} onCancel={()=>setTarget(null)} onConfirm={cancel}/>
 {notice&&<p role="alert" className="text-red-700 mb-4">{notice}</p>}
 {error||(!rows?'Loading…':!rows.length?'No orders yet.':<div className={id?"":"ms-orders"}>{rows.map(o=><article className="mb-5 bg-white shadow-card rounded-xl p-6" key={o.id}>
 <div className="flex flex-wrap justify-between gap-2"><Link className="text-primary" to={'/orders/'+o.id}>#{o.id}</Link><strong data-status={o.status}>{o.status.replaceAll('_',' ')}</strong></div>
 <p className="text-sm text-slate-500">{new Date(o.createdAt).toLocaleString('en-IN')}</p>
 {!id&&<Link className="text-sm text-primary" to={"/orders/"+o.id}>View details →</Link>}<OrderItemsList items={o.items}/><PriceSummary {...o}/>
 {id&&<p className="my-4">{[o.shippingAddress?.address,o.shippingAddress?.city,o.shippingAddress?.postalCode,o.shippingAddress?.country].filter(Boolean).join(', ')}</p>}
 {['PENDING_PAYMENT','PAYMENT_FAILED'].includes(o.status)&&<Link className={buttonClasses()} to={'/pay/'+o.id}>Pay now</Link>}
 {(['PENDING_PAYMENT','PAYMENT_FAILED'].includes(o.status)||(IS_DEMO&&o.status==='PAID'))&&
 <button className="ml-3 mt-3 rounded-xl border border-red-200 px-4 py-3 text-red-700" disabled={busy} onClick={()=>setTarget(o)}>Cancel order</button>}
 {o.demoRefund&&<p className="mt-3 text-sm text-emerald-700">Full refund simulated. No money moved.</p>}
 </article>)}</div>)}
 <Link className="block text-primary mt-4" to={id?'/orders':'/'}>{id?'All orders':'Continue shopping'}</Link></main>
}
