import { useNavigate } from "react-router-dom";
import { useRecipeStore } from "../../store/useRecipeStore";
import { Button } from "../../components/shared/Button";
import { Stepper } from "../../components/ui/Stepper";
import { translations } from "../../constants/translations";
import { useIngredientSearch } from "./hook/useIngredientSearch";
import { StepHeader } from "../../components/ui/StepHeader";
import { Autocomplete } from "../../components/shared/Autocomplete";
import { useEffect } from "react";

export const StepTwo = () => {
  const navigate = useNavigate();
  const selection = useRecipeStore((state) => state.selection);

  const { searchTerm, setSearchTerm, filteredIngredients, isLoading, error } =
    useIngredientSearch(selection.ingredient);

  const isSubmitDisabled = searchTerm.length < 2 || isLoading;

  useEffect(() => {
    if (!selection.area) {
      navigate("/step/1");
    }
  }, [selection, navigate]);

  const handleNext = () => {
    navigate("/recommendation");
  };

  const handleBack = () => {
    navigate("/step/1");
  };

  return (
    <section>
      <Stepper currentStep={2} />

      <StepHeader
        title={translations.stepTwo.title}
        subTitle={translations.stepTwo.subtitle}
      />

      <div className="space-y-8">
        <Autocomplete
          label={translations.stepTwo.inputLabel}
          placeholder={translations.stepTwo.inputPlaceholder}
          value={searchTerm}
          onChange={setSearchTerm}
          suggestions={filteredIngredients}
          isLoading={isLoading}
          error={error || undefined}
        />

        <footer className="flex gap-4 pt-4 border-t border-slate-100">
          <Button
            variant="outline"
            onClick={handleBack}
            className="flex-1 py-4 shadow-lg shadow-indigo-100"
          >
            {translations.stepTwo.back}
          </Button>
          <Button
            disabled={isSubmitDisabled}
            onClick={handleNext}
            className="flex-1 py-4 shadow-lg shadow-indigo-100"
          >
            {translations.stepTwo.submit}
          </Button>
        </footer>
      </div>
    </section>
  );
};
