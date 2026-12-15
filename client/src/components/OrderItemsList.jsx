import { productPhoto } from "../utils/productPhotos";
import ProductImage from "./ProductImage";
import {formatPrice} from '../utils/helpers'
export default function OrderItemsList({items}){
 return items.map(i=><div key={i.id} className="flex items-center gap-3 py-3"><div className="size-14 shrink-0"><ProductImage src={productPhoto(i)} alt={i.name} iconSize={28} /></div><div className="flex-1">{i.name}<p className="text-sm text-slate-500">Qty {i.quantity}</p><span className="text-danger">{i.issue?.text}</span></div><b>{formatPrice(i.quantity*i.price)}</b></div>)
}
