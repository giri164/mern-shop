import {formatPrice} from '../utils/helpers'
export default function PriceSummary({subtotal,shipping,total}){
 return [['Subtotal',subtotal],['Shipping',shipping],['Total',total]].map(([k,v])=><div className="flex justify-between py-2 last:font-bold" key={k}>{k}<span>{formatPrice(v)}</span></div>)
}
