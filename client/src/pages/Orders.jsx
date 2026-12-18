import {useEffect,useState} from 'react'
import {Link,useParams} from 'react-router-dom'
import {AlertCircle,PackageSearch} from 'lucide-react'
import ConfirmDialog from '../components/ConfirmDialog'
import {getOrder,listOrders,cancelOrder,IS_DEMO} from '../api/orders'
import OrderItemsList from '../components/OrderItemsList'
import PriceSummary from '../components/PriceSummary'
import {buttonClasses} from '../components/Button'
import {getErrorMessage} from '../utils/helpers'

function OrdersSkeleton(){
 return <div className="mt-5 space-y-4 animate-pulse">{[1,2].map(n=><div key={n} className="rounded-xl bg-white p-6 shadow-card"><div className="h-5 w-1/3 rounded bg-slate-200"/><div className="mt-4 h-20 rounded bg-slate-100"/><div className="mt-4 h-7 w-1/4 rounded bg-slate-200"/></div>)}</div>
}
export default function Orders(){
 const {id}=useParams()
 const [target,setTarget]=useState(null)
 const [busy,setBusy]=useState(false)
 const [notice,setNotice]=useState('')
 const [retry,setRetry]=useState(0)
 async function cancel(){
   if(!target||busy)return
   setBusy(true)
   setNotice('')
   try{
     await cancelOrder(target.id)
     setRows(prev=>prev.map(o=>o.id===target.id?{...o,status:'CANCELLED',demoRefund:IS_DEMO&&o.status==='PAID'}:o))
   }catch(e){setNotice(getErrorMessage(e,'Could not cancel the order.'))}
   finally{setBusy(false);setTarget(null)}
 }
 const [rows,setRows]=useState(null)
 const [error,setError]=useState('')
 useEffect(()=>{
 let active=true
 const request=id?getOrder(id).then(o=>[o]):listOrders()
 request.then(data=>{if(active)setRows(data)}).catch(e=>{if(active)setError(getErrorMessage(e,'Could not load your orders.'))})
 return ()=>{active=false}
 },[id,retry])
 return <main className={id?"mx-auto max-w-3xl px-4 py-8":"mx-auto max-w-6xl px-4 py-8"}><h1 className="font-bold text-3xl mb-6">{id?'Order details':'My orders'}</h1>
 <ConfirmDialog open={!!target} title="Cancel order?" message={target?.status==='PAID'?'This will simulate a full refund. No money will move.':'This order will be cancelled.'} confirmText="Yes, cancel order" cancelText="Keep order" loading={busy} onCancel={()=>setTarget(null)} onConfirm={cancel}/>
 {notice&&<p role="alert" className="text-red-700 mb-4">{notice}</p>}
 {error?<section role="alert" className="rounded-xl bg-white p-8 text-center shadow-card"><AlertCircle className="mx-auto text-danger" size={36}/><p className="mt-3 font-semibold text-secondary">{error}</p><button type="button" onClick={()=>{setError('');setRows(null);setRetry(n=>n+1)}} className={`${buttonClasses()} mt-5`}>Try again</button></section>:(!rows?<OrdersSkeleton/>:!rows.length?<section className="rounded-xl bg-white p-10 text-center shadow-card"><PackageSearch className="mx-auto text-slate-400" size={40}/><h2 className="mt-4 font-bold text-secondary">No orders yet</h2><p className="mt-1 text-sm text-slate-500">Your placed orders will appear here.</p><Link className={`${buttonClasses()} mt-5`} to="/">Continue shopping</Link></section>:<div className={id?"":"ms-orders"}>{rows.map(o=><article className="mb-5 bg-white shadow-card rounded-xl p-5 sm:p-6" key={o.id}>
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
