import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useRecipeStore } from "../../store/useRecipeStore";
import { useHistory } from "../../hooks/useHistory";
import { Button } from "../../components/shared/Button";
import { RecipeCard } from "../../components/ui/RecipeCard";
import { translations } from "../../constants/translations";
import { useRecommendation } from "./hook/useReccomendation";
import { Loader } from "../../components/shared/Loader";

export const Recommendation = () => {
  const navigate = useNavigate();
  const { selection, resetSelection } = useRecipeStore();
  const { addToHistory } = useHistory();

  const {
    mealsList,
    currentMeal,
    isLoading,
    error,
    nextMatch,
    isPerfectMatch,
  } = useRecommendation(selection.area, selection.ingredient);

  useEffect(() => {
    if (!selection.area || !selection.ingredient) {
      navigate("/step/1");
    }
  }, [selection, navigate]);

  const handleFeedback = (feedback: "like" | "dislike") => {
    if (!currentMeal) return;

    addToHistory({
      recipe: {
        id: currentMeal.id,
        title: currentMeal.title,
        image: currentMeal.image,
        url: currentMeal.sourceUrl || currentMeal.youtubeUrl || ''
      },
      feedback,
      inputs: {
        area: selection.area,
        ingredient: selection.ingredient,
      },
    });

    navigate("/history");
  };

  const handleRestart = () => {
    resetSelection();
    navigate("/step/1");
  };

  return (
    <section className="space-y-8 animate-in fade-in duration-700">

      <header className="text-center space-y-2">
        <h2 className="text-3xl font-black text-slate-900">
          {translations.recommendation.title}
        </h2>
        <p className="text-slate-500">
          {translations.recommendation.subtitle(
            selection.area,
            selection.ingredient
          )}
        </p>
      </header>

      {isLoading ? (
        <Loader />
      ) : error || !currentMeal ? (
        <div className="text-center py-20 space-y-4 flex flex-col">
          <p className="text-red-500 mb-6 font-medium">
            {error || translations.recommendation.errors.noResults}
          </p>
          <Button onClick={handleRestart}>
            {translations.recommendation.restart}
          </Button>
        </div>
      ) : (
        <RecipeCard
          key={`${selection.area}-${selection.ingredient}`}
          title={currentMeal.title}
          image={currentMeal.image}
          area={selection.area}
          link={
            currentMeal.sourceUrl || currentMeal.youtubeUrl
          }
          category={
            isPerfectMatch
              ? translations.recommendation.categoryPerfect
              : translations.recommendation.categoryRecommended
          }
          onLike={() => handleFeedback("like")}
          onDislike={() => handleFeedback("dislike")}
        />
      )}

      <footer className="flex flex-col gap-3">
        {mealsList.length > 1 && (
          <Button variant="outline" onClick={nextMatch} className="w-full py-4">
            {translations.recommendation.shuffle}
          </Button>
        )}
        <Button variant="underline" onClick={handleRestart} className="mx-auto">
          {translations.recommendation.restart}
        </Button>
      </footer>
    </section>
  );
};
