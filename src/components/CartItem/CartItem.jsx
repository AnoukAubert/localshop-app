import { FiTrash2 } from 'react-icons/fi';

function CartItem({
  title,
  price,
  quantity,
  image,
  total
}) {
  return (
    <div className='flex gap-3 bg-[#F8F5F0] rounded-3xl p-3 shadow-sm'>
      <img
        src={image}
        alt={title}
        className='w-20 h-20 rounded-4xl object-cover'
      />

      <div className='flex-1'>
        <h3 className='font-semibold text-[#222222]'>
          {title}
        </h3>

        <p className='text-[#6f7d5b] font-bold mt-1'>
          ${price}
          <span className='text-gray-500 font-normal text-sm ml-1'>
            /500 g
          </span>
        </p>

        <div className='mt-3 flex items-center gap-2'>
          <div className='flex items-center border border-gray-200 rounded-lg overflow-hidden'>
            <button className='w-8 h-8 text-gray-500'>
              −
            </button>

            <span className='w-8 text-center text-sm'>
              {quantity}
            </span>

            <button className='w-8 h-8 text-gray-500'>
              +
            </button>
          </div>
        </div>
      </div>

      <div className='flex flex-col justify-between items-end'>
        <button className='text-gray-400'>
          <FiTrash2 size={16} />
        </button>

        <p className='font-semibold text-[#222222]'>
          ${total}
        </p>
      </div>
    </div>
  );
}

export default CartItem;