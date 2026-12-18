import {formatPrice} from '../utils/helpers'
export default function PriceSummary({subtotal,shipping,total,discount=0,couponCode=''}){
 return [
  ['Subtotal',subtotal],
  ...(discount>0 ? [['Coupon'+(couponCode?' '+couponCode:''),-discount]] : []),
  ['Shipping',shipping],
  ['Total',total],
 ].map(([k,v])=><div className={`flex justify-between py-2 ${k==='Total'?'font-bold':''}`} key={k}>{k}<span>{formatPrice(v)}</span></div>)
}
