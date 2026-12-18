import {Feature} from "../components/Store";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {AlertCircle,PackageSearch,SlidersHorizontal} from "lucide-react";
import {loadCatalogue,selectProducts} from "../utils/catalogue";
import {useAuth} from "../context/AuthContext";
import api from "../api/axios";
import ProductCard from "../components/Tile";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 8; // 2 rows on the 4-column layout

const photos={Mobiles:'pixelon-8-pro',Laptops:'aerobook-14-laptop',Cameras:'shutter-z50-mirrorless-camera',Books:'clean-code-basics',Watches:'pulse-smartwatch-2',Apparel:'cotton-crew-t-shirt',Shoes:'striderun-running-shoes'}

function ProductSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl bg-white shadow-card">
      <div className="aspect-square bg-slate-200" />
      <div className="space-y-3 p-4">
        <div className="h-3 w-1/3 rounded bg-slate-200" />
        <div className="h-4 w-4/5 rounded bg-slate-200" />
        <div className="h-3 w-1/2 rounded bg-slate-200" />
        <div className="h-5 w-1/3 rounded bg-slate-200" />
        <div className="h-10 rounded-xl bg-slate-200" />
      </div>
    </div>
  );
}

export default function Home() {
  // search, category and page live in the URL so the back button and shared links work
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const {user}=useAuth()
  const storageKey='mern.saved.'+(user?user._id||user.id||user.email||'customer':'guest')
  const [saved,setSaved]=useState([])
  const [warning,warn]=useState('')
  useEffect(()=>{
    try{
      const list=JSON.parse(localStorage.getItem(storageKey)||'[]')
      setSaved(Array.isArray(list)?list:[])
    }catch{setSaved([])}
  },[storageKey])
  function toggle(id){
    const next=saved.includes(id)?saved.filter(v=>v!==id):[...saved,id]
    setSaved(next)
    try{localStorage.setItem(storageKey,JSON.stringify(next))}
    catch{warn('Storage unavailable. Saved items will only last on this page.')}
  }
  const [rows,setRows]=useState([])
  const [status,setStatus]=useState('loading')
  const [error,setError]=useState('')
  const [retryCount,setRetryCount]=useState(0)
  useEffect(()=>{
    const controller=new AbortController()
    setStatus('loading')
    loadCatalogue(api,controller.signal).then(list=>{
      if(!controller.signal.aborted){setRows(list);setStatus('ready')}
    }).catch(err=>{
      if(controller.signal.aborted)return
      setError(err.response?'Catalogue request failed (HTTP '+err.response.status+').':err.code==='ECONNABORTED'?'The server took too long to respond.':'Check the API address, server availability and browser access permissions.')
      setStatus('error')
    })
    return ()=>controller.abort()
  },[retryCount])
  const get=k=>searchParams.get(k)||''
  const filtered=selectProducts(rows,searchParams,saved)
  const totalPages=Math.ceil(filtered.length/PAGE_SIZE)
  const page=Math.min(totalPages||1,Math.max(1,parseInt(get('page'))||1))
  const products=filtered.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE)
  function updateParams(values){
    const next=new URLSearchParams(searchParams)
    next.delete('page')
    for(const [k,v] of Object.entries(values)) v?next.set(k,v):next.delete(k)
    setSearchParams(next)
  }
  function goToPage(page){
    updateParams({page})
    document.getElementById('products')?.scrollIntoView()
  }
  const hasFilters=[...searchParams.keys()].some(key=>key!=='page')
  const heading=get('saved')?'Saved products':search?'Results for "'+search+'"':category||'Featured Products'
  const [open,setOpen]=useState(false)
  return (<div className="ms-home pb-16">
    {!hasFilters && <Feature rows={rows}/>}
    <section id="categories" className="mt-10">
      <button className="float-right text-primary text-sm" onClick={()=>setSearchParams({})}>View all categories →</button>
      <h2>Shop by Category</h2><p className="text-sm text-slate-600">Find exactly what you're looking for.</p>
      <div className="ms-cats">{Object.entries(photos).map(([name,file])=>
        <button key={name} aria-pressed={category===name} onClick={()=>updateParams({category:category===name?'':name})}>
          <img src={import.meta.env.BASE_URL+'shopnest-products/'+file+'.webp'} alt=""/>{name}
        </button>)}</div>
    </section>
    <section id="products" className="mt-10">
      <div className="catalog-tools">
        <div><h2>{heading}</h2><p>{hasFilters?filtered.length+' products':'Popular picks and great finds, all in one place.'}</p></div>
        {hasFilters&&<button onClick={()=>setSearchParams(get('saved')?{saved:'1'}:{})}>Clear filters</button>}
        <button aria-expanded={open} onClick={()=>setOpen(!open)}><SlidersHorizontal size={16}/> Filters</button>
        <select aria-label="Sort products" value={get('sort')} onChange={e=>updateParams({sort:e.target.value})}>
          <option value="">Featured</option><option value="low">Price low to high</option><option value="high">Price high to low</option><option value="rating">Highest rated</option>
        </select>
      </div>
      {open&&<div className="catalog-tools filters">
        {['min','max'].map(k=><label key={k}>{k==='min'?'Minimum':'Maximum'} ₹ <input type="number" min="0" value={get(k)} onChange={e=>updateParams({[k]:e.target.value})}/></label>)}
        <select aria-label="Minimum rating" value={get('rating')} onChange={e=>updateParams({rating:e.target.value})}>
         <option value="">All ratings</option>{[4,3,2,1].map(n=><option key={n} value={n}>{n} stars and up</option>)}
        </select>
        <label><input type="checkbox" checked={!!get('stock')} onChange={e=>updateParams({stock:e.target.checked?'1':''})}/> In stock only</label>
      </div>}
      <p role="status">{warning}</p>
        {status === "loading" && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: PAGE_SIZE }, (_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        )}

        {status === "error" && (
          <div className="rounded-xl bg-white px-6 py-16 text-center shadow-card">
            <AlertCircle size={40} className="mx-auto text-danger" />
            <h3 className="mt-4 text-lg font-semibold text-secondary">Couldn't load products</h3>
            <p className="mt-1 text-sm text-slate-500">
              {error}
            </p>
            <button
              type="button"
              onClick={() => setRetryCount((n) => n + 1)}
              className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              Try again
            </button>
          </div>
        )}

        {status === "ready" && products.length === 0 && (
          <div className="rounded-xl bg-white px-6 py-16 text-center shadow-card">
            <PackageSearch size={40} className="mx-auto text-slate-400" />
            <h3 className="mt-4 text-lg font-semibold text-secondary">{get("saved")&&!saved.length?"Use the heart on a product to save it here.":"No products found"}</h3>
            <p className="mt-1 text-sm text-slate-500">
              Try a different search term or pick another category.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
              >
                Clear filters
              </button>
            )}
          </div>
        )}

        {status === "ready" && products.length > 0 && (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product._id ?? product.id} product={product} saved={saved.includes(product._id??product.id)} toggle={toggle} />
              ))}
            </div>
            <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
          </>
        )}
      </section>
    </div>
  );
}
