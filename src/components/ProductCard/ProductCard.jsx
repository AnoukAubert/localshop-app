function ProductCard({ title, image, price }) {
  return (
    <div className='min-w-[180px] bg-white rounded-4xl p-3 shadow-sm'>
      <img
        src={image}
        alt={title}
        className='w-full h-32 object-cover rounded-3xl'
      />

      <div className='mt-3'>
        <h3 className='font-semibold text-[#222222] leading-tight'>
          {title}
        </h3>

        <p className='text-[#6f7d5b] font-bold mt-2 text-xl'>
          ${price}
        </p>

        <div className='flex justify-between items-center mt-2'>
          <span className='text-sm text-gray-500'>
            /500 g
          </span>

          <button className='w-10 h-10 rounded-full bg-[#8b9a6b] text-white font-bold'>
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;