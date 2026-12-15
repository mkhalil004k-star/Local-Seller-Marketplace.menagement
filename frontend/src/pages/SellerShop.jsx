import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { MapPin, Package } from 'lucide-react'
import SEO from '../component/SEO.jsx'
import ProductImage from '../component/ProductImage'
import { getPublicProducts, getPublicSellers } from '../utils/publicData'

function SellerShop() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [seller, setSeller] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function getData() {
      try {
        const [list, all] = await Promise.all([getPublicSellers(), getPublicProducts()])
        setSeller(list.find((s) => s._id === id) || null)
        setProducts(
          all.filter((p) => {
            const sellerId = typeof p.seller === 'object' ? p.seller?._id : p.seller
            return sellerId === id
          })
        )
      } catch (error) {
        console.error('Failed to load shop', error)
      }
      setLoading(false)
    }
    getData()
  }, [id])

  return (
    <div className='min-h-screen w-full bg-slate-50 text-slate-900'>
      <SEO
        title={seller?.shopName || 'Local Seller Shop'}
        description={seller
          ? `${seller.shopName}${seller.city ? ` in ${seller.city}` : ''} offers ${products.length} local products on LocalMart.`
          : 'Explore verified local sellers and their products on LocalMart.'}
        path={seller ? `/sellers/${seller._id}` : `/sellers/${id}`}
        image={seller?.imageUrl || '/social-share.svg'}
        noindex={!seller}
        structuredData={seller ? {
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: seller.shopName,
          image: seller.imageUrl || undefined,
          address: seller.city ? {
            '@type': 'PostalAddress',
            addressLocality: seller.city,
            addressCountry: 'PK',
          } : undefined,
          telephone: seller.phoneNo || seller.phone || undefined,
        } : undefined}
      />

      <div className='mx-auto max-w-7xl px-6 pb-16 pt-10 md:px-10'>

        {loading && <p className='text-center text-slate-500'>Loading...</p>}

        {!loading && !seller && (
          <div className='rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center'>
            <p className='text-slate-500'>Shop not found</p>
            <button
              onClick={() => navigate('/sellers')}
              className='mt-4 cursor-pointer rounded-xl bg-blue-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800'
            >
              Back to sellers
            </button>
          </div>
        )}

        {seller && (
          <>
            {/* Shop header */}
            <div className='flex flex-col gap-6 overflow-hidden rounded-3xl bg-white shadow-md md:flex-row'>
              <div className='h-56 w-full bg-slate-200 md:h-auto md:w-80'>
                {seller.imageUrl ? (
                  <img src={seller.imageUrl} alt={seller.shopName} className='h-full w-full object-cover' />
                ) : (
                  <div className='flex h-full items-center justify-center text-slate-400'>No image</div>
                )}
              </div>
              <div className='flex flex-col justify-center p-6 md:p-8'>
                <h1 className='text-3xl font-extrabold text-blue-950 md:text-4xl'>{seller.shopName}</h1>
                <p className='mt-2 text-slate-600'><span className='text-slate-400'>Owner:</span> {seller.ownerName}</p>
                {seller.city && (
                  <p className='mt-2 flex items-center gap-1 text-slate-600'>
                    <MapPin size={16} /> {seller.city}
                  </p>
                )}
                <span className='mt-4 inline-block w-fit rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-800'>
                  {products.length} products
                </span>
              </div>
            </div>

            {/* Products */}
            <h2 className='mb-5 mt-12 text-2xl font-extrabold text-blue-950'>Products</h2>

            {products.length === 0 && (
              <div className='rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center'>
                <Package className='mx-auto mb-2 text-slate-300' size={32} />
                <p className='text-slate-500'>This shop has no products yet</p>
              </div>
            )}

            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
              {products.map((p) => (
                <div key={p._id} className='group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm'>
                  <div className='h-48 bg-slate-200'>
                    {p.imageUrl ? (
                      <ProductImage src={p.imageUrl} alt={p.title} className='h-full w-full' />
                    ) : (
                      <div className='flex h-full items-center justify-center text-slate-400'>No image</div>
                    )}
                  </div>
                  <div className='p-5'>
                    {p.category && (
                      <span className='rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600'>{p.category}</span>
                    )}
                    <h3 className='mt-2 truncate text-lg font-bold text-blue-950'>{p.title}</h3>
                    <p className='text-xl font-extrabold text-blue-950'>Rs {p.price}</p>
                    <button
                      onClick={() => navigate('/product/' + p._id)}
                      className='mt-4 w-full cursor-pointer rounded-xl bg-blue-900 py-2.5 text-sm font-semibold text-white hover:bg-blue-800'
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default SellerShop