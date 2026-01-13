import { useNavigate } from "react-router-dom";
import { Button } from "../../components/shared/Button";
import { useHistory } from "../../hooks/useHistory";
import { useRecipeStore } from "../../store/useRecipeStore";
import { translations } from "../../constants/translations";
import { HistoryItemCard } from "../../components/ui/HistoryItemCard";

export const HistoryList = () => {
  const { history } = useHistory();
  const navigate = useNavigate();
  const resetSelection = useRecipeStore((state) => state.resetSelection);

  const handleRestart = () => {
    resetSelection();
    navigate("/step/1");
  };

  return (
    <section className="space-y-8">
      <header className="flex justify-between items-end border-b border-slate-50 pb-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            {translations.history.title}
          </h2>
          <p className="text-slate-400 text-sm font-medium">
            {translations.history.subtitle}
          </p>
        </div>
        <Button
          variant="outline"
          onClick={handleRestart}
          className="py-2.5 px-5 text-xs font-bold uppercase"
        >
          {translations.history.actionNew}
        </Button>
      </header>

      <main>
        {history.length === 0 ? (
          <EmptyHistoryState />
        ) : (
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {history.map((item) => (
              <HistoryItemCard key={item.timestamp} item={item} />
            ))}
          </div>
        )}
      </main>
    </section>
  );
};

const EmptyHistoryState = () => (
  <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center px-6">
    <p className="text-slate-400 font-medium italic max-w-[200px]">
      {translations.history.empty}
    </p>
  </div>
);
