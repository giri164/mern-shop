import {Navigate,useLocation} from 'react-router-dom'
import {useAuth} from '../../context/AuthContext'
import Products from './AdminProductsPage'
import Orders from './AdminOrdersPage'
import './admin.css'

export default function Admin({section}){
  const {user}=useAuth()
  const location=useLocation()
  if(!user)return <Navigate to="/login" state={{from:location}} replace/>
  if(user.isAdmin!==true)return <Navigate to="/" replace/>
  return <main className="shop-admin mx-auto max-w-6xl px-4 py-8">
    {section==='products'?<Products/>:<Orders/>}
  </main>
}
