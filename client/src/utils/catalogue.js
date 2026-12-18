export async function loadCatalogue(api,signal){
 const rows=[]
 for(let page=1; ;page++){
  const {data}=await api.get('/api/products',{params:{page,limit:24},signal})
  const list=Array.isArray(data)?data:data.products??data.data
  if(!Array.isArray(list)) throw Error('Unexpected catalogue response')
  rows.push(...list)
  if(page>=Number(data.totalPages??data.pages??1)||!list.length) return rows
 }
}
export function selectProducts(rows,q,saved){
 const get=k=>q.get(k)||''
 const term=get('search').trim().toLowerCase()
 const result=rows.filter(p=>
  (!get('saved')||saved.includes(p._id??p.id)) &&
  (!get('category')||p.category===get('category')) &&
  [p.name,p.brand,p.category].some(v=>String(v||'').toLowerCase().includes(term)) &&
  p.price>=Number(get('min')) && (!get('max')||p.price<=Number(get('max'))) &&
  Number(p.rating||0)>=Number(get('rating')) && (!get('stock')||p.stock>0))
 const sort={low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price,rating:(a,b)=>(b.rating||0)-(a.rating||0)}[get('sort')]
 return typeof sort==='function'&&['low','high','rating'].includes(get('sort'))?result.sort(sort):result
}
