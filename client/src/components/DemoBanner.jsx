import {IS_DEMO} from '../api/orders'
export default function DemoBanner(){return IS_DEMO?<p className="mb-4 bg-amber-50 p-3 rounded-xl">Demo orders stay in this browser. Use fictional details only. No money is charged.</p>:null}
