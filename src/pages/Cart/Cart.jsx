import Layout from '../../components/Layout/Layout';
import PageHeader from '../../components/PageHeader/PageHeader';

import CartItem from '../../components/CartItem/CartItem';

import { FaWhatsapp } from 'react-icons/fa';

const cartItems = [
  {
    id: 1,
    title: 'Nueces mariposa',
    price: '4.500',
    quantity: 2,
    total: '9.000',
    image:
      'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'Almendras',
    price: '3.800',
    quantity: 1,
    total: '3.800',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'Semillas de chía',
    price: '2.200',
    quantity: 1,
    total: '2.200',
    image:
      'https://images.unsplash.com/photo-1515543904379-3d757afe72e3?auto=format&fit=crop&w=800&q=80'
  }
];

function Cart() {
  return (
    <Layout>
      <main className='px-5 pt-5'>
        <PageHeader title='Mi carrito' />

        <div className='flex flex-col gap-1'>
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              title={item.title}
              price={item.price}
              quantity={item.quantity}
              total={item.total}
              image={item.image}
            />
          ))}
        </div>

        <div className='bg-[#DCCFBA] rounded-3xl p-5 mt-6'>
          <div className='flex justify-between mb-3'>
            <span className='text-gray-600'>
              Subtotal
            </span>

            <span>$15.000</span>
          </div>

          <div className='flex justify-between mb-4'>
            <span className='text-gray-600'>
              Costo de envío
            </span>

            <span>A coordinar</span>
          </div>

          <hr className='mb-4 border-gray-300' />

          <div className='flex justify-between font-semibold text-lg'>
            <span>TOTAL ESTIMADO</span>

            <span>$15.000</span>
          </div>
        </div>

        <button className='w-full bg-[#6f7d5b] text-white py-4 rounded-full mt-6 font-semibold flex items-center justify-center gap-3'>
          <FaWhatsapp size={20} />
          <span>
            Enviar pedido por WhatsApp
          </span>
        </button>

        <p className='text-center text-sm text-gray-500 mt-4 mb-6'>
          Vas a poder coordinar el envío y el pago
          por WhatsApp.
        </p>
      </main>
    </Layout>
  );
}

export default Cart;