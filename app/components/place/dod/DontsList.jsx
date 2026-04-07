import VoteComponent from "./VoteComponent";
import { CircleX } from "lucide-react";

const DontList = ({ donts }) => {
  return (
    <section data-tab="donts">
      {donts.map((item) => (
        <section
          key={item.id}
          className="flex flex-col border-b-2 border-red-300 pt-4 md:px-4"
        >
          <div className="flex items-center space-x-3">
            <CircleX className="w-5 h-5 text-red-600 shrink-0" />
            <p className="text-gray-800 text-sm">{item.dont}</p>
          </div>
          <VoteComponent item={item} tabChange="dontsDtoList" />
        </section>
      ))}
    </section>
  );
};

export default DontList;
