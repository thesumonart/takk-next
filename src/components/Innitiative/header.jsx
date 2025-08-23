"use client"

import { Button } from "@/components/ui/button"
import { LogIn, UserPlus, Menu, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: "Home", href: "#" },
    { name: "Fundraise", href: "#" },
    { name: "Donate", href: "#" },
    { name: "Communities", href: "#" },
  ]

  return (
    <nav className="bg-[#FFBA49] px-4 py-4 relative z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-16">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="#" >
            <Image
              src="/logo.svg"
              alt="Logo"
              width={150}
              height={50}
              className="h-10"
            />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-800 font-helvetica  text-[18px] hover:text-gray-600 font-medium transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}

            {/* Auth Buttons Styled Like Image */}
            <div className="flex items-center border border-green-600 rounded-full overflow-hidden">
              {/* Login Button (left side, flat right edge) */}
              <button className="flex items-center px-5 py-2 bg-transparent font-helvetica text-black font-medium  transition-colors rounded-l-full">
                <span className=" font-helvetica text-[18px] font-medium mr-2">Login</span>
                <LogIn className="w-4 h-4" />
              </button>

              {/* Create Account Button (right side, fully rounded) */}
              <button className="flex items-center px-5 py-2 bg-[#088E56]  font-helvetica text-white font-medium hover:bg-green-700 transition-colors rounded-full">
                <span className="text-[18px] font-helvetica font-medium mr-2">
                  Create Account
                </span>
                <Image
                  src="/acc.svg"  
                    alt="Create Account"
                    width={22}
                    height={16}
                    className="w-4 h-4"
                />
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-800 hover:text-gray-600 hover:bg-yellow-300"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-yellow-300">
            <div className="flex flex-col space-y-4 mt-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-800 hover:text-gray-600 font-medium py-2 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-3 pt-4 border-t border-yellow-300">
                <Button
                  variant="ghost"
                  className="text-gray-800 font-helvetica hover:text-gray-600 hover:bg-yellow-300 font-medium justify-start"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Login
                </Button>
                <Button className="bg-green-600 font-helvetica hover:bg-green-700 text-white font-medium justify-start flex items-center rounded-full">
                  Create Account
                  <Image
                  src="/acc.svg"  
                    alt="Create Account"
                    width={22}
                    height={16}
                    className="w-4 h-4"
                />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
