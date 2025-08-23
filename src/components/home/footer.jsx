// components/Footer.js
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full bg-[#FFBA49] text-black relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-16 py-10 sm:py-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Column 1: Logo */}
          <div className="flex flex-col items-start space-y-3">
            <Image
              src="/footerlogo.svg"
              width={185}
              height={215}
              alt="footer logo"
              className="w-32 sm:w-44 md:w-48 h-auto"
            />
          </div>

          {/* Column 2: Contacts */}
          <div>
            <h4 className="text-xl sm:text-2xl font-medium font-helvetica mb-3 sm:mb-4">
              Contacts
            </h4>
            <p className="text-base sm:text-lg md:text-[20px] font-palatino font-normal leading-relaxed">
              167-169 Great Portland Street, <br />
              London, W1W 5PF, <br />
              United Kingdom
            </p>
            <p className="text-base sm:text-lg md:text-[20px] font-palatino font-normal mt-2 sm:mt-3">
              Call : 13872422
            </p>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="text-xl sm:text-2xl font-medium font-helvetica mb-3 sm:mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 font-helvetica text-base sm:text-lg md:text-[18px] font-medium">
              {["Home", "Fundraise", "Donate", "Communities", "Privacy Policy"].map(
                (item, idx) => (
                  <li key={idx}>
                    <Link href="#" className="hover:underline">
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Column 4: Social Links */}
          <div>
            <h4 className="text-xl sm:text-2xl font-medium font-helvetica mb-3 sm:mb-4">
              Find us at
            </h4>
            <div className="flex items-center space-x-4 text-xl">
              <Link href="#">
                <Image
                  src="/Facebook.svg"
                  width={32}
                  height={32}
                  alt="Facebook"
                  className="w-7 sm:w-8 h-auto"
                />
              </Link>
              <Link href="#">
                <Image
                  src="/linkdin.svg"
                  width={26}
                  height={26}
                  alt="LinkedIn"
                  className="w-6 sm:w-7 h-auto"
                />
              </Link>
              <Link href="#">
                <Image
                  src="/x.svg"
                  width={32}
                  height={32}
                  alt="X"
                  className="w-7 sm:w-8 h-auto"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Image */}
      <div className="absolute bottom-0 right-0 z-0 opacity-30">
        <Image
          src="/takki.svg"
          width={511}
          height={211}
          alt="Takkl"
          className="w-40 sm:w-64 md:w-[511px] h-auto"
        />
      </div>
    </footer>
  );
};

export default Footer;
