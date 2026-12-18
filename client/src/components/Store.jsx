import {useState} from 'react'
import {Link,useLocation,useNavigate} from 'react-router-dom'
import {Truck, ShoppingBag, Timer, Star, ArrowRight, PackageCheck, Sparkles} from 'lucide-react'
import {getOrder} from '../api/orders'
import {useAuth} from '../context/AuthContext'
import {formatPrice} from '../utils/helpers'
import './store.css'

const categories=['All Products','Mobiles','Laptops','Cameras','Books','Watches','Apparel','Shoes']
export function Brand(){
 return <span className="ms-brand"><ShoppingBag size={34}/>MERN<span>Shop</span></span>
}
export function CategoryBar(){
 const {pathname,search}=useLocation()
 const navigate=useNavigate()
 const selected=new URLSearchParams(search).get('category')
 return <div className="ms-bar"><div><select aria-label="All categories" value={selected||"menu"} onChange={e=>navigate(e.target.value?'/?category='+e.target.value:'/')}>
 <option disabled value="menu">All Categories</option><option value="">All Products</option>{categories.slice(1).map(c=><option key={c}>{c}</option>)}</select>
 {categories.slice(1).map(name=>
  <Link key={name} aria-current={pathname==='/' && selected===name?'page':undefined}
   to={'/?category='+name}>{name}</Link>)}
 <Link className="ml-auto text-primary" to="/?saved=1">♡ Saved</Link><Link to="/orders">My Orders</Link></div></div>
}
export function Feature({rows=[]}){
 const [index,choose]=useState(0)
 const slides=[
  ['Great finds.','Even better prices.','Watches','pulse-smartwatch-2'],
  ['Ready for work.','Built for play.','Laptops','aerobook-14-laptop'],
  ['Find your focus.','Capture the moment.','Cameras','shutter-z50-mirrorless-camera']
 ]
 const [title,accent,category,image]=slides[index]
 const pick=rows.find(p=>p.category===category&&p.stock>0)
 return <>
 <section className="ms-hero" aria-label="Featured collections" data-slide={index}>
 {index>0&&<img className="slide-image" src={import.meta.env.BASE_URL+'shopnest-products/'+image+'.webp'} alt=""/>}
 <small><Sparkles size={14}/> THE EVERYDAY UPGRADE</small>
 <h1>{title}<br/><span>{accent}</span></h1>
 <p>Discover tech, style and everyday essentials.<br/>All your favourites in one place.</p>
 <div className="flex flex-wrap gap-2"><button className="ms-primary" onClick={()=>document.getElementById('products')?.scrollIntoView({behavior:'smooth'})}>Shop Now <ArrowRight size={16}/></button>
 <Link className="bg-white rounded-lg p-3 text-sm font-semibold" to={'/?category='+category}>Explore Products</Link></div>
 <div className="slide-controls">{slides.map(([name],i)=><button key={name} aria-label={name} aria-pressed={i===index} onClick={()=>choose(i)}/>)}</div>
 {pick&&<Link className="pick" to={'/product/'+(pick._id??pick.id)}><b>FEATURED PICK</b>{pick.name} ↗</Link>}
 </section>
 <div className="ms-perks">{[[Truck,'Free shipping','On orders of ₹500 or more'],[Timer,'Stock reservation','15 minutes to pay'],[PackageCheck,'Order tracking','Follow your delivery'],[Star,'Buyer reviews','From verified purchases']].map(([Icon,title,subtitle])=>
 <div key={title}><Icon size={34}/><div><b>{title}</b><p>{subtitle}</p></div></div>)}</div>
 </>
}
export function Footer(){
 const {user}=useAuth()
 return <footer className="ms-foot"><div>
 <section><Brand/><p>Great finds for everyday life.</p></section>
 <section><b>Explore</b><Link to="/">All products</Link><Link to="/?saved=1">Saved products</Link><Link to="/?sort=rating">Highest rated</Link></section>
 <section><b>Your account</b><Link to="/cart">Shopping cart</Link><Link to="/orders">My orders</Link><Link to="/track">Track order</Link></section>
 <section>{user?.isAdmin?<><b>Store management</b><Link to="/admin/products">Admin products</Link><Link to="/admin/orders">Admin orders</Link></>:<><b>Collections</b><Link to="/?category=Mobiles">Mobiles</Link><Link to="/?category=Laptops">Laptops</Link><Link to="/?category=Books">Books</Link></>}</section>
 <div>© {new Date().getFullYear()} MERN Shop <span>India · INR (₹)</span></div>
 </div></footer>
}
export function Tracker(){
 const [order,setOrder]=useState(null),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false)
 async function lookup(e){
  e.preventDefault()
  const id=e.currentTarget.orderId.value.trim()
  setOrder(null);setMsg('')
  if(!/^[a-zA-Z0-9_-]+$/.test(id)){setMsg('Enter the order ID from My Orders.');return}
  setBusy(true)
  try{const data=await getOrder(id); if(!data)throw Error(); setOrder(data)}
  catch(err){setMsg([403,404].includes(err.response?.status)?'Order not found for this account.':'Unable to retrieve the order. Check the ID and retry.')}
  finally{setBusy(false)}
 }
 const steps=['PENDING_PAYMENT','PAID','SHIPPED','DELIVERED']
 const pos=steps.indexOf(order?.status)
 return <main className="ms-track"><h1>Track your order</h1><p>Find the order ID in <Link to="/orders">My Orders</Link>.</p>
 <form onSubmit={lookup}><label htmlFor="orderId">Order ID</label><div><input id="orderId" name="orderId" disabled={busy} required placeholder="Enter order ID"/><button className="ms-primary" disabled={busy}>{busy?'Checking…':'Track order'}</button></div></form>
 <p role="status">{msg}</p>
 {order&&<article><b>#{order.id || order._id} · {formatPrice(order.totalPrice??order.total)}</b>
 <p>{String(order.status).replaceAll('_',' ')}</p>
 {pos>=0&&<ol>{['Placed','Paid','Shipped','Delivered'].map((v,i)=><li key={v} aria-current={i===pos?'step':undefined} data-active={i<=pos}>{v}</li>)}</ol>}
 <Link to={'/orders/'+(order.id||order._id)}>View details →</Link></article>}</main>
}
