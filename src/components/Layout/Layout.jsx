import BottomNav from '../BottomNav/BottomNav';

function Layout({ children }) {
  return (
    <div className='min-h-screen bg-[#f8f5f0] pb-24'>
      {children}

      <BottomNav />
    </div>
  );
}

export default Layout;