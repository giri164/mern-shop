import {Heart,ShoppingCart} from 'lucide-react'
import {useState} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import {useCart} from '../context/CartContext'
import {useAuth} from '../context/AuthContext'
import {getProductImage,getProductStock,formatPrice} from '../utils/helpers'
import ProductImage from './ProductImage'
import StarRating from './StarRating'

export default function Tile({product:p,saved,toggle,saving}){
 const {items,addToCart}=useCart()
 const {user}=useAuth()
 const navigate=useNavigate()
 const [busy,setBusy]=useState(false), [notice,setNotice]=useState('')
 const id=p._id??p.id, path='/product/'+id, stock=getProductStock(p)
 const variants=Boolean(p.variants?.length)
 const full=(items.find(row=>row.id===id)?.quantity||0)>=stock
 async function add(){
  if(!user)return navigate('/login',{state:{from:{pathname:path}}})
  if(busy||full)return
  setBusy(true); setNotice('')
  try{await addToCart(id,1);setNotice('Added to cart')}
  catch(err){setNotice(err.response?.data?.message||'Unable to add item. Please retry.')}
  finally{setBusy(false)}
 }
 return <article className="ms-product">
 <button type="button" className="save-item" disabled={saving} aria-label={'Save '+p.name} aria-pressed={!!saved} onClick={()=>toggle(id)}><Heart size={17} fill={saved?'currentColor':'none'}/></button>
 {p.originalPrice>p.price?<b className="ribbon">Deal</b>:p.rating>=4.5&&p.numReviews>0?<b className="ribbon">4.5★ & above</b>:null}
 <Link to={path} aria-label={p.name}><ProductImage src={getProductImage(p)} alt={p.name}/></Link>
 <div><small>{p.brand}</small><h3><Link to={path}>{p.name}</Link></h3>
 <small><StarRating value={p.rating}/> ({p.numReviews||0})</small>
 <section><strong>{formatPrice(p.price)}</strong>{p.originalPrice>p.price&&<del>{formatPrice(p.originalPrice)}</del>}</section><span className={'text-xs '+(stock>5?'text-green-700':stock?'text-amber-700':'text-red-700')}>{stock>5?'In stock':stock?'Only '+stock+' left':'Out of stock'}</span>
 <section><Link to={path}>View</Link><button className="ms-primary" disabled={busy||(!variants&&full)} onClick={variants?()=>navigate(path):add}>{variants?'Choose options':busy?'Adding…':!stock?'Sold out':full?'Cart at limit':<><ShoppingCart size={16}/> Add to Cart</>}</button></section>
 {notice&&<small role="status">{notice}</small>}</div></article>
}
