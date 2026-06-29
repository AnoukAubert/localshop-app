import { FiMenu, FiShoppingCart } from 'react-icons/fi';

function Header() {
  return (
    <header className='flex items-center justify-between border-b border-[#D8CFBE] px-4'>
      <button>
        <FiMenu size={24} />
      </button>

      <div className='text-center'>
        <h1 className='text-2xl font-semibold tracking-[0.2em] text-[#6f7d5b]'>
          RAÍCES
        </h1>

        <p className='text-xs text-gray-500'>
          Dietética Natural
        </p>
      </div>

      <button>
        <FiShoppingCart size={24} />
      </button>
    </header>
  );
}

export default Header;