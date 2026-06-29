import { FiSearch } from 'react-icons/fi';

function SearchBar() {
  return (
    <div className='px-5 mt-4'>
      <div className='bg-[#F8F5F0] rounded-2xl flex items-center px-4 py-3 shadow-sm'>
        <FiSearch size={20} />

        <input
          type='text'
          placeholder='¿Qué estás buscando hoy?'
          className='ml-3 w-full outline-none bg-transparent'
        />
      </div>
    </div>
  );
}

export default SearchBar;