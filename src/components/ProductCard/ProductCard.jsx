import shape from "../../assets/shapes/product-card-shape.svg";

function ProductCard({ title, image, price }) {
  return (
    <div className="w-[180px]">
      <div className="relative w-[180px] h-[255px] overflow-hidden">
        {/* Imagen */}
        <img
          src={image}
          alt={title}
          className="absolute top-0 left-[7px] w-[166px] h-[125px] object-cover rounded-t-[24px]"
        />

        {/* Forma */}
        <img
          src={shape}
          alt=""
          className="absolute top-[67px] left-[6px] w-[168px] pointer-events-none select-none"
        />

        {/* Contenido */}
        <div className="absolute top-[132px] left-[6px] w-[168px] px-4">
          <h3 className="font-semibold text-[#222222] text-[15px] leading-tight">
            {title}
          </h3>

          <p className="mt-2 text-[30px] font-bold leading-none text-[#6F7D5B]">
            ${price}
          </p>

          <div className="mt-3 flex items-center justify-between">
            <span className="text-[12px] text-gray-500">/500 g</span>

            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6F7D5B] text-xl text-white">
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
