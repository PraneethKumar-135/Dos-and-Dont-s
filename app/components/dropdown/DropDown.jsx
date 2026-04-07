import { IoMdInformationCircle } from "react-icons/io";
import { LuLogOut } from "react-icons/lu";
import { RxCross1 } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { clearUser } from "../../redux/slice/authSlice";
import { postUserLogout } from "../../services/internal/authservice";
import Cookies from "js-cookie";

const DropDown = ({ onClose }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const user = useSelector((state) => state.authSlice.user);

  const handleSignOut = async () => {
    try {
      const refreshToken = Cookies.get("refresh_token");
      const response = await postUserLogout(refreshToken);
      if (response) {
        dispatch(clearUser());
        window.location.reload();
      }
    } catch (error) {
      console.error("Logout failed:", error);
      window.location.reload();
    }
    if (onClose) onClose();
  };

  const handleAccountInfo = () => {
    router.push("/user/account-info");
    if (onClose) onClose();
  };

  return (
    <div
      className="absolute right-0 mt-5 w-72 bg-white p-6 shadow-2xl z-50 py-5 rounded-lg top-10
                 max-md:fixed max-md:top-0 max-md:left-0 max-md:w-full max-md:h-full max-md:mt-0 max-md:flex max-md:flex-col"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Pointer (only for desktop view) */}
      <div className="hidden md:block absolute -top-2 right-2 w-4 h-4 z-40 bg-white rotate-45"></div>

      {/* Close button only on mobile */}
      <aside className="flex justify-end mb-6 md:hidden ">
        <button
          onClick={onClose}
          className="text-gray-600 hover:text-black text-2xl"
        >
          <RxCross1 />
        </button>
      </aside>

      {/* User Info */}
      <section className="pb-4 space-y-1 max-w-full">
        <p className="font-normal text-lg text-blue-500">
          {user?.FullName || "User Name"}
        </p>
        <p className="text-sm text-blue-500 overflow-x-hidden">
          {user?.email || "User Email"}
        </p>
      </section>

      <section className="flex-1 overflow-y-auto">
        {/* Account info */}
        <div
          onClick={handleAccountInfo}
          className="flex items-center gap-5 w-full px-3 py-2 text-base mb-3 hover:bg-gray-100 text-blue-500 max-md:border-0 cursor-pointer border border-blue-500 rounded-full"
        >
          <IoMdInformationCircle className="text-blue-500" size={18} />
          <span>Account info</span>
        </div>
      </section>

      {/* Sign Out fixed at bottom */}
      <section className="max-md:static mt-0 md:mt-1 max-md:text-center">
        <button
          onClick={handleSignOut}
          className="flex items-center justify-end gap-2 w-full px-4 max-md:py-3 py-2 text-left text-base max-md:mb-3 max-md:hover:bg-gray-100 max-md:justify-center max-md:border max-md:border-black max-md:rounded-full hover:underline"
        >
          <span>Sign Out</span>
          <LuLogOut className="text-xl font-black" />
        </button>
      </section>
    </div>
  );
};

export default DropDown;
