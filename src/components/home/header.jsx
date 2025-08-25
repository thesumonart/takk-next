"use client";

import { Button } from "@/components/ui/button";
import { LogIn, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#" },
    { name: "Fundraise", href: "#" },
    { name: "Donate", href: "#" },
    { name: "Communities", href: "#" },
  ];

  return (
    <nav className="relative z-50 bg-[#FFBA49]">
      <div className="container_fluid mx-auto px-4 sm:px-6 lg:px-16">
        <div className="flex items-center justify-between py-2">
          {/* Logo */}
          <Link href={"/"} className="flex-shrink-0">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={150}
              height={50}
              className="h-10"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center lg:flex">
            {navItems.map((item, index) => (
              <Link
                key={`menu-item-${index}`}
                href={item.href}
                className="font-helvetica hover:bg-Grayscale-0 text-Grayscale-100 flex h-16 items-center justify-center rounded-full bg-transparent px-6 text-[18px] font-medium transition-colors duration-300"
              >
                <span className="underline">{item.name.charAt(0)}</span>
                {item.name.slice(1)}
              </Link>
            ))}

            {/* Auth Buttons Styled Like Image */}
            <div className="flex items-center overflow-hidden rounded-full border border-green-600">
              {/* Login Button (left side, flat right edge) */}
              <Link
                href={"#"}
                className="font-helvetica flex h-16 items-center rounded-l-full bg-transparent px-6 font-medium text-black transition-colors"
              >
                <span className="font-helvetica mr-2 text-[18px] font-medium">
                  Login
                </span>
                <LogIn className="h-4 w-4" />
              </Link>

              {/* Create Account Button (right side, fully rounded) */}
              <Link
                href={"#"}
                className="font-helvetica flex h-16 items-center rounded-full bg-[#088E56] px-6 font-medium text-white transition-colors"
              >
                <span className="font-helvetica mr-2 text-lg font-medium">
                  Create Account
                </span>
                <Image
                  src="/acc.svg"
                  alt="Create Account"
                  width={22}
                  height={16}
                  className="h-4 w-4"
                />
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-800 hover:bg-yellow-300 hover:text-gray-600"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mt-4 border-t border-yellow-300 pb-4 lg:hidden">
            <div className="mt-4 flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="py-2 font-medium text-gray-800 transition-colors duration-200 hover:text-gray-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-3 border-t border-yellow-300 pt-4">
                <Link
                  href={"#"}
                  variant="ghost"
                  className="font-helvetica flex items-center justify-start gap-2 font-medium text-gray-800 hover:bg-yellow-300 hover:text-gray-600"
                >
                  Login
                  <LogIn className="mr-2 h-4 w-4" />
                </Link>
                <Link
                  href={"#"}
                  className="font-helvetica flex w-fit items-center justify-start gap-2 rounded-full bg-green-600 px-6 py-4 font-medium text-white hover:bg-green-700"
                >
                  Create Account
                  <Image
                    src="/acc.svg"
                    alt="Create Account"
                    width={22}
                    height={16}
                    className="h-4 w-4"
                  />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
