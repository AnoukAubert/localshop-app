import { FiArrowLeft, FiShoppingCart } from 'react-icons/fi';

function PageHeader() {
  return (
    <header className='flex items-center justify-between px-5 py-4'>
      <button>
        <FiArrowLeft size={24} />
      </button>

      <h1 className='font-semibold text-lg'>
        Categorías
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