import api,{preview} from './axios'
import {getShipping,getProductImage} from '../utils/helpers'
export const IS_DEMO=preview || import.meta.env.VITE_DEMO_MODE==='true'
export const PAYMENT_WINDOW_MS=900000
export const ORDER_STATUS=Object.fromEntries('PENDING_PAYMENT PAYMENT_FAILED PAID PROCESSING CANCELLED EXPIRED SHIPPED DELIVERED'.split(' ').map(s=>[s,s]))
const key='shopnest_demo_orders_v2'
const read=()=>({...JSON.parse(localStorage.getItem('shopnest_demo_orders')||'{}'),...JSON.parse(localStorage.getItem(key)||'{}')})
function createDemoOrderId(){
 const bytes=new Uint8Array(12)
 globalThis.crypto.getRandomValues(bytes)
 return [...bytes].map(byte=>byte.toString(16).padStart(2,'0')).join('')
}
function save(order){
 localStorage.setItem(key,JSON.stringify({...read(),[order.id]:order}))
 return order
}
export function normalizeOrder(raw){
 const d=raw.order??raw
 const id=d._id??d.id
 if(!id) throw Error('Missing order ID')
 const items=(d.items??d.orderItems??[]).map((i,index)=>{
 const p=typeof i.product==='object' && i.product || {}
 return {id:p._id??i.id??i.product??i._id??index,name:i.name??p.name,image:i.image??getProductImage(p),price:Number(i.price??p.price),quantity:Number(i.quantity??i.qty??1)}
 })
 const subtotal=Number(d.itemsPrice??d.subtotal??items.reduce((s,i)=>s+i.price*i.quantity,0))
 const shipping=Number(d.shippingPrice??d.shippingCharge??d.shipping??getShipping(subtotal))
 const createdAt=+new Date(d.createdAt??Date.now())
 return {...d,id,items,subtotal,shipping,discount:Number(d.discountPrice??d.discount??0),couponCode:d.couponCode??'',total:Number(d.totalPrice??d.totalAmount??d.total??subtotal+shipping-Number(d.discountPrice??0)),status:String(d.status).toUpperCase(),createdAt,expiresAt:+new Date(d.expiresAt??d.paymentExpiresAt??d.reservedUntil??createdAt+PAYMENT_WINDOW_MS)}
}
function load(id){
 const o=read()[id]
 if(!o?.id) throw Object.assign(Error('Order not found'),{response:{status:404}})
 if(['PENDING_PAYMENT','PAYMENT_FAILED'].includes(o.status)&&Date.now()>=o.expiresAt)save({...o,status:'CANCELLED'})
 else return o
 return {...o,status:'CANCELLED'}
}
export async function createOrder({shippingAddress,items,couponCode}){
 if(!IS_DEMO)return normalizeOrder((await api.post('/api/orders',{shippingAddress,couponCode})).data)
 const order=save(normalizeOrder({id:createDemoOrderId(),items,status:'PENDING_PAYMENT',shippingAddress}))
 if(preview)await api.delete('/api/cart')
 return order
}
export async function getOrder(id,signal){
 return IS_DEMO?load(id):normalizeOrder((await api.get('/api/orders/'+id,{signal})).data)
}
export async function trackOrder(id,signal){
 if(IS_DEMO)return getOrder(id,signal)
 return normalizeOrder((await api.get('/api/orders/track/'+encodeURIComponent(id),{signal})).data)
}
export async function listOrders(){
 if(IS_DEMO)return Object.keys(read()).reverse().map(load)
 const {data}=await api.get('/api/orders/my')
 return (data.orders??data).map(normalizeOrder)
}
function payable(id){
 const o=load(id)
 if(!['PENDING_PAYMENT','PAYMENT_FAILED'].includes(o.status))throw Error('Order is closed.')
 return o
}
export async function payOrder(id,{method,simulateFailure}){
 if(IS_DEMO){
 await new Promise(r=>setTimeout(r,800))
 const o=payable(id)
 if(simulateFailure){
 save({...o,status:'PAYMENT_FAILED'})
 throw Error('Payment declined (simulation). Please retry.')
 }
 return save({...o,status:'PAID',payment:{method}})
 }
 const {data}=await api.post('/api/orders/'+id+'/pay',{method,simulateFailure})
 if(data?.success===false)throw Error(data.message||'Payment failed')
 const status=data?.order?.status??data?.status
 if((status??(await getOrder(id)).status)!=='PAID')throw Error('Payment not confirmed. Check My Orders.')
 return data
}
export async function createRazorpayOrder(id){
 const {data}=await api.post('/api/orders/'+id+'/razorpay/create')
 return data
}
export async function verifyRazorpayPayment(id,payment){
 const {data}=await api.post('/api/orders/'+id+'/razorpay/verify',payment)
 return data
}
export async function cancelOrder(id){
 if(IS_DEMO){
   const order=load(id)
   if(order.status==='PAID')return save({...order,status:'CANCELLED',demoRefund:true})
   return save({...payable(id),status:'CANCELLED'})
 }
 return (await api.post('/api/orders/'+id+'/cancel')).data
}
