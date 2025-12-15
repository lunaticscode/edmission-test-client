import ActivityEditFormContainer, {
  type ActivityEditFormContainerRefProps,
} from "@/components/activity-page/ActivityEditFormContainer";
import StepNavigator from "@/components/activity-page/StepNavigator";
import { useGetActivityConsts } from "@/hooks/api/activity.api";
import type { Category, Tier } from "@/types/api-response";
import { createContext, useContext, useMemo, useRef, useState } from "react";

const DEFAULT_STEP = "2-1";

interface ActivityContextProps {
  defaultCategories: Category[];
  defaultTiers: Tier[];
  selectedStep: string;
  handleChangeSelectedStep: (step: string) => void;
}
const ActivityContext = createContext<ActivityContextProps | null>(null);
export const useActivityContext = () => {
  const context = useContext(ActivityContext);
  if (!context) {
    throw new Error("Invalid context scope :: Activity");
  }
  return context;
};

const ActivityPage = () => {
  const [selectedStep, setSelectedStep] = useState<string>(DEFAULT_STEP);
  const { consts } = useGetActivityConsts();
  const formRef = useRef<ActivityEditFormContainerRefProps>(null);

  const handleChangeSelectedStep = async (step: string) => {
    if (step === selectedStep) return;
    await formRef.current?.update();
    setSelectedStep(step);
  };

  const contextValue: ActivityContextProps = useMemo(
    () => ({
      selectedStep,
      handleChangeSelectedStep,
      defaultCategories: consts?.categories ?? [],
      defaultTiers: consts?.tiers ?? [],
    }),
    [selectedStep, consts?.categories, consts?.tiers]
  );

  return (
    <ActivityContext.Provider value={contextValue}>
      <div className="sm:grid grid-cols-[200px_calc(100%-200px)]">
        <StepNavigator />
        <ActivityEditFormContainer ref={formRef} />
      </div>
    </ActivityContext.Provider>
  );
};
export default ActivityPage;
