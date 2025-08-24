"use client"
import { ArrowRightIcon } from "lucide-react";
import React, { useState } from "react";
import { FaCaretDown } from "react-icons/fa";
import { IoCheckmarkSharp } from "react-icons/io5"; 
import { IoMdClose } from "react-icons/io";

import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import Link from "next/link";

const filterOptions = [
  { label: "My Tags", hasCaret: true },
];

const peopleData = [
  { id: 1, name: "Ashlynn Saris" },
  { id: 2, name: "James Donin" },
  { id: 3, name: "Jaxon Philips" },
  { id: 4, name: "Marcus Rhiel Madsen" },
  { id: 5, name: "Maren Kenter" },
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
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedPeople, setSelectedPeople] = useState([]);

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const handlePersonClick = (personName) => {
    setSelectedPeople((prevSelected) => {
      if (prevSelected.includes(personName)) {
        return prevSelected.filter((name) => name !== personName);
      } else {
        return [...prevSelected, personName];
      }
    });
  };

  const removePerson = (personName) => {
    setSelectedPeople((prevSelected) => prevSelected.filter((name) => name !== personName));
  };

  return (
    <div className="mb-16">
      {/* Filters */}
      <div className="w-full bg-white border-t border-b border-[#00000029] mb-9 py-2">
        <div className="container mx-auto flex flex-wrap px-4 sm:px-6 lg:px-16 gap-2 sm:gap-4">
          <div className="relative flex items-center gap-2 pr-4 min-w-[120px] cursor-pointer" onClick={toggleDropdown}>
            <div className="flex items-center gap-2">
              <span className="font-bold text-black text-sm font-helvetica sm:text-base">
                My Tags
              </span>
              {selectedPeople.length > 0 && (
                <Badge className="flex w-5 h-5 items-center justify-center bg-[#ffba49] rounded-full">
                  <span className="font-medium text-black text-xs sm:text-sm">
                    {selectedPeople.length}
                  </span>
                </Badge>
              )}
            </div>
            <FaCaretDown className="w-4 h-4 text-[#000000] transition-transform duration-300" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}/>
            
            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-[280px] bg-white  rounded-md shadow-lg z-10 ">
                {peopleData.map((person) => {
                  const isSelected = selectedPeople.includes(person.name);
                  return (
                    <div
                      key={person.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePersonClick(person.name);
                      }}
                      className={`flex items-center gap-2 px-4 py-3 cursor-pointer transition-colors duration-200
                        ${isSelected ? 'bg-[#088E5614] ' : 'bg-white border border-transparent hover:bg-gray-50'}`}
                    >
                      <div className={`w-5 h-5 flex items-center justify-center border-2 rounded ${isSelected ? 'border-[#088E56] bg-[#088E56]' : 'border-gray-300'}`}>
                        {isSelected && <IoCheckmarkSharp className="w-4 h-4 text-white" />}
                      </div>
                      <span className="text-black font-helvetica text-base">{person.name}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          {/* Render selected people as badges */}
          {selectedPeople.map((person) => (
            <Badge key={person} className="flex items-center gap-2 px-3 py-2 bg-[#e9f2ee] rounded-full text-[#131614] font-helvetica font-medium text-sm">
              <span>{person}</span>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  removePerson(person);
                }}
                className="ml-1"
              >
                {/* Close icon */}
                <div className="w-[13px] h-[13px] flex items-center justify-center bg-[#0000003D]/[0.8] rounded-full hover:bg-[#0000003D]/[0.24] cursor-pointer">
  <IoMdClose className="w-[10px] h-[10px] text-white -ml-[0.5px]" />
</div>


              </button>
            </Badge>
          ))}
        </div>
      </div>

      {/* Initiatives Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-16">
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

              <CardContent className="group flex flex-col w-full items-start gap-4 p-4 sm:p-6 -mt-8 bg-[#ffedd1] hover:bg-[#088E56] duration-500 ease-in-out rounded-lg border-4 border-white">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-helvetica font-medium text-[#131614] group-hover:text-white transition-colors duration-500">
                  {initiative.title}
                </h3>
                <p className="text-sm sm:text-base font-palatino text-[#39413c] leading-relaxed group-hover:text-white transition-colors duration-500">
                  {initiative.description}
                </p>

                <div className="flex items-center justify-between w-full mt-2">
                  <Link href="">
                    <Button
                      variant="link"
                      className="flex items-center gap-2 p-0 h-auto group"
                    >
                      <div className="flex flex-col items-start">
                        <span className="font-bold font-helvetica text-[#2e7c7c] text-sm sm:text-base group-hover:text-white transition-colors duration-500">
                          Explore More
                        </span>
                        <div className="w-4 h-[2px] bg-[#2e7c7c] group-hover:bg-white transition-colors duration-500" />
                      </div>

                      <ArrowRightIcon className="w-4 sm:w-5 h-4 sm:h-5 text-[#2e7c7c] group-hover:text-white transition-colors duration-500 transform ease-out group-hover:translate-x-1" />
                    </Button>
                  </Link>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <img
                      src={initiative.author.avatar}
                      alt={initiative.author.name}
                      className="w-6 sm:w-8 h-6 sm:h-8 rounded-full object-cover"
                    />
                    <span className="text-black font-helvetica text-xs sm:text-sm group-hover:text-white transition-colors duration-500">
                      {initiative.author.name}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
      </div>
    </div>
  );
};

export default Active;