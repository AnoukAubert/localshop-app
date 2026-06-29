import { Link } from 'react-router-dom';
import {
  FiHome,
  FiSearch,
  FiGrid,
  FiShoppingCart
} from 'react-icons/fi';

function BottomNav() {
  return (
    <nav className='fixed bottom-0 left-0 right-0 h-16 bg-[#EEE7DA] border-t border-[#D8CFBE] flex justify-around items-center z-999'>
      <Link to='/'>
        <FiHome size={22} />
      </Link>

      <Link to='/products'>
        <FiSearch size={22} />
      </Link>

      <Link to='/categories'>
        <FiGrid size={22} />
      </Link>

      <Link to='/cart'>
        <FiShoppingCart size={22} />
      </Link>
    </nav>
  );
}

export default BottomNav;