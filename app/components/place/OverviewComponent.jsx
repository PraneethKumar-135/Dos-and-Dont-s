import React from "react";
import { FaGlobeAmericas, FaPhoneAlt } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { SiPluscodes } from "react-icons/si";

const OverviewComponent = ({
  formatted_address,
  website,
  formatted_phone_number,
  plus_code,
}) => {
  return (
    <div className="text-2xl h-1/2 w-full flex flex-col gap-3 border border-transparent">
      {formatted_address && (
        <div className="max-sm:gap-5 flex items-center justify-center w-full p-2">
          <IoLocationOutline size={20} className="w-[10%]" />
          <p style={{ fontSize: "15px" }} className="w-[90%]">
            {formatted_address}
          </p>
        </div>
      )}

      {website && (
        <div className="max-sm:gap-5 flex items-center w-full justify-center p-2">
          <FaGlobeAmericas size={20} className="w-[10%]" />
          <a
            href={website}
            target="_blank"
            rel="noreferrer"
            style={{ fontSize: "15px" }}
            className="w-[90%]"
          >
            View website
          </a>
        </div>
      )}

      {formatted_phone_number && (
        <div className="max-sm:gap-5 flex items-center w-full justify-center p-2">
          <FaPhoneAlt size={20} className="w-[10%]" />
          <p style={{ fontSize: "15px" }} className="w-[90%]">
            {" "}
            {formatted_phone_number}
          </p>
        </div>
      )}

      {plus_code?.compound_code && (
        <div className="max-sm:gap-5 flex items-center w-full justify-center p-2">
          <SiPluscodes size={20} className="w-[10%]" />
          <p style={{ fontSize: "15px" }} className="w-[90%]">
            {plus_code.compound_code}
          </p>
        </div>
      )}
    </div>
  );
};

export default OverviewComponent;
