import { lazy, Suspense } from 'react'
import './App.css'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { BrowserRouter } from 'react-router-dom'
import SwitchSidebar from './component/SwitchSidbar'
import Chatbot from './component/Chatbot.jsx';
import SEO from './component/SEO.jsx';
import PublicNavbar from './component/PublicNavbar.jsx'

const Registration = lazy(() => import('./pages/Registration'))
const Login = lazy(() => import('./pages/Login'))
const AdminLogin = lazy(() => import('./pages/AdminLogin.jsx'))
const CreateSeller = lazy(() => import('./pages/CreateSeller'))
const AllSellers = lazy(() => import('./pages/AllSellers'))
const UpdateSeller = lazy(() => import('./pages/UpdateSeller'))
const CreateBuyer = lazy(() => import('./pages/CreateBuyer'))
const AllBuyers = lazy(() => import('./pages/AllBuyers'))
const UpdateBuyer = lazy(() => import('./pages/UpdateBuyer'))
const Profile = lazy(() => import('./pages/Profile'))
const Products = lazy(() => import('./pages/Products'))
const SellerOrders = lazy(() => import('./pages/SellerOrders.jsx'))
const Home = lazy(() => import('./pages/Home.jsx'))
const SellerRegister = lazy(() => import('./pages/SellerRegister.jsx'))
const ProductDetail = lazy(() => import('./pages/ProductDetail.jsx'))
const MyProfile = lazy(() => import('./pages/MyPrpfile.jsx'))
const Checkout = lazy(() => import('./pages/Checkout.jsx'))
const OrderSuccess = lazy(() => import('./pages/OrderSuccess.jsx'))
const PublicProducts = lazy(() => import('./pages/PublicProducts.jsx'))
const PublicSellers = lazy(() => import('./pages/PublicSellers.jsx'))
const SellerShop = lazy(() => import('./pages/SellerShop.jsx'))
const HowItWorks = lazy(() => import('./pages/HowItWorks.jsx'))


// har role ka apna home page
function homeFor(role) {
  if (role === "admin") return "/profile"
  if (role === "seller") return "/MyProfile"
  if (role === "buyer") return "/MyProfile"
  return "/login"
}

function RouteSEO({ pathname }) {
  const route = pathname.toLowerCase()

  if (route === '/' || route === '/home') {
    return (
      <SEO
        title="Shop Local Products"
        description="Discover local products and verified sellers near you. Browse shops by city and category and order with cash on delivery."
        path="/"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'LocalMart',
          url: `${window.location.origin}/`,
          description: 'A local seller marketplace for buyers and neighborhood shops.',
        }}
      />
    )
  }
  if (route === '/shop') {
    return <SEO title="Browse Local Products" description="Search local products by category, city, and price. Find trusted neighborhood sellers on LocalMart." path="/shop" />
  }
  if (route === '/sellers') {
    return <SEO title="Local Sellers" description="Browse verified local shops and sellers near you on LocalMart." path="/sellers" />
  }
  if (route === '/how-it-works') {
    return <SEO title="How LocalMart Works" description="Learn how buyers can shop from nearby sellers and how local shops can start selling online." path="/how-it-works" />
  }
  if (route === '/login') {
    return <SEO title="Login" description="Sign in to your LocalMart account." path="/login" noindex />
  }
  if (route === '/registration') {
    return <SEO title="Create an Account" description="Create a buyer or seller account on LocalMart." path="/registration" noindex />
  }
  if (route === '/seller-register') {
    return <SEO title="Become a Local Seller" description="Register your local shop and start receiving orders from buyers in your city." path="/seller-register" noindex />
  }

  if (route.startsWith('/product/') || route.startsWith('/sellers/')) {
    return null
  }

  const privatePages = {
    '/admin-login-mkdev': ['Administrator Login', 'Sign in to the LocalMart administration dashboard.'],
    '/myprofile': ['My Account', 'Manage your LocalMart buyer or seller account.'],
    '/profile': ['Admin Dashboard', 'Manage LocalMart marketplace settings and users.'],
    '/allsellers': ['Manage Sellers', 'Review and manage LocalMart seller accounts.'],
    '/allbuyers': ['Manage Buyers', 'Review and manage LocalMart buyer accounts.'],
    '/createseller': ['Create Seller Profile', 'Add or manage a seller profile in LocalMart.'],
    '/createbuyer': ['Create Buyer Profile', 'Add or manage a buyer profile in LocalMart.'],
    '/sellerorders': ['Seller Orders', 'Review and manage orders placed with your shop.'],
    '/order-success': ['Order Confirmation', 'View the status of your LocalMart order.'],
    '/products': ['My Products', 'Manage products in your LocalMart account.'],
  }
  const privatePage = privatePages[route]
  if (privatePage) {
    return <SEO title={privatePage[0]} description={privatePage[1]} noindex />
  }
  if (route.startsWith('/checkout/')) {
    return <SEO title="Checkout" description="Complete your LocalMart order." noindex />
  }
  if (route.startsWith('/updateseller/')) {
    return <SEO title="Update Seller Profile" description="Update a seller profile in LocalMart." noindex />
  }
  if (route.startsWith('/updatebuyer/')) {
    return <SEO title="Update Buyer Profile" description="Update a buyer profile in LocalMart." noindex />
  }

  return <SEO title="Local Seller Marketplace" noindex />
}

