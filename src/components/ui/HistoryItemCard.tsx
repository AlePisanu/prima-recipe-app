import { translations } from "../../constants/translations";
import { formattedDate } from "../../lib/utils";
import type { HistoryItem } from "../../types/history";
import { Chip } from "../shared/Chip";

interface HistoryItemCardProps {
  item: HistoryItem;
}

export const HistoryItemCard = ({ item }: HistoryItemCardProps) => {
  const isLike = item.feedback === "like";

  const date = formattedDate(item.timestamp);

  return (
    <a
      href={item.recipe.url}
      target="_blank"
      className="group flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300"
    >
      <div className="relative">
        <img
          src={item.recipe.image}
          alt={item.recipe.title}
          className="w-16 h-16 rounded-xl object-cover shadow-inner"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-slate-800 truncate group-hover:text-indigo-600 transition-colors">
          {item.recipe.title}
        </h4>
        <div className="flex flex-col">
          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">
            {item.inputs.area} - {item.inputs.ingredient}
          </p>
          <span className="text-[12px] text-slate-300 italic">{date}</span>
        </div>
      </div>
      <Chip
        label={
          isLike
            ? translations.history.badges.like
            : translations.history.badges.dislike
        }
        variant={isLike ? "green" : "red"}
      />
    </a>
  );
};
