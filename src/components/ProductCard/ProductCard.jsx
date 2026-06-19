function ProductCard({ title, image, price }) {
  return (
    <div className='min-w-[180px]'>
      <div className='bg-white rounded-[32px] shadow-sm overflow-hidden'>
        <img
          src={image}
          alt={title}
          className='w-full h-36 object-cover rounded-tl-[200px] rounded-tr-[200px] rounded-bl-[600px]'
        />

        <div
          className='p-4 -mt-2 relative'
          style={{
            borderRadius: '0 25px 32px 32px',
          }}
        >
          <h3 className='font-semibold text-[#222222] leading-tight'>
            {title}
          </h3>

          <p className='text-[#6f7d5b] font-bold text-xl mt-2'>
            ${price}
          </p>

          <div className='flex justify-between items-center mt-2'>
            <span className='text-sm text-gray-500'>
              /500 g
            </span>

            <button className='w-10 h-10 rounded-full bg-[#8b9a6b] text-white font-bold text-xl'>
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;