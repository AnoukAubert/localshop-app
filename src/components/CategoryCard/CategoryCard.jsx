function CategoryCard({ title, image }) {
  return (
    <div
      className='relative overflow-hidden h-36 shadow-sm '
      style={{
        borderRadius: '60px 60px 10px 60px',
      }}
    >
      <img
        src={image}
        alt={title}
        className='absolute inset-0 w-full h-full object-cover'
      />

      <div className='absolute inset-0 bg-black/10' />

      <div className='absolute bottom-4 left-0 right-0 text-center '>
        <h3 className='text-white font-semibold text-lg'>
          {title}
        </h3>
      </div>
    </div>
  );
}

export default CategoryCard;