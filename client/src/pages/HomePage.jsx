import {Feature} from "../components/Store";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
<<<<<<< HEAD
import {AlertCircle,PackageSearch,SlidersHorizontal} from "lucide-react";
import {loadCatalogue,selectProducts} from "../utils/catalogue";

import api,{preview} from "../api/axios";
import ProductCard from "../components/Tile";
import Pagination from "../components/Pagination";
=======
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import HeroCarousel from "../components/home/HeroCarousel";
import ProductRail, { RailFrame } from "../components/home/ProductRail";
import { BrandWall, CategoryCircles, DealsOfTheDay, OfferTicker, PromoTiles, TrustStrip } from "../components/home/HomeSections";
import Listing from "../components/listing/Listing";
>>>>>>> 33df7a3 (final commit)
import { useAuth } from "../context/AuthContext";
import { productId } from "../utils/catalog";

const LISTING_KEYS = ["search", "category", "brand", "tag", "minPrice", "maxPrice", "rating", "inStock", "sort", "page"];

<<<<<<< HEAD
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
=======
function readRecentIds() {
  try {
    return JSON.parse(localStorage.getItem("shopnest_recent") || "[]");
  } catch {
    return [];
  }
>>>>>>> 33df7a3 (final commit)
}

function RecentlyViewed() {
  const { user } = useAuth();
<<<<<<< HEAD
  // search, category and page live in the URL so the back button and shared links work
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const [recent,setRecent]=useState([])
=======
  const [recent, setRecent] = useState([]);

>>>>>>> 33df7a3 (final commit)
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const ids = readRecentIds();
        if (user) {
          if (ids.length) await api.post("/api/recent/sync", { productIds: ids });
          const { data } = await api.get("/api/recent");
          if (active) setRecent(data.products || []);
        } else {
          const rows = await Promise.all(ids.slice(0, 10).map((id) => api.get(`/api/products/${id}`).then(({ data }) => data.product ?? data).catch(() => null)));
          if (active) setRecent(rows.filter(Boolean));
        }
      } catch {
        if (active) setRecent([]);
      }
    })();
    return () => { active = false; };
  }, [user]);

<<<<<<< HEAD

  const [saved,setSaved]=useState([])
  const [saving,setSaving]=useState(true)
  const [warning,warn]=useState('')
  const guestKey='mern.saved.guest'
  useEffect(()=>{
    let active=true
    setSaving(true)
    setSaved([])
    warn('')
    async function readSaved(){
      try {
        const ids=user
          ? (await api.get('/api/wishlist')).data.products.map(p=>p._id??p.id)
          : JSON.parse(localStorage.getItem(guestKey)||'[]')
        if(active){setSaved(Array.isArray(ids)?ids:[]);setSaving(false)}
      }catch{
        if(active)warn('Could not load saved items. Refresh to retry.')
      }
    }
    readSaved()
    return ()=>{active=false}
  },[user])
  async function toggle(id){
    if(saving)return
    setSaving(true)
    warn('')
    const removing=saved.includes(id)
    const next=removing?saved.filter(v=>v!==id):[...saved,id]
    try{
      if(user){
        const path='/api/wishlist/'+encodeURIComponent(id)
        if(removing)await api.delete(path)
        else await api.post(path)
      }else localStorage.setItem(guestKey,JSON.stringify(next))
      setSaved(next)
    }catch{warn('Could not update saved items. Please retry.')}
    finally{setSaving(false)}
  }
  const get=k=>searchParams.get(k)||''
  const local=preview||Boolean(get('saved'))
  const requestedPage=Math.max(1,parseInt(get('page'))||1)
  const sort=get('sort')
  const minPrice=get('min'),maxPrice=get('max'),rating=get('rating'),inStock=get('stock')
  const [meta,setMeta]=useState({})
  const [rows,setRows]=useState([])
  const [status,setStatus]=useState('loading')
  const [error,setError]=useState('')
  const [retryCount,setRetryCount]=useState(0)
  useEffect(()=>{
    const controller=new AbortController()
    setStatus('loading')
    const params={page:requestedPage,limit:PAGE_SIZE,search:search||undefined,category:category||undefined,
      sort:sort==='low'?'priceAsc':sort==='high'?'priceDesc':sort||'newest',
      minPrice:minPrice||undefined,maxPrice:maxPrice||undefined,rating:rating||undefined,inStock:inStock?'true':undefined}
    const request=local?loadCatalogue(api,controller.signal):
      api.get('/api/products',{params,signal:controller.signal}).then(({data})=>{
        if(!controller.signal.aborted)setMeta({total:data.total,pages:data.pages??data.totalPages??1})
        const list=Array.isArray(data)?data:data.products??data.data
        if(!Array.isArray(list))throw Error('Unexpected catalogue response')
        return list
      })
    request.then(list=>{
      if(!controller.signal.aborted){setRows(list);setStatus('ready')}
    }).catch(err=>{
      if(controller.signal.aborted)return
      setError(err.response?'Catalogue request failed (HTTP '+err.response.status+').':err.code==='ECONNABORTED'?'The server took too long to respond.':'Check the API address, server availability and browser access permissions.')
      setStatus('error')
    })
    return ()=>controller.abort()
  },[retryCount,local,requestedPage,search,category,sort,minPrice,maxPrice,rating,inStock])
  const filtered=local?selectProducts(rows,searchParams,saved):rows
  if(local&&sort==='popularity')filtered.sort((a,b)=>(b.numReviews||0)-(a.numReviews||0))
  const totalPages=local?Math.ceil(filtered.length/PAGE_SIZE):meta.pages||1
  const page=Math.min(totalPages||1,Math.max(1,parseInt(get('page'))||1))
  const products=local?filtered.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE):rows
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
        <div><h2>{heading}</h2><p>{hasFilters?(local?filtered.length:meta.total??rows.length)+' products':'Popular picks and great finds, all in one place.'}</p></div>
        {hasFilters&&<button onClick={()=>setSearchParams(get('saved')?{saved:'1'}:{})}>Clear filters</button>}
        <button aria-expanded={open} onClick={()=>setOpen(!open)}><SlidersHorizontal size={16}/> Filters</button>
        <select aria-label="Sort products" value={get('sort')} onChange={e=>updateParams({sort:e.target.value})}>
          <option value="">Featured</option><option value="low">Price low to high</option><option value="high">Price high to low</option><option value="rating">Highest rated</option><option value="popularity">Most reviewed</option>
        </select>
      </div>
      {open&&<div className="catalog-tools filters">
        {['min','max'].map(k=><label key={k}>{k==='min'?'Minimum':'Maximum'} ₹ <input type="number" min="0" value={get(k)} onChange={e=>updateParams({[k]:e.target.value})}/></label>)}
        <select aria-label="Minimum rating" value={get('rating')} onChange={e=>updateParams({rating:e.target.value})}>
         <option value="">All ratings</option>{[4.5,4,3,2,1].map(n=><option key={n} value={n}>{n} stars and up</option>)}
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
                <ProductCard key={product._id ?? product.id} product={product} saved={saved.includes(product._id??product.id)} toggle={toggle} saving={saving} />
              ))}
            </div>
            <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
          </>
        )}
      </section>
      {recent.length>0&&!hasFilters&&<section className="mt-10">
        <h2 className="mb-4">Recently viewed</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recent.slice(0,8).map(p=><ProductCard key={p._id??p.id} product={p} saved={saved.includes(p._id??p.id)} toggle={toggle} saving={saving}/>)}
        </div>
      </section>}
    </div>
