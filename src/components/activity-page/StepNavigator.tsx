import { ACTIVITY_BUILDER_STEPS } from "@/consts/activity";
import { cn } from "@/lib/utils";
import { useActivityContext } from "@/pages/ActivityPage";

const StepNavigator = () => {
  const { handleChangeSelectedStep } = useActivityContext();
  return (
    <div className="text-white relative h-[100px] overflow-auto bg-slate-800 sm:w-[200px] sm:h-[calc(100dvh-60px)] sm:relative">
      <div
        className={cn(
          "w-full font-bold bg-slate-800 fixed text-white p-2 text-sm",
          "sm:relative sm:fixed sm:w-[200px]"
        )}
      >
        Activity Builder
      </div>
      <div className="p-2 pt-[40px]">
        <div>
          <div className="mb-2">
            <div className="text-sm text-gray-600">Step 2</div>
            <div>Build Manually</div>
            <div className="text-sm text-gray-400">Build one-by-one.</div>
          </div>
          {ACTIVITY_BUILDER_STEPS.TWO.map(({ step, title, desc }, index) => (
            <div
              onClick={() => handleChangeSelectedStep(step)}
              className={"text-xs px-2 py-2.5"}
              key={`${step}-${index}`}
            >
              <div className="text-gray-600">{step}</div>
              <div className="text-sm">{title}</div>
              <div className="text-gray-400">{desc}</div>
            </div>
          ))}
        </div>
        <div>
          <div className="mb-2 mt-4">
            <div className="text-sm text-gray-600">Step 3</div>
            <div>Review & Reorder</div>
            <div className="text-sm text-gray-400">Determine your list.</div>
          </div>
          {ACTIVITY_BUILDER_STEPS.THREE.map(({ step, title, desc }, index) => (
            <div
              onClick={() => handleChangeSelectedStep(step)}
              className={"text-xs p-1.5"}
              key={`${step}-${index}`}
            >
              <div className="text-gray-600">{step}</div>
              <div className="text-sm">{title}</div>
              <div className="text-gray-400">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default StepNavigator;
