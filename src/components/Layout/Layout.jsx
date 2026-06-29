import BottomNav from '../BottomNav/BottomNav';

function Layout({ children }) {
  return (
    <div className='min-h-screen bg-[#EEE7DA] pb-24'>
      {children}

      <BottomNav />
    </div>
  );
}

export default Layout;