=======
  if (!recent.length) return null;
  return (
    <RailFrame title="Recently viewed" subtitle="Pick up where you left off" count={recent.length}>
      {recent.slice(0, 10).map((p) => (
        <div key={productId(p)} className="w-[46%] shrink-0 snap-start sm:w-[30%] lg:w-[19%]">
          <ProductCard product={p} compact />
        </div>
      ))}
    </RailFrame>
>>>>>>> 33df7a3 (final commit)
  );
}

function Storefront() {
  return (
    <>
      <OfferTicker />
      <div className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-6 lg:px-8">
        <HeroCarousel />
        <CategoryCircles />
        <DealsOfTheDay />
        <PromoTiles />
        <ProductRail title="Bestsellers" accent="Loved by shoppers" subtitle="The products everyone keeps coming back for" params={{ tag: "Bestseller", sort: "popularity" }} viewAll="/?tag=Bestseller" />
        <ProductRail title="Top-rated makeup" accent="Beauty" params={{ category: "Makeup", sort: "rating" }} viewAll="/?category=Makeup&sort=rating" />
        <BrandWall />
        <ProductRail title="New launches" accent="Just landed" subtitle="Fresh drops across beauty, tech and fashion" params={{ tag: "New", sort: "newest" }} viewAll="/?tag=New&sort=newest" />
        <ProductRail title="Everything under ₹499" accent="Pocket-friendly" params={{ maxPrice: 499, sort: "rating" }} viewAll="/?maxPrice=499&sort=rating" />
        <ProductRail title="Skincare that works" accent="Skin" params={{ category: "Skincare", sort: "popularity" }} viewAll="/?category=Skincare" />
        <ProductRail title="Gadgets you'll love" accent="Tech" params={{ category: "Audio", sort: "rating" }} viewAll="/?category=Audio" />
        <ProductRail title="Wellness picks" accent="Feel good" params={{ category: "Wellness", sort: "popularity" }} viewAll="/?category=Wellness" />
        <RecentlyViewed />
        <TrustStrip />
      </div>
    </>
  );
}

export default function Home() {
  const [params] = useSearchParams();
  const listing = LISTING_KEYS.some((k) => params.get(k));
  return listing ? <Listing /> : <Storefront />;
}
