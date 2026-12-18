import { productPhoto } from "../../utils/productPhotos";
import ProductImage from "../../components/ProductImage";
import {useEffect,useState} from 'react'
import {products,details,changeProduct,message} from './service'
import Pagination from '../../components/Pagination'
import {formatPrice} from '../../utils/helpers'
const empty={name:'',brand:'',category:'Mobiles',price:'',stock:'',image:'',description:'',variants:''}
export default function AdminProductsPage(){
 const [form,edit]=useState(null),[search,filter]=useState(''),[page,go]=useState(1)
 const [data,set]=useState(null),[error,fail]=useState(''),[busy,lock]=useState(false),[revision,reload]=useState(0)
 useEffect(()=>{
   let active=true
   set(null);fail('')
   const timer=setTimeout(()=>products(search,page).then(d=>{if(active)set(d)}).catch(e=>{if(active)fail(message(e))}),250)
   return ()=>{active=false;clearTimeout(timer)}
 },[search,page,revision])
 async function run(fn){
   lock(true);fail('')
   try{await fn()}catch(e){fail(message(e))}finally{lock(false)}
 }
 function save(id,payload){
   run(async()=>{await changeProduct(id,payload);edit(null);go(1);reload(n=>n+1)})
 }
 return <>
 <div className="row"><h1>Product management</h1><button className="primary" disabled={busy||!!form} onClick={()=>edit(empty)}>+ Add product</button></div>
 {error&&<p role="alert">{error}</p>}
 {form?<form onSubmit={e=>{
   e.preventDefault()
   const body=Object.fromEntries(Object.keys(empty).filter(k=>k!=='variants').map(k=>[k,String(form[k]??'').trim()]))
   let variants=[]
   if(form.variants){
     if(Array.isArray(form.variants)) variants=form.variants
     else {
       try{variants=JSON.parse(form.variants)}catch{return fail('Variants must be valid JSON.')}
       if(!Array.isArray(variants))return fail('Variants must be a JSON array.')
     }
   }
   if(['name','brand','description'].some(k=>!body[k]))return fail('Please enter all product details.')
   save(form._id,{...body,price:Number(body.price),stock:Number(body.stock),variants})
 }}>
 <h2 className="text-xl font-bold mb-4">{form._id?'Edit product':'New product'}</h2>
 <fieldset disabled={busy} className="grid sm:grid-cols-2 gap-4">
 {Object.keys(empty).map(k=>{
 const attrs={value:form[k]??'',onChange:e=>edit({...form,[k]:e.target.value}),required:k!=='image'||!form._id}
 return <label key={k}>{k==='image'?'Image URL':k}
 {k==='category'?<select {...attrs}>{['Mobiles','Laptops','Cameras','Books','Watches','Apparel','Shoes'].map(c=><option key={c}>{c}</option>)}</select>
 :k==='description'||k==='variants'?<textarea {...attrs} value={k==='variants'&&Array.isArray(form[k])?JSON.stringify(form[k],null,2):attrs.value} onChange={e=>edit({...form,[k]:e.target.value})}/>:<input {...attrs} type={['price','stock'].includes(k)?'number':k==='image'?'url':'text'} min={k==='price'?0.01:0} step={k==='price'?0.01:1}/>}</label>
 })}
 <button className="primary">Save product</button><button type="button" onClick={()=>edit(null)}>Cancel</button>
 </fieldset></form>:<>
 <input type="search" aria-label="Search products" placeholder="Search products by name" value={search} onChange={e=>{filter(e.target.value);go(1)}}/>
 {!data?!error&&'Loading…':!data.products.length?'No products found.':<div className="ms-table"><table>
 <thead><tr>{['Product','Category','Price','Stock','Actions'].map(h=><th key={h}>{h}</th>)}</tr></thead>
 <tbody>{data.products.map(p=><tr key={p._id}><td><div className="flex gap-3 items-center">
 <div className="size-16 shrink-0"><ProductImage src={productPhoto(p)} alt={p.name} iconSize={32}/></div><b>{p.name}</b></div></td>
 <td>{p.category}</td><td>{formatPrice(p.price)}</td><td className={p.stock<4?'text-amber-700 font-bold':''}>{p.stock}</td><td>
 <div className="flex gap-2"><button disabled={busy} onClick={()=>run(async()=>edit(await details(p._id)))}>Edit</button>
 <button className="remove" disabled={busy} onClick={()=>{if(window.confirm('Delete '+p.name+'?'))save(p._id,null)}}>Delete</button></div>
 </td></tr>)}</tbody></table></div>}
 <Pagination page={page} totalPages={data?.pages||0} onChange={go}/>
 </>}
 </>
}
