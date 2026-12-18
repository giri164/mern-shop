import {useEffect,useState} from 'react'
import {orders,transition,message} from './service'
import {formatPrice} from '../../utils/helpers'
import Pagination from '../../components/Pagination'
export default function AdminOrdersPage(){
 const [status,filter]=useState(''),[page,go]=useState(1),[data,set]=useState(null)
 const [busy,lock]=useState(false),[error,fail]=useState(''),[notice,say]=useState(''),[rev,reload]=useState(0)
 const [search,setSearch]=useState(''),[start,setStart]=useState(''),[end,setEnd]=useState('')
 useEffect(()=>{
   let active=true
   set(null);fail('')
   orders(status,page,{search,start,end}).then(d=>{if(active)set(d)}).catch(e=>{if(active)fail(message(e))})
   return ()=>{active=false}
 },[status,page,rev,search,start,end])
 async function update(o,next){
   if(!window.confirm('Change order #'+o.id+' to '+next+'?'))return
   lock(true);fail('');say('')
   try{
     await transition(o.id,next)
     say('Order #'+o.id+' updated to '+next)
     go(1);reload(n=>n+1)
   }catch(e){fail(message(e))}finally{lock(false)}
 }
 return <>
 <div className="row"><h1>Order management</h1>
 <button disabled={busy} onClick={()=>reload(n=>n+1)}>Refresh</button></div>
 <div className="admin-order-filters">
 <label>Search<input type="search" value={search} onChange={e=>{setSearch(e.target.value);go(1)}} placeholder="Order ID, customer or email"/></label>
 <label>From<input type="date" value={start} onChange={e=>{setStart(e.target.value);go(1)}}/></label>
 <label>To<input type="date" value={end} onChange={e=>{setEnd(e.target.value);go(1)}}/></label>
 <label>Filter by status<select disabled={busy} value={status} onChange={e=>{filter(e.target.value);go(1);say('')}}>
 <option value="">All orders</option>
 {['PENDING_PAYMENT','PAYMENT_FAILED','PAID','PROCESSING','SHIPPED','DELIVERED','CANCELLED','EXPIRED'].map(s=><option key={s} value={s}>{s.replaceAll('_',' ')}</option>)}
 </select></label>
 </div>
 {error&&<p role="alert">{error}</p>}{notice&&<p role="status">{notice}</p>}
 {!data?!error&&'Loading…':!data.orders.length?'No matching orders.':<div className="ms-table"><table><thead><tr>{['Order / date','Customer','Total','Status','Actions'].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{data.orders.map(o=>{
 const a=o.shippingAddress||{}
 return <tr key={o.id}><td><details><summary className="cursor-pointer text-primary">#{o.id}</summary>
 <p>{[a.address,a.city,a.postalCode,a.country,a.phone].filter(Boolean).join(', ')}</p>
 <ul className="my-3">{o.items.map(i=><li key={i.id}>{i.name} × {i.quantity}</li>)}</ul>

 {o.payment?.method||'No payment method recorded'}</details>{new Date(o.createdAt).toLocaleString('en-IN')}</td>
 <td>{o.user?.name||a.fullName||'Customer'}<br/>{o.user?.email}</td><td>{formatPrice(o.total)}</td>
 <td><strong data-status={o.status}>{o.status.replaceAll('_',' ')}</strong></td><td>
 <div className="flex flex-wrap gap-2">
 {['PAID','PROCESSING','SHIPPED'].includes(o.status)&&<button className="primary" disabled={busy} onClick={()=>update(o,o.status==='PAID'?'PROCESSING':o.status==='PROCESSING'?'SHIPPED':'DELIVERED')}>{o.status==='PAID'?'Mark processing':o.status==='PROCESSING'?'Mark shipped':'Mark delivered'}</button>}
 {['PENDING_PAYMENT','PAID','PAYMENT_FAILED'].includes(o.status)&&<button className="remove" disabled={busy} onClick={()=>update(o,'CANCELLED')}>Cancel order</button>}
 </div></td></tr>})}</tbody></table></div>}
 <Pagination page={page} totalPages={data?.pages||0} onChange={go}/>
 </>
}
