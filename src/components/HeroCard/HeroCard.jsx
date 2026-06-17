function HeroCard() {
  return (
    <section className='mx-5 mt-6'>
      <div className='relative overflow-hidden rounded-[32px] bg-[#e7dfd0] p-6 min-h-[220px] flex flex-col justify-end'>
        <h2 className='text-3xl font-semibold text-[#222222] max-w-[220px]'>
          Encontrá todo lo que necesitás.
        </h2>

        <p className='mt-2 text-sm text-gray-600 max-w-[260px]'>
          Comprá localmente, coordiná por WhatsApp y recibí sin complicaciones.
        </p>

        <button className='mt-4 bg-[#6f7d5b] text-white rounded-full px-5 py-3 w-fit'>
          Hacer pedido
        </button>
      </div>
    </section>
  );
}

export default HeroCard;