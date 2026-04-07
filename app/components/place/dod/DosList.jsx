import VoteComponent from "./VoteComponent";
import { CircleCheck } from "lucide-react";

const DosList = ({ dos }) => {
  return (
    <section data-tab="dos">
      {dos.map((item) => (
        <section
          key={item.id}
          className="flex flex-col border-b-2 border-green-500 pt-4 md:px-4"
        >
          <div className="flex items-center space-x-3">
            <CircleCheck className="w-5 h-5 text-green-600 shrink-0" />
            <p className="text-gray-800 text-sm">{item.do}</p>
          </div>
          <VoteComponent item={item} tabChange="dosDtoList" />
        </section>
      ))}
    </section>
  );
};

export default DosList;
