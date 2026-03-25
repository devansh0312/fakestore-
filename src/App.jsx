import './App.css'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import About from './components/about'
import Home from './components/home'
import Contact from './components/contact'
import LoginForm from './components/LoginForm'
import Productlist from './components/productlist'
import AddProduct from './components/addProducts'
import RegisterForm from './components/RegisterForm'

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
  return isAuthenticated ? children : <Navigate to='/login' replace />
}

function App() {
  return (
    <>
    <nav>
      <ul>
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/about'>About</Link></li>
        <li><Link to='/login'>Login</Link></li>
        <li><Link to='/register'>Register</Link></li>
        <li><Link to='/addprod'>Addproduct</Link></li>
        <li><Link to='/prodlist'>Productlist</Link></li>
      </ul>
    </nav>

    <Routes>
    <Route path='/' element={<Home />}></Route>
    <Route path='/contact' element={<Contact />}></Route>
    <Route path='/about' element={<About />}/>
    <Route path='/login' element={<LoginForm/>}/>
    <Route path='/register' element={<RegisterForm/>}/>
    <Route path='/prodlist' element={<ProtectedRoute><Productlist/></ProtectedRoute>}/>
    <Route path='/addprod' element={<ProtectedRoute><AddProduct/></ProtectedRoute>}/>
    </Routes>
    </>
     
  )
}

export default App
