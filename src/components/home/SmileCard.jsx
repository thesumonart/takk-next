import Image from "next/image";

const SmileCardLatest = () => {
  return (
    <div className="container_fluid px-4 md:px-8 lg:px-16">
      <div className="bg-Yellow-100 grid grid-cols-1 rounded-3xl pb-9 lg:grid-cols-2">
        <div className="relative flex">
          <Image src={"/cycling-the-world.webp"} width={896} height={500} />
        </div>
      </div>
    </div>
  );
};

export default SmileCardLatest;
