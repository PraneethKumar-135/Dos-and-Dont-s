import Image from "next/image";
import { useRouter } from "next/navigation";

import NavLinks from "./NavLinks";
import SearchInputBox from "../SearchBox";
import SignUpPage from "../sign/SignUpPage";
import Link from "next/link";

const DesktopHeader = ({ pathPlace }) => {
  const router = useRouter();

  const onNavClick = (item) => {
    router.push(`/${item}`);
  };

  return (
    <div
      className={`hidden lg:flex items-center ${
        pathPlace ? "justify-evenly" : "justify-around"
      } h-[10vh]`}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 cursor-pointer">
        <Image
          src="/assets/DND.png"
          alt="DOD"
          width={50}
          height={50}
          className="logo_dod"
          priority
        />
        <div>
          <p className="text-lg font-bold text-blue-600">Dos and Don&apos;ts</p>
          <p className="text-[11px] hidden sm:block font-semibold">
            Do it the right way!
          </p>
        </div>
      </Link>

      {/* Search */}
      {pathPlace && <SearchInputBox />}

      {/* Nav */}
      <div className="flex items-center">
        <NavLinks onNavClick={onNavClick} />
        <SignUpPage />
      </div>
    </div>
  );
};

export default DesktopHeader;
