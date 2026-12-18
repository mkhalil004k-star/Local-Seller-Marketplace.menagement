import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPublicProducts, getPublicSellers } from '../utils/publicData'
import {
  ArrowRight, MapPin, Package, Users, ChevronLeft, ChevronRight,
  Search, ShoppingBag, Truck, BadgeCheck, Banknote, ShieldCheck, Zap,
} from 'lucide-react'
import Footer from '../component/Footer'
import ProductImage from '../component/ProductImage'

// Scroll karne par element halka sa upar aa kar nazar aata hai
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ '--d': delay + 'ms' }}
      className={'reveal ' + (show ? 'show ' : '') + className}
    >
      {children}
    </div>
  )
}

// Number 0 se value tak ginta hai
function CountUp({ value }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (t) => {
        const p = Math.min((t - start) / 1200, 1)
        setN(Math.round(value * p))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  return <span ref={ref}>{n}</span>
}

function Home() {

  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [sellers, setSellers] = useState([])
  const [loadError, setLoadError] = useState(false)

  // Search bar values
  const [category, setCategory] = useState('')
  const [city, setCity] = useState('')

  const productRail = useRef(null)
  const sellerRail = useRef(null)

  useEffect(() => {
    getPublicProducts()
      .then(setProducts)
      .catch((error) => {
        console.error('Failed to load products', error)
        setLoadError(true)
      })
    getPublicSellers()
      .then(setSellers)
      .catch((error) => console.error('Failed to load sellers', error))
  }, [])

  function slide(ref, dir) {
    if (ref.current) ref.current.scrollBy({ left: dir * 320, behavior: 'smooth' })
  }

  // Search dabane par category aur city ke saath /shop page khulta hai
  function handleSearch(e) {
    e.preventDefault()
    navigate('/shop?category=' + encodeURIComponent(category) + '&city=' + encodeURIComponent(city))
  }

  // Lists built from real data
  const totalCities = new Set(sellers.map((s) => s.city).filter(Boolean)).size
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))]
  const cities = [...new Set(sellers.map((s) => s.city).filter(Boolean))]

  // Each category tile uses the image of its first product
  const categoryTiles = categories.map((c) => ({
    name: c,
    img: products.find((p) => p.category === c && p.imageUrl)?.imageUrl || '',
  }))

  const hideScroll = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden'

  return (
    <div className='min-h-screen w-full bg-slate-50 text-slate-900'>

      {/* ================= Hero ================= */}
      <section
        id='home'
        className='relative -mt-24 scroll-mt-0 overflow-hidden bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 pb-10 pt-40'
      >
        <div className='blob-float pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl' />
        <div
          style={{ animationDelay: '-4s' }}
          className='blob-float pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl'
        />

        <div className='relative mx-auto max-w-7xl px-6 md:px-10'>
          <h1 className='anim-fade-up max-w-3xl text-4xl font-extrabold leading-tight text-white md:text-6xl'>
            Shop from sellers in your city
          </h1>
          <p
            style={{ animationDelay: '150ms' }}
            className='anim-fade-up mt-5 max-w-xl text-base text-slate-300 md:text-lg'
          >
            Browse products from neighborhood shops, order what you like, and the seller is notified right away.
          </p>

          <button
            style={{ animationDelay: '300ms' }}
            onClick={() => navigate('/shop')}
            className='anim-fade-up mt-7 flex cursor-pointer items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-blue-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100 active:scale-95'
          >
            Browse products
            <ArrowRight size={16} />
          </button>

          {/* Search bar */}
          <form
            style={{ animationDelay: '450ms' }}
            onSubmit={handleSearch}
            className='anim-fade-up mt-10 flex max-w-3xl flex-col gap-2 rounded-3xl bg-white p-2 shadow-2xl md:flex-row md:items-center'
          >
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className='flex-1 cursor-pointer rounded-2xl bg-transparent px-5 py-4 text-base font-medium text-slate-800 outline-none'
            >
              <option value=''>All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <div className='hidden h-8 w-px bg-slate-200 md:block' />

            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className='flex-1 cursor-pointer rounded-2xl bg-transparent px-5 py-4 text-base font-medium text-slate-800 outline-none'
            >
              <option value=''>All cities</option>
              {cities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <button
              type='submit'
              className='flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-blue-900 px-8 py-4 text-base font-semibold text-white transition hover:bg-blue-800 active:scale-95'
            >
              <Search size={18} />
              Search
            </button>
          </form>

          {/* Category tiles */}
          {categoryTiles.length > 0 && (
            <div
              style={{ animationDelay: '600ms' }}
              className={'anim-fade-up mt-10 flex gap-4 overflow-x-auto pb-2 ' + hideScroll}
            >
              {categoryTiles.map((c) => (
                <button
                  key={c.name}
                  onClick={() => navigate('/shop?category=' + encodeURIComponent(c.name))}
                  className='group relative h-40 w-48 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-white/30 bg-blue-800 text-left'
                >
                  {c.img && (
                    <img src={c.img} alt={c.name} className='absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110' />
                  )}
                  <div className='absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/40 to-transparent' />
                  <div className='absolute bottom-3 left-4 right-4'>
                    <p className='truncate text-base font-bold text-white'>{c.name}</p>
                    <p className='flex items-center gap-1 text-xs text-slate-200'>View <ArrowRight size={12} /></p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className='mx-auto max-w-7xl px-6 md:px-10'>

        {/* ================= Products (carousel) ================= */}
        <section id='products' className='scroll-mt-28 pt-16'>
          <Reveal>
            <div className='mb-6 flex flex-col items-center text-center'>
              <p className='text-xs font-semibold uppercase tracking-widest text-slate-500'>Fresh on the market</p>
              <h2 className='mt-1 text-3xl font-extrabold text-blue-950 md:text-4xl'>Newly Listed</h2>

              <button
                onClick={() => navigate('/shop')}
                className='mt-2 hidden cursor-pointer text-sm font-semibold text-blue-700 hover:underline sm:block'
              >
                View all
              </button>
            </div>
          </Reveal>

          {products.length === 0 && (
            <div className='rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center'>
              <Package className='mx-auto mb-2 text-slate-300' size={32} />
              <p className='text-slate-500'>
                {loadError
                  ? "Products couldn't be loaded. Try again later."
                  : 'No products yet'}
              </p>
            </div>
          )}

          <div className='relative px-5 sm:px-6'>
            {products.length > 0 && (
              <>
                <button
                  type='button'
                  onClick={() => slide(productRail, -1)}
                  className='absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-md transition hover:bg-slate-100 active:scale-90'
                  aria-label='Previous'
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type='button'
                  onClick={() => slide(productRail, 1)}
                  className='absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-md transition hover:bg-slate-100 active:scale-90'
                  aria-label='Next'
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            <div ref={productRail} className={'flex snap-x gap-5 overflow-x-auto pb-4 ' + hideScroll}>
              {products.map((p, i) => (
                <Reveal key={p._id} delay={Math.min(i, 5) * 80} className='shrink-0 snap-start'>
                  <div className='group relative h-[26rem] w-72 overflow-hidden rounded-3xl bg-blue-950 shadow-lg transition-transform duration-300 hover:-translate-y-2'>
                    {p.imageUrl ? (
                      <ProductImage src={p.imageUrl} alt={p.title} className='h-full w-full' />
                    ) : (
                      <div className='absolute inset-0 flex items-center justify-center text-sm text-blue-300'>No image</div>
                    )}
                    <div className='absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/60 to-transparent' />

                    <div className='absolute left-4 top-4 flex gap-2'>
                      <span className='rounded-full bg-white px-3 py-1 text-xs font-bold text-blue-950'>NEW</span>
                      {p.category && (
                        <span className='rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur'>{p.category}</span>
                      )}
                    </div>

                    <div className='absolute inset-x-0 bottom-0 p-5 text-white'>
                      <div className='flex items-center gap-2 text-sm font-semibold'>
                        <span className='flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-blue-950'>
                          {(p.seller?.name || 'U')[0].toUpperCase()}
                        </span>
                        {p.seller?.name || 'Unknown'}
                        <BadgeCheck size={16} className='text-sky-400' />
                      </div>
                      <h3 className='mt-3 truncate text-lg font-bold'>{p.title}</h3>
                      <p className='text-2xl font-extrabold'>Rs {p.price}</p>
                      {p.seller?.city && (
                        <p className='mt-1 flex items-center gap-1 text-sm text-slate-300'>
                          <MapPin size={14} /> {p.seller.city}
                        </p>
                      )}
                      <button
                        onClick={() => navigate('/product/' + p._id)}
                        className='mt-4 w-full cursor-pointer rounded-xl bg-blue-900 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 active:scale-95'
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= Sellers (carousel) ================= */}
        <section id='sellers' className='scroll-mt-28 pt-16'>
          <Reveal>
            <div className='mb-6 flex flex-col items-center text-center'>
              <p className='text-xs font-semibold uppercase tracking-widest text-slate-500'>Shops in your city</p>
              <h2 className='mt-1 text-3xl font-extrabold text-blue-950 md:text-4xl'>Sellers</h2>

              <button
                onClick={() => navigate('/sellers')}
                className='mt-2 hidden cursor-pointer text-sm font-semibold text-blue-700 hover:underline sm:block'
              >
                View all
              </button>
            </div>
          </Reveal>

          {sellers.length === 0 && (
            <div className='rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center'>
              <Users className='mx-auto mb-2 text-slate-300' size={32} />
              <p className='text-slate-500'>No sellers yet</p>
            </div>
          )}

          <div className='relative px-5 sm:px-6'>
            {sellers.length > 0 && (
              <>
                <button
                  type='button'
                  onClick={() => slide(sellerRail, -1)}
                  className='absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-md transition hover:bg-slate-100 active:scale-90'
                  aria-label='Previous'
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type='button'
                  onClick={() => slide(sellerRail, 1)}
                  className='absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-md transition hover:bg-slate-100 active:scale-90'
                  aria-label='Next'
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            <div ref={sellerRail} className={'flex snap-x gap-5 overflow-x-auto pb-4 ' + hideScroll}>
              {sellers.map((s, i) => (
                <Reveal key={s._id} delay={Math.min(i, 5) * 80} className='shrink-0 snap-start'>
                  <div
                    onClick={() => navigate('/sellers/' + s._id)}
                    className='w-72 cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg'
                  >
                    <div className='relative h-40 bg-slate-200'>
                      {s.imageUrl ? (
                        <img src={s.imageUrl} alt={s.shopName} className='h-full w-full object-cover' />
                      ) : (
                        <div className='flex h-full items-center justify-center text-slate-400'>No image</div>
                      )}
                      {s.city && (
                        <span className='absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-slate-700'>
                          <MapPin size={12} /> {s.city}
                        </span>
                      )}
                    </div>
                    <div className='p-5'>
                      <h3 className='truncate text-lg font-bold text-blue-950'>{s.shopName}</h3>
                      <p className='mt-1 text-sm text-slate-600'><span className='text-slate-400'>Owner:</span> {s.ownerName}</p>
                      <span className='mt-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800'>
                        {s.products?.length || 0} products
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= Stats ================= */}
        <section className='grid grid-cols-1 items-center gap-10 pt-20 md:grid-cols-2'>
          <Reveal>
            <div>
              <p className='text-xs font-semibold uppercase tracking-widest text-slate-500'>About us</p>
              <h2 className='mt-2 text-3xl font-extrabold leading-tight text-blue-950 md:text-4xl'>
                A platform that connects local sellers and buyers
              </h2>
              <p className='mt-4 max-w-md leading-relaxed text-slate-600'>
                Our goal is to bring small shops online, so you can easily find what you need in your own city.
              </p>
            </div>
          </Reveal>
          <div className='grid grid-cols-3 gap-4'>
            {[
              { label: 'Sellers', value: sellers.length },
              { label: 'Products', value: products.length },
              { label: 'Cities', value: totalCities },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 120}>
                <div className='rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg'>
                  <p className='text-3xl font-extrabold text-blue-950'><CountUp value={s.value} /></p>
                  <p className='mt-1 text-sm text-slate-500'>{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      {/* ================= Why choose us / How it works ================= */}
      <section id='how' className='mt-20 scroll-mt-24 bg-blue-950 py-16'>
        <div className='mx-auto max-w-7xl px-6 md:px-10'>
          <Reveal>
            <h2 className='text-center text-3xl font-extrabold text-white md:text-4xl'>Why Choose Us</h2>
            <p className='mb-10 mt-2 text-center text-sm text-slate-300'>Just 3 easy steps, and these benefits</p>
          </Reveal>

          <div className='grid grid-cols-1 gap-5 md:grid-cols-3'>
            {[
              { icon: Search, title: 'Search', text: 'Browse sellers and their products in your city.' },
              { icon: ShoppingBag, title: 'Place an order', text: 'Log in and order the item you like.' },
              { icon: Truck, title: 'Get your items', text: 'The seller is notified directly and delivers to you.' },
            ].map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 120}>
                <div className='h-full rounded-2xl bg-white/10 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/15'>
                  <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-sky-300'>
                    <Icon size={24} />
                  </div>
                  <p className='text-xs font-semibold text-sky-300'>Step {i + 1}</p>
                  <h3 className='mt-1 text-lg font-bold text-white'>{title}</h3>
                  <p className='mt-2 text-sm text-slate-300'>{text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className='mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3'>
            {[
              { icon: Banknote, title: 'Cash on Delivery', text: 'Pay when you receive your order.' },
              { icon: ShieldCheck, title: 'Verified sellers', text: 'Sellers are listed only after admin approval.' },
              { icon: Zap, title: 'Local and fast', text: 'From your own city, with quick delivery.' },
            ].map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 120}>
                <div className='flex h-full items-start gap-3 rounded-2xl border border-white/15 p-5 transition hover:-translate-y-1 hover:border-white/30'>
                  <Icon size={22} className='mt-0.5 shrink-0 text-sky-300' />
                  <div>
                    <p className='font-bold text-white'>{title}</p>
                    <p className='mt-1 text-sm text-slate-300'>{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <div className='mx-auto max-w-7xl px-6 pt-16 md:px-10'>
        <Reveal>
          <div className='rounded-3xl bg-gradient-to-r from-blue-900 to-blue-700 p-8 text-center md:p-12'>
            <h2 className='text-2xl font-extrabold text-white md:text-3xl'>Bring your shop online</h2>
            <p className='mx-auto mt-3 max-w-md text-sm text-blue-100'>
              Become a seller and reach buyers in your city.
            </p>
            <button
              onClick={() => navigate('/seller-register')}
              className='mt-6 cursor-pointer rounded-xl bg-white px-8 py-3 text-sm font-semibold text-blue-950 transition hover:-translate-y-0.5 hover:bg-slate-100 active:scale-95'
            >
              Register now
            </button>
          </div>
        </Reveal>
      </div>

      {/* ================= Footer ================= */}
      <Footer />

    </div>
  )
}

export default Home