function ProtectedRoute({ roles, children }) {
  let token = localStorage.getItem("token")
  let userRole = localStorage.getItem("role")

  if (!token) {
    return <Navigate to="/login" />
  }

  if (roles && !roles.includes(userRole)) {
    return <Navigate to={homeFor(userRole)} />
  }

  return children
}

// In pages par sidebar nahi dikhana
const NO_SIDEBAR = [
  '/', '/home', '/shop', '/sellers', '/how-it-works',
  '/login', '/registration', '/seller-register', '/order-success',
  '/admin-login-mkdev',
]

function Layout() {
  const { pathname } = useLocation()
  const route = pathname.toLowerCase()
  const hideSidebar =
    NO_SIDEBAR.includes(route) ||
    route.startsWith('/product/') ||
    route.startsWith('/sellers/') ||
    route.startsWith('/checkout/')
  const showPublicNavbar =
    ['/', '/home', '/shop', '/sellers', '/how-it-works'].includes(route) ||
    route.startsWith('/product/') ||
    /^\/sellers\/[^/]+$/.test(route)

  return (
    <div className='flex min-h-screen'>
      <RouteSEO pathname={pathname} />
      <Chatbot />
      {!hideSidebar && <SwitchSidebar />}

      <div className='flex-1 min-w-0'>
        {showPublicNavbar && <PublicNavbar key={pathname} />}
        <Suspense fallback={
          <div className="flex min-h-[50vh] flex-1 items-center justify-center text-sm text-slate-500" role="status">
            Loading page...
          </div>
        }>
          <Routes>

          {/* public pages */}
          <Route path='/' element={<Home />} />
          <Route path='/Home' element={<Home />} />
          <Route path='/shop' element={<PublicProducts />} />
          <Route path='/sellers' element={<PublicSellers />} />
          <Route path='/sellers/:id' element={<SellerShop />} />
          <Route path='/how-it-works' element={<HowItWorks />} />
          <Route path='/registration' element={<Registration />} />
          <Route path='/login' element={<Login />} />
          <Route path='/seller-register' element={<SellerRegister />} />
          <Route path='/product/:id' element={<ProductDetail />} />

          {/* admin ka chhupa hua login (is URL ka link kisi page par na dein) */}
          <Route path='/admin-login-mkdev' element={<AdminLogin />} />

          {/* seller, buyer, admin: apni profile */}
          <Route path='/MyProfile' element={
            <ProtectedRoute>
              <MyProfile />
            </ProtectedRoute>
          } />

          {/* sirf admin */}
          <Route path='/profile' element={
            <ProtectedRoute roles={["admin"]}>
              <Profile />
            </ProtectedRoute>
          } />
          <Route path='/AllSellers' element={
            <ProtectedRoute roles={["admin"]}>
              <AllSellers />
            </ProtectedRoute>
          } />
          <Route path='/AllBuyers' element={
            <ProtectedRoute roles={["admin"]}>
              <AllBuyers />
            </ProtectedRoute>
          } />

          {/* seller aur admin */}
          <Route path='/CreateSeller' element={
            <ProtectedRoute roles={["admin", "seller"]}>
              <CreateSeller />
            </ProtectedRoute>
          } />
          <Route path='/UpdateSeller/:id' element={
            <ProtectedRoute roles={["admin", "seller"]}>
              <UpdateSeller />
            </ProtectedRoute>
          } />
          <Route path='/SellerOrders' element={
            <ProtectedRoute roles={["seller"]}>
              <SellerOrders />
            </ProtectedRoute>
          } />

          {/* buyer aur admin */}
          <Route path='/CreateBuyer' element={
            <ProtectedRoute roles={["admin", "buyer"]}>
              <CreateBuyer />
            </ProtectedRoute>
          } />
          <Route path='/UpdateBuyer/:id' element={
            <ProtectedRoute roles={["admin", "buyer"]}>
              <UpdateBuyer />
            </ProtectedRoute>
          } />

          {/* sirf buyer: order checkout aur order ke baad ka hisab */}
          <Route path='/checkout/:id' element={
            <ProtectedRoute roles={["buyer"]}>
              <Checkout />
            </ProtectedRoute>
          } />
          <Route path='/order-success' element={
            <ProtectedRoute roles={["buyer"]}>
              <OrderSuccess />
            </ProtectedRoute>
          } />

          {/* sab logged-in users */}
          <Route path='/products' element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          } />

          {/* galat URL */}
          <Route path='*' element={<Navigate to="/" />} />

          </Routes>
        </Suspense>
      </div>

    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
export default App