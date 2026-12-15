import {formatPrice} from '../utils/helpers'
export default function OrderItemsList({items}){
 return items.map(i=><div key={i.id} className="flex items-center gap-3 py-3"><img className="size-14 object-contain" src={i.image} alt=""/><div className="flex-1">{i.name}<p className="text-sm text-slate-500">Qty {i.quantity}</p><span className="text-danger">{i.issue?.text}</span></div><b>{formatPrice(i.quantity*i.price)}</b></div>)
}
