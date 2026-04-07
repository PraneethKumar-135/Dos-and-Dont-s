import { Globe, CheckCircle, XCircle } from "lucide-react";

export const features = [
  {
    icon: <CheckCircle className="w-8 h-8 text-green-500" />,
    title: "Essential Dos",
    description:
      "Learn what you should do to respect local customs and make the most of your visit",
  },
  {
    icon: <XCircle className="w-8 h-8 text-red-500" />,
    title: "Important Don'ts",
    description:
      "Avoid cultural mistakes and situations that could get you into trouble",
  },
  {
    icon: <Globe className="w-8 h-8 text-blue-500" />,
    title: "Local Insights",
    description: "Get insider knowledge from locals and experienced travelers",
  },
];
