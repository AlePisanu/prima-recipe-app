import { translations } from "../../constants/translations";

interface LoaderProps {
  content?: string;
}

export const Loader = ({ content = translations.ui.loadingState }: LoaderProps) => (
  <div className="flex flex-col items-center justify-center py-20">
    <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4" />
    <p className="text-slate-500 animate-pulse">
      {content}
    </p>
  </div>
);
