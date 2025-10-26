import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import LoadingSkeleton from "./LoadingSkeleton";

async function fetchProducts() {
  const response = await axios.get("http://localhost:4000/products");
  return response.data;
}

function ProductCard() {
  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  return (
    <>
      {data.map((product) => (
        <div
          key={product.id}
          className="w-[340px] h-[485px] bg-[#282828] rounded-2xl shadow-white drop-shadow-[15px_15px_35px]"
        >
          <div className="h-[270px] w-full">
            <LazyLoadImage
              className="h-full w-full "
              src={product.image}
              alt="Product"
              effect="blur"
            />
          </div>
          <div className="mt-1">
            <h1 className="text-xl text-white text-center font-semibold">
              {product.name}
            </h1>
            <div className="flex justify-center items-center mt-3">
              <p className="text-white font-light text-lg mr-4">SIZE :</p>
              {product.sizes.map((size) => (
                <div className="flex justify-center items-center bg-white w-5 h-5 rounded-sm mr-3.5">
                  <p>{size}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-center items-center mt-3">
              <p className="text-white font-light text-[17px] mr-4">COLOR :</p>
              {product.colors.map((color) => (
                <div
                  style={{ backgroundColor: color }}
                  className="w-5.5 h-5.5 rounded-full mr-2"
                ></div>
              ))}
            </div>
          </div>
          <div className="w-[95%] mx-auto mt-10">
            <button className="bg-white w-full py-1.5 rounded-sm font-medium">
              Buy Now
            </button>
          </div>
        </div>
      ))}
    </>
  );
}

export default ProductCard;
