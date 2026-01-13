import { translations } from "../../constants/translations";
import { Button } from "../shared/Button";
import { Chip } from "../shared/Chip";

interface RecipeCardProps {
  title: string;
  image: string;
  category: string;
  area: string;
  link?: string;
  onLike: () => void;
  onDislike: () => void;
}

export const RecipeCard = ({
  title,
  image,
  category,
  area,
  link,
  onLike,
  onDislike,
}: RecipeCardProps) => {
  return (
    <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-100 group">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Chip label={category} variant="white" />
          <Chip label={area} variant="indigo" />
        </div>
      </div>
      {link && (
        <p className="text-center text-slate-500 mt-4">
          <a href={link} target="_blank" className="hover:underline">
            {translations.ui.viewRecipe}
          </a>
        </p>
      )}
      <div className="p-8 space-y-6">
        <h3 className="text-2xl font-bold text-slate-800 leading-tight italic">
          {title}
        </h3>

        <div className="flex gap-4">
          <Button onClick={onDislike} variant="dislike" className="flex-1 py-4">
            {translations.ui.dislike}
          </Button>
          <Button onClick={onLike} variant="like" className="flex-1 py-4">
            {translations.ui.like}
          </Button>
        </div>
      </div>
    </div>
  );
};
