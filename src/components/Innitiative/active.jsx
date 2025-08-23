import { ArrowRightIcon, ChevronDownIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

const filterOptions = [
  { label: "Tags", count: 2, hasCount: true },
  { label: "Author", count: 2, hasCount: true },
  { label: "Location", count: null, hasCount: false },
];

const initiativeData = [
  {
    id: 1,
    title: "Cycling the world from home",
    description:
      "Support our enthusiastic senior cyclists and their ability to cycle around the world",
    image: "/cycling.svg",
    author: { name: "Markus Wood", avatar: "/markus.svg" },
  },
  {
    id: 2,
    title: "A dream day to the beach",
    description: "We too dream of a day out dipping our toe in the sea!",
    image: "/dream.svg",
    author: { name: "Jane Myers", avatar: "/jane.svg" },
  },
  {
    id: 3,
    title: "Kitchen Garden",
    description:
      "Our well-being team has decided to get a kitchen garden in place at our care home.",
    image: "/kitchen.svg",
    author: { name: "Jack Fleet", avatar: "/jack.svg" },
  },
  {
    id: 4,
    title: "A dream day to the beach",
    description:
      "We too dream of a day out dipping our toe in the sea!",
    image: "/dream.svg",
    author: { name: "Jane Myers", avatar: "/jane.svg" },
  },
  {
    id: 5,
    title: "Kitchen Garden",
    description: "Our well-being team has decided to get a kitchen garden in place at our care home.",
    image: "/kitchen.svg",
    author: { name: "Jack Fleet", avatar: "/jack.svg" },
  },
  {
    id: 6,
    title: "Cycling the world from home",
    description:
      "Support our enthusiastic senior cyclists and their ability to cycle around the world",
    image: "/cycling.svg",
    author: { name: "Markus Wood", avatar: "/markus.svg" },
  },
];

const Active = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-16 mb-16">
      <div className="flex flex-col w-full gap-20">
        {/* Header */}
        <header className="pl-4 sm:pl-6 lg:pl-0">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#131614] leading-snug">
            Active Initiatives
          </h1>
        </header>

        {/* Filters */}
        <nav className="flex flex-wrap gap-2 sm:gap-4 py-2 w-full bg-white border-t border-b border-[#00000029] rounded-lg">
          {filterOptions.map((option, index) => (
            <div
              key={option.label}
              className={`flex items-center gap-2 px-4 py-2 flex-1 min-w-[120px] ${
                index < filterOptions.length - 1
                  ? "border-r border-[#00000029]"
                  : ""
              }`}
            >
              <div className="flex items-center gap-2 flex-1">
                <span className="font-medium text-black text-sm sm:text-base">
                  {option.label}
                </span>
                {option.hasCount && (
                  <Badge className="flex w-5 h-5 items-center justify-center bg-[#ffba49] rounded-full">
                    <span className="font-medium text-black text-xs sm:text-sm">
                      {option.count}
                    </span>
                  </Badge>
                )}
              </div>
              <ChevronDownIcon className="w-4 h-4" />
            </div>
          ))}
        </nav>

        {/* Initiatives Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {initiativeData.map((initiative) => (
            <Card
              key={initiative.id}
              className="flex flex-col items-start border-0 shadow-none bg-transparent"
            >
              <img
                className="w-full h-64 sm:h-72 md:h-80 lg:h-72 xl:h-80 rounded-lg object-cover"
                src={initiative.image}
                alt={initiative.title}
              />

              <CardContent className="flex flex-col w-full items-start gap-4 p-4 sm:p-6 -mt-8 bg-[#ffedd1] rounded-lg border-4 border-white">
                <h3 className="text-lg sm:text-xl font-helvetica lg:text-2xl font-medium text-[#131614]">
                  {initiative.title}
                </h3>
                <p className="text-sm sm:text-base font-palatino text-[#39413c] leading-relaxed">
                  {initiative.description}
                </p>

                <div className="flex items-center justify-between w-full mt-2">
                  <Button
                    variant="link"
                    className="flex items-center gap-2 p-0 h-auto"
                  >
                    <div className="flex flex-col items-start">
                      <span className="font-bold font-helvetica text-[#2e7c7c] text-sm sm:text-base">
                        Explore More
                      </span>
                      <img
                        src="/vector-1.svg"
                        alt="Vector"
                        className="w-2 h-px"
                      />
                    </div>
                    <ArrowRightIcon className="w-4 sm:w-5 h-4 sm:h-5 text-[#2e7c7c]" />
                  </Button>

                  <div className="flex items-center gap-2 sm:gap-3">
                    <img
                      src={initiative.author.avatar}
                      alt={initiative.author.name}
                      className="w-6 sm:w-8 h-6 sm:h-8 rounded-full object-cover"
                    />
                    <span className="text-black font-helvetica text-xs sm:text-sm">
                      {initiative.author.name}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        {/* Load More Button */}
        <div className="flex justify-center w-full ">
          <Button className="flex items-center gap-2 px-6 py-3 sm:py-4 bg-[#088e56] rounded-full hover:bg-[#088e56]/90">
            <div className="flex flex-col items-start">
              <span className="text-white text-base sm:text-lg font-medium">
                Load More
              </span>
              <img src="/vector-1.svg" alt="Vector" className="w-3 h-px" />
            </div>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Active;
