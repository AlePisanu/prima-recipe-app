interface StepperProps {
  currentStep: number;
  totalSteps?: number;
}

export const Stepper = ({ currentStep, totalSteps = 2 }: StepperProps) => {
  return (
    <div className="flex items-center justify-center gap-3 mb-6">
      {Array.from({ length: totalSteps }).map((_, index) => {
        const stepNumber = index + 1;
        const isActive = currentStep >= stepNumber;

        return (
          <div
            key={stepNumber}
            className={`h-2 rounded-full ${isActive
                ? "w-12 bg-blue-600"
                : "w-6 bg-slate-200"
              }`}
          />
        );
      })}
    </div>
  );
};
