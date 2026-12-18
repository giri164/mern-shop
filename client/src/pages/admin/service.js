import api,{preview} from '../../api/axios'
import catalog from '../../api/catalog.json'
import {listOrders,cancelOrder,normalizeOrder} from '../../api/orders'
export const message=e=>e.response?.data?.message||e.message
export async function products(search,page){
  return (await api.get('/api/products',{params:{search,page,limit:10}})).data
}
export async function details(id){
  return (await api.get('/api/products/'+id)).data
}
export async function changeProduct(id,data){
  if(!preview){
    if(!data)return api.delete('/api/products/'+id)
    return id?api.put('/api/products/'+id,data):api.post('/api/products',data)
  }
  const i=catalog.findIndex(p=>p._id===id)
  if(id&&i<0)throw Error('Product missing')
  if(!id)catalog.unshift({...data,_id:'demo-'+Date.now(),rating:0,numReviews:0})
  else if(data)Object.assign(catalog[i],data)
  else {catalog[i].stock=0;catalog.splice(i,1)}
  localStorage.setItem('shopnest_admin_products_v2',JSON.stringify(catalog))
}
export async function orders(status,page,filters={}){
  if(!preview){
    const {data}=await api.get('/api/orders',{params:{page,status:status||undefined,search:filters.search||undefined,start:filters.start||undefined,end:filters.end||undefined}})
    return {...data,orders:data.orders.map(normalizeOrder)}
  }
  const all=(await listOrders()).filter(o=>!status||o.status===status)
  return {orders:all.slice((page-1)*10,page*10),pages:Math.ceil(all.length/10)}
}
export async function transition(id,status){
  if(status==='CANCELLED')return cancelOrder(id)
  if(!preview)return api.put('/api/orders/'+id+'/status',{status})
  const order=(await listOrders()).find(o=>o.id===id)
  if(!order||({PAID:'PROCESSING',PROCESSING:'SHIPPED',SHIPPED:'DELIVERED'})[order.status]!==status)throw Error('Order changed. Refresh the page.')
  const key='shopnest_demo_orders_v2'
  const all=JSON.parse(localStorage.getItem(key)||'{}')
  all[id]={...order,status,statusHistory:[...(order.statusHistory||[]),{status,at:new Date().toISOString()}]}
  localStorage.setItem(key,JSON.stringify(all))
}
