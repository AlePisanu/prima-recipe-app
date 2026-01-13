interface StepHeaderProps {
  title: string;
  subTitle: string;
}

export const StepHeader = ({ title, subTitle }: StepHeaderProps) => (
  <header className="space-y-2">
    <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
      {title}
    </h2>
    <p className="text-slate-500 text-sm leading-relaxed">{subTitle}</p>
  </header>
);
