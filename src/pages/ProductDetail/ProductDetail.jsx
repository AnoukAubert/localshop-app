import Layout from '../../components/Layout/Layout';

import {
  FiArrowLeft,
  FiShoppingCart
} from 'react-icons/fi';

import { PiLeaf } from 'react-icons/pi';

import {
  GiWheat,
  GiOrange
} from 'react-icons/gi';

function ProductDetail() {
  return (
    <Layout>
      <main className='overflow-x-hidden'>
        <header className='flex items-center justify-between px-5 pt-4 border-b border-[#D8CFBE] pb-4'>
          <button>
            <FiArrowLeft size={24} />
          </button>

          <button className='relative'>
            <FiShoppingCart size={24} />

            <span className='absolute -top-2 -right-2 bg-[#6f7d5b] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center'>
              3
            </span>
          </button>
        </header>

        <img
          src='https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=1200&q=80'
          alt='Nueces Mariposa'
          className='w-full h-56 object-cover'
        />

        <div className='px-5 pt-5'>
          <h1 className='text-3xl font-semibold text-[#222222]'>
            Nueces Mariposa
          </h1>

          <div className='flex items-end gap-3 mt-4'>
            <p className='text-3xl font-bold text-[#6f7d5b]'>
              $4.500
            </p>

            <span className='text-gray-500 mb-1'>
              /500 g
            </span>
          </div>

          <section className='mt-8'>
            <h2 className='font-semibold text-lg mb-3'>
              Descripción
            </h2>

            <p className='text-gray-600 leading-relaxed'>
              Nueces mariposa seleccionadas de primera calidad.
              Ideales para desayunos, repostería, snacks saludables
              y alimentación natural.
            </p>
          </section>

          <div className='mt-5 bg-[#DCCFBA] rounded-full py-3 px-4'>
            <div className='flex items-center justify-center gap-5 text-sm text-[#222222]'>
              <div className='flex items-center gap-1'>
                <GiWheat size={15} />
                <span>Sin TACC</span>
              </div>

              <div className='flex items-center gap-1'>
                <PiLeaf size={15} />
                <span>Vegano</span>
              </div>

              <div className='flex items-center gap-1'>
                <GiOrange size={15} />
                <span>100% Natural</span>
              </div>
            </div>
          </div>

          <hr className='my-6 border-gray-200' />

          <section>
            <h2 className='font-semibold text-lg mb-4'>
              Cantidad
            </h2>

            <div className='w-44 h-12 bg-[#F8F5F0] border border-gray-200 rounded-xl shadow-sm flex items-center'>
              <button className='w-14 h-full flex items-center justify-center text-lg text-gray-600'>
                −
              </button>

              <div className='flex-1 text-center font-semibold'>
                1
              </div>

              <button className='w-14 h-full flex items-center justify-center text-lg text-gray-600'>
                +
              </button>
            </div>
          </section>

          <button className='w-full bg-[#6f7d5b] text-white py-4 rounded-full mt-8 mb-6 font-semibold'>
            Agregar al carrito
          </button>
        </div>
      </main>
    </Layout>
  );
}

export default ProductDetail;