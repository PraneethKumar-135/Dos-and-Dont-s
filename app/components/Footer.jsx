"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, InstagramIcon, Mail } from "lucide-react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import Image from "next/image";

const Footer = () => {
  const [dropDown, setDropDown] = useState({
    Resources: false,
    Company: false,
  });

  const footerSections = [
    {
      title: "Resources",
      items: [
        { label: "How It Works", href: "/how-it-works" },
        { label: "Website Dos & Don'ts", href: "/website-dos-and-donts" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms & Conditions", href: "/terms-and-conditions" },
        { label: "Disclaimer", href: "/disclaimer" },
      ],
    },
  ];

  return (
    <footer className="bg-gray-900 text-white pb-4 pt-14">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid xl:grid-cols-4 lg:grid-cols-4 max-lg:gap-10 pt-5">
          {/* LOGO SECTION */}
          <div>
            <Link href="/" className="flex items-center space-x-4 mb-4">
              <Image src="/assets/DND.png" alt="DOD" width={40} height={40} />
              <span className="text-xl font-bold">
                <span>Dos</span>
                <span className="mx-1">and</span>
                <span>Don&apos;ts</span>
              </span>
            </Link>
            <p className="text-gray-400 w-[80%]">
              Your trusted companion for respectful and informed travel.
            </p>
          </div>

          {/* FOOTER SECTIONS */}
          {footerSections.map((section) => (
            <div key={section.title} className="lg:ml-16">
              <h4
                className="font-semibold mb-3 cursor-pointer flex justify-between items-center lg:cursor-default"
                onClick={() =>
                  setDropDown((prev) => ({
                    ...prev,
                    [section.title]: !prev[section.title],
                  }))
                }
              >
                {section.title}
                <span className="text-gray-400 lg:hidden">
                  {dropDown[section.title] ? <ChevronUp /> : <ChevronDown />}
                </span>
              </h4>

              <ul
                className={`space-y-2 text-gray-400 pt-2
                  ${dropDown[section.title] ? "block" : "hidden"}
                  lg:block`}
              >
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-white hover:underline transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CONTACT */}

          <div className="flex flex-col gap-8">
            <div>
              <h4 className="  font-semibold mb-2 ">
                <Link
                  href="/user/feedback"
                  className="hover:text-white   hover:underline transition-colors"
                >
                  Feedback
                </Link>
              </h4>
              <h4 className="font-semibold mb-4">Contact Us</h4>

              <p className="text-gray-400 flex items-center gap-2">
                <Mail size={16} className="text-white" />
                <a
                  href="https://mail.google.com/mail/u/0/?fs=1&tf=cm&source=mailto&to=support@dos-and-donts.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  support@dos-and-donts.com
                </a>
              </p>
            </div>

            <div className="flex gap-5">
              <a
                href="https://www.instagram.com/dosanddonts.official?igsh=Zng5YnVoa2ZteWx3"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-7 h-7 rounded-lg bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white transition-transform duration-200 hover:scale-110 hover:opacity-90"
              >
                <InstagramIcon size={20} />
              </a>

              <a
                href="https://www.facebook.com/share/172Z22VnbG/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#1877F2] text-white transition-transform duration-200 hover:scale-110 hover:opacity-90"
              >
                <FaFacebookF size={20} />
              </a>

              <a
                href="https://www.linkedin.com/company/dos-and-donts/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#0A66C2] text-white transition-transform duration-200 hover:scale-110 hover:opacity-90"
              >
                <FaLinkedinIn size={20} />
              </a>
            </div>
          </div>
        </div>
        {/* FOOTER BOTTOM */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Dos and Don&apos;ts. All rights reserved.</p>
        </div>
        <p className=" mt-1 text-end text-xs opacity-20">
          Version {process.env.NEXT_PUBLIC_APP_VERSION}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
