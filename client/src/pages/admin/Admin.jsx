import {Navigate,useLocation} from 'react-router-dom'
import {useAuth} from '../../context/AuthContext'
import Products from './AdminProductsPage'
import Orders from './AdminOrdersPage'
import Dashboard from './AdminDashboardPage'
import Inventory from './AdminInventoryPage'
import Customers from './AdminCustomersPage'
import {BarChart3,Package,ShoppingBag,Users,LayoutDashboard} from 'lucide-react'
import {Link} from 'react-router-dom'
import './admin.css'

export default function Admin({section}){
  const {user}=useAuth()
  const location=useLocation()
  if(!user)return <Navigate to="/login" state={{from:location}} replace/>
  if(user.isAdmin!==true)return <Navigate to="/" replace/>
  const sections={
    dashboard:{label:'Dashboard',icon:LayoutDashboard,component:<Dashboard/>},
    inventory:{label:'Inventory',icon:Package,component:<Inventory/>},
    products:{label:'Products',icon:BarChart3,component:<Products/>},
    orders:{label:'Orders',icon:ShoppingBag,component:<Orders/>},
    customers:{label:'Customers',icon:Users,component:<Customers/>},
  }
  const current=sections[section]||sections.dashboard
  return <main className="shop-admin">
    <aside className="admin-sidebar">
      <div className="admin-brand"><span>SN</span><div><strong>ShopNest</strong><small>Admin center</small></div></div>
      <nav aria-label="Admin sections">
        {Object.entries(sections).map(([key,item])=>{
          const Icon=item.icon
          return <Link key={key} to={`/admin/${key}`} className={section===key?'active':''}><Icon size={18}/><span>{item.label}</span></Link>
        })}
      </nav>
    </aside>
    <div className="admin-content">{current.component}</div>
  </main>
}
