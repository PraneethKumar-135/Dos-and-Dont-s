import { CircleAlert } from "lucide-react";

const OopsComponent = ({ text }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <div>
        <CircleAlert size={30} strokeWidth={2} className="text-gray-400" />
      </div>
      <div className="text-gray-400">{text}</div>
    </div>
  );
};

export default OopsComponent;
