import { FiArrowLeft, FiShoppingCart } from 'react-icons/fi';

function PageHeader({ title }) {
  return (
    <header className='flex items-center justify-between mb-5 '>
      <button>
        <FiArrowLeft size={24} />
      </button>

      <h1 className='font-semibold text-lg'>
        {title}
      </h1>

      <button className='relative'>
        <FiShoppingCart size={24} />

        <span className='absolute -top-2 -right-2 bg-[#6f7d5b] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center'>
          3
        </span>
      </button>
    </header>
  );
}

export default PageHeader;