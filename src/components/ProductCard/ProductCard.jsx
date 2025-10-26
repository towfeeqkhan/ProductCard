import ProductImg from "../../assets/productcard-img.png";

function ProductCard() {
  return (
    <div className="w-[340px] h-[485px] bg-[#282828] rounded-2xl shadow-white drop-shadow-[15px_15px_35px]">
      <div className="h-[270px] w-full ">
        <img
          className="h-full w-full rounded-t-xl"
          src={ProductImg}
          alt="Product"
        />
      </div>
      <div className="mt-1">
        <h1 className="text-xl text-white text-center font-semibold">
          Nike Shoes
        </h1>
        <div className="flex justify-center items-center mt-3">
          <p className="text-white font-light text-lg mr-4">SIZE :</p>
          <div className="flex justify-center items-center bg-white w-5 h-5 rounded-sm mr-3.5">
            <p>6</p>
          </div>
          <div className="flex justify-center items-center bg-white w-5 h-5 rounded-sm mr-3.5">
            <p>7</p>
          </div>
          <div className="flex justify-center items-center bg-white w-5 h-5 rounded-sm mr-3.5">
            <p>8</p>
          </div>
          <div className="flex justify-center items-center bg-white w-5 h-5 rounded-sm mr-3.5">
            <p>9</p>
          </div>
        </div>
        <div className="flex justify-center items-center mt-3">
          <p className="text-white font-light text-[17px] mr-4">COLOR :</p>
          <div className="bg-[#FF7800] w-5.5 h-5.5 rounded-full mr-2"></div>
          <div className="bg-[#E43E0C] w-5.5 h-5.5 rounded-full mr-2"></div>
          <div className="bg-[#715EF6] w-5.5 h-5.5 rounded-full mr-2"></div>
        </div>
      </div>
      <div className="w-[95%] mx-auto mt-10">
        <button className="bg-white w-full py-1.5 rounded-sm font-medium">
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
