function LoadingSkeleton() {
  return (
    <div className="flex justify-center items-center h-screen bg-[#F1F1F1]">
      <div className="w-[340px] h-[485px] bg-white rounded-2xl">
        <div className="h-[270px] w-full bg-[#D4D4D4] rounded-t-2xl shimmer"></div>
        <div className="flex flex-col justify-center items-center mt-4">
          <div className="h-5 w-[40%] bg-[#D4D4D4] rounded-lg shimmer"></div>
          <div className="h-5 w-[50%] bg-[#D4D4D4] rounded-lg mt-3 shimmer"></div>
          <div className="h-5 w-[40%] bg-[#D4D4D4] rounded-lg mt-3 shimmer"></div>
          <div className="h-9 w-[90%] bg-[#D4D4D4] rounded-lg mt-10 shimmer"></div>
        </div>
      </div>
    </div>
  );
}

export default LoadingSkeleton;
