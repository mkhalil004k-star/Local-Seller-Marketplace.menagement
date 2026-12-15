function ProductImage({ src, alt, className = '', fit = 'cover' }) {
  const imageFit = fit === 'contain' ? 'object-contain p-4' : 'object-cover'

  return (
    <div className={'product-image-reveal relative block overflow-hidden ' + className}>
      <img
        src={src}
        alt={alt}
        className={'product-image-base h-full w-full ' + imageFit}
      />
      <div aria-hidden='true' className='product-image-wipe'>
        <img
          src={src}
          alt=''
          className={'h-full w-full ' + imageFit}
        />
      </div>
    </div>
  )
}

export default ProductImage
