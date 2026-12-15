import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/shop' },
  { label: 'Sellers', path: '/sellers' },
  { label: 'How it works', path: '/how-it-works' },
  { label: 'Login', path: '/login' },
]

function AnimatedNavButton({ label, path, onClick, className = '', idleColor = 'text-slate-500' }) {
  return (
    <button
      onClick={() => onClick(path)}
      aria-label={label}
      className={'group relative cursor-pointer ' + className}
    >
      <span aria-hidden='true' className={'block transition-all duration-300 group-hover:-translate-y-full group-hover:opacity-0 ' + idleColor}>
        {label}
      </span>
      <span
        aria-hidden='true'
        className='absolute inset-0 flex items-center justify-center translate-y-full opacity-0 text-indigo-500 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100'
      >
        {label}
      </span>
    </button>
  )
}

function PublicNavbar() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function updateScrolled() {
      setScrolled(window.scrollY > 140)
    }

    updateScrolled()
    window.addEventListener('scroll', updateScrolled, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolled)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  function go(path) {
    setMenuOpen(false)
    navigate(path)
  }

  return (
    <>
      <header className='anim-fade-down sticky top-5 z-[70] mx-3 flex justify-center'>
      <nav className={'flex h-14 w-[166px] items-center justify-between rounded-full bg-white px-3 shadow-lg shadow-slate-900/15 transition-[width] duration-300 lg:h-[60px] lg:px-4 ' + (scrolled ? 'lg:w-[250px]' : 'lg:w-full lg:max-w-[744px]')}>
        <button
          onClick={() => go('/')}
          className='flex shrink-0 cursor-pointer items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600'
          aria-label='ShopLocal home'
        >
          <img
            src='/shoplocal-logo.png'
            alt='ShopLocal — Shop Smart, Live Better'
            className={'rounded-md object-cover object-center transition-[width,height] duration-300 ' + (scrolled ? 'h-8 w-[68px] lg:h-8 lg:w-[72px]' : 'h-[38px] w-[96px] lg:h-10 lg:w-[100px]')}
          />
        </button>
        <div className='hidden items-center gap-4 lg:flex'>
          {!scrolled && links.map(({ label, path }) => (
            <AnimatedNavButton
              key={path}
              label={label}
              path={path}
              onClick={go}
              idleColor={path === '/' ? 'text-slate-900' : 'text-slate-500'}
              className='whitespace-nowrap rounded-full px-2 py-1.5 text-xs font-medium uppercase focus-visible:outline-2 focus-visible:outline-blue-600'
            />
          ))}
          {scrolled && (
            <span className='flex items-center gap-3 whitespace-nowrap text-sm text-slate-700'>
              Available to shop
              <span className='h-2.5 w-2.5 rounded-full bg-emerald-500' aria-label='Online' />
            </span>
          )}
        </div>
        {!scrolled && (
          <button
            onClick={() => go('/seller-register')}
            className='hidden h-10 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full bg-slate-950 px-4 text-xs font-semibold uppercase text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 lg:flex'
          >
            Become a seller
          </button>
        )}
        <button
          onClick={() => setMenuOpen((open) => !open)}
          className={'flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 lg:hidden ' + (menuOpen ? 'bg-slate-100' : 'hover:bg-slate-100')}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-haspopup='dialog'
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>
      </header>

      {menuOpen && (
        <div
          className='anim-fade-in fixed inset-0 z-[60] flex justify-center bg-slate-950/20 px-4 pt-[70px] lg:hidden'
          onClick={() => setMenuOpen(false)}
        >
          <section
            role='dialog'
            aria-modal='true'
            aria-label='Main navigation'
            className='h-fit w-full max-w-[440px] rounded-[26px] bg-white px-4 pb-7 pt-3 shadow-xl shadow-slate-900/15 sm:px-4'
            onClick={(event) => event.stopPropagation()}
          >
            <div className='flex flex-col'>
              {links.map(({ label, path }) => (
                <AnimatedNavButton
                  key={path}
                  label={label}
                  path={path}
                  onClick={go}
                  idleColor='text-slate-700'
                  className='flex min-h-14 items-center justify-center rounded-lg text-center text-base font-medium uppercase tracking-tight focus-visible:outline-2 focus-visible:outline-blue-600'
                />
              ))}
            </div>
            <div className='border-t border-slate-200 pt-7'>
              <button
                onClick={() => go('/seller-register')}
                className='min-h-12 w-full cursor-pointer rounded-[20px] bg-slate-950 px-5 text-base font-semibold uppercase text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'
              >
                Become a seller
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  )
}

export default PublicNavbar
