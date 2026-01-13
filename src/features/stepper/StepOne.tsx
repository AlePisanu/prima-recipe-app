import { useNavigate } from "react-router-dom";
import { useRecipeStore } from "../../store/useRecipeStore";
import { Select } from "../../components/shared/Select";
import { Button } from "../../components/shared/Button";
import { Stepper } from "../../components/ui/Stepper";
import { translations } from "../../constants/translations";
import { useAreaSelection } from "./hook/useAreaSelection";
import { useCallback } from "react";
import { StepHeader } from "../../components/ui/StepHeader";

export const StepOne = () => {
  const navigate = useNavigate();
  const { selection, setArea } = useRecipeStore();
  const { areas, isLoading, error } = useAreaSelection();

  const isNextDisabled = !selection?.area || isLoading;

  const handleSelectChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setArea(e.target.value);
    },
    [setArea]
  );

  const handleNext = () => {
    navigate("/step/2");
  };

  return (
    <section>
      <Stepper currentStep={1} />

      <StepHeader
        title={translations.stepOne.title}
        subTitle={translations.stepOne.subtitle}
      />

      <div className="space-y-8">
        <Select
          label={translations.stepOne.label}
          options={areas}
          value={selection.area || ""}
          onChange={handleSelectChange}
          disabled={isLoading}
          error={error || undefined}
          aria-required="true"
          aria-describedby="area-select-help"
        />

        <footer className="flex gap-4 pt-4 border-t border-slate-100">
          <Button
            onClick={handleNext}
            disabled={isNextDisabled}
            className="w-full py-4 shadow-lg shadow-indigo-100"
            aria-label="Go to next step"
          >
            {translations.stepOne.next}
          </Button>
        </footer>
      </div>
    </section>
  );
};
