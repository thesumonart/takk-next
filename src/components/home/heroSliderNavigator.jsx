import { HiOutlineArrowLeft, HiOutlineArrowRight } from "react-icons/hi";
import { Button } from "../ui/button";

const HeroSliderNavigator = ({
  slides,
  isAnimating = false,
  nextSlideIndex,
  handlePrev,
  handleNext,
  className,
}) => {
  return (
    <div
      className={`bg-Grayscale-0/10 z-30 flex rounded-2xl p-2 backdrop-blur-[64px] ${className}`}
    >
      <div className="relative h-[100px] w-[100px] flex-shrink-0 overflow-hidden rounded-lg sm:h-[150px] sm:w-[150px] md:h-[172px] md:w-[172px]">
        <div className="absolute inset-0 transition-all duration-500 ease-in-out">
          <img
            src={slides[nextSlideIndex].heroImage}
            alt="Next Slide"
            className={`h-full w-full transform object-cover transition-all duration-700 ease-in-out ${isAnimating ? "scale-105 opacity-90" : "scale-100 opacity-100"}`}
          />
        </div>
      </div>

      <div className="flex w-fit flex-col items-end p-4 py-0 sm:py-4">
        <h3
          className={`font-helvetica w-max max-w-40 transform text-base leading-tight font-medium text-white transition-all duration-700 ease-in-out sm:text-lg sm:font-bold md:max-w-48 md:text-xl ${isAnimating ? "translate-y-2 opacity-60" : "translate-y-0 opacity-100"}`}
        >
          {slides[nextSlideIndex].heroTitle}
        </h3>

        <div className="mt-4 flex gap-px">
          <Button
            onClick={handlePrev}
            className="group bg-Grayscale-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-l-full rounded-r-none text-[#088E56] transition hover:bg-gray-100 sm:h-10 sm:w-10"
          >
            <HiOutlineArrowLeft className="h-4 w-4 transform transition-transform duration-300 ease-out group-hover:-translate-x-1 sm:h-5 sm:w-5" />
          </Button>
          <Button
            onClick={handleNext}
            className="group bg-Grayscale-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-l-none rounded-r-full text-[#088E56] transition hover:bg-gray-100 sm:h-10 sm:w-10"
          >
            <HiOutlineArrowRight className="h-4 w-4 transform transition-transform duration-300 ease-out group-hover:translate-x-1 sm:h-5 sm:w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
export default HeroSliderNavigator;
