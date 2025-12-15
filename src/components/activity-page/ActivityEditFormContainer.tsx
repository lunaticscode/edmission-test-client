import { useActivityContext } from "@/pages/ActivityPage";
import ActivityName from "./forms/second-step/ActivityName";
import ActivityTier from "./forms/second-step/ActivityTier";
import ActivityCategory from "./forms/second-step/ActivityCategory";
import Description from "./forms/second-step/Description";
import HoursPerWeek from "./forms/second-step/HoursPerWeek";
import LeadershipPosition from "./forms/second-step/LeadershipPosition";
import { cn } from "@/lib/utils";
import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import type { Tier } from "@/types/api-response";
import type { ActivityFormValues } from "@/types/ui";
import {
  useGetActivity,
  useSubmitActivityFormValues,
  useUpdateUncompletedActivity,
} from "@/hooks/api/activity.api";
import FormActionButtonGroup from "./FormActionButtonGroup";
import ActivityLoading from "./ActivityLoading";
import { ACTIVITY_STEPS } from "@/consts/activity";
import ReviewAndReorder from "./forms/third-step/ReviewAndReorder";

const getCalculatedScore = (
  defaultTiers: Tier[],
  selectedTier: string,
  isLeadership: boolean,
  hours: number
) => {
  let score = 0;
  score = defaultTiers.find((tier) => tier.label === selectedTier)?.score ?? 0;
  if (isLeadership) {
    score = score + 2;
  }
  if (hours > 10) {
    score = score + 1;
  }
  return score;
};

type ActivityFormKeys = Exclude<keyof ActivityFormValues, "impactScore">;

const DEFAULT_FORM_VALUES: ActivityFormValues = {
  name: "",
  category: "",
  tier: "",
  description: "",
  hoursPerWeek: 0,
  isLeadership: false,
  impactScore: 0,
};

interface ActivityEditFormContextProps extends ActivityFormValues {
  handleChangeFormValues: (
    key: ActivityFormKeys,
    value: string | number | boolean
  ) => void;
}
const ActivityEditFormContext =
  createContext<ActivityEditFormContextProps | null>(null);

export const useActivityEditFormContext = () => {
  const context = useContext(ActivityEditFormContext);
  if (!context) {
    throw new Error("Invalid context scope :: ActivityFormContext");
  }
  return context;
};

interface ActivityEditFormContainerProps {
  defaultFormValues?: ActivityFormValues;
}

export interface ActivityEditFormContainerRefProps {
  submit: () => Promise<void>;
  update: () => Promise<void>;
}
const ActivityEditFormContainer = forwardRef<
  ActivityEditFormContainerRefProps,
  ActivityEditFormContainerProps
>(({ defaultFormValues }, ref) => {
  const { handleUpdate, loading: updateLoading } =
    useUpdateUncompletedActivity();
  const { handleSubmit, loading: submitLoading } =
    useSubmitActivityFormValues();

  const {
    defaultCategories,
    defaultTiers,
    selectedStep,
    handleChangeSelectedStep,
  } = useActivityContext();

  const { activity, loading: getLoading } = useGetActivity();

  const [formValues, setFormValues] = useState<ActivityFormValues>(
    defaultFormValues ?? DEFAULT_FORM_VALUES
  );

  useEffect(() => {
    if (activity) {
      setFormValues(activity);
    }
  }, [activity]);

  const isLoading = useMemo(
    () => updateLoading || submitLoading || getLoading,
    [updateLoading, submitLoading, getLoading]
  );

  const impactScore = useMemo(
    () =>
      getCalculatedScore(
        defaultTiers,
        formValues.tier,
        formValues.isLeadership ?? false,
        formValues.hoursPerWeek ?? 0
      ),
    [
      defaultTiers,
      formValues.tier,
      formValues.isLeadership,
      formValues.hoursPerWeek,
    ]
  );

  useEffect(() => {
    console.log({ impactScore });
  }, [impactScore]);

  const handleChangeFormValues = (
    key: ActivityFormKeys,
    value: string | number | boolean
  ) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  };

  const [isFirstStep, isLastStep] = useMemo(
    () => [selectedStep === "2-1", selectedStep === "3-1"],
    [selectedStep]
  );

  const currentStepIndex = useMemo(
    () => ACTIVITY_STEPS.find(({ step }) => step === selectedStep)?.index ?? 0,
    [selectedStep]
  );

  const submit = async () => {
    await handleSubmit(formValues);
  };

  const update = async () => {
    await handleUpdate(formValues);
  };

  const handleClickBack = async () => {
    if (isFirstStep) return;

    const prevStepIndex = Math.max(0, currentStepIndex - 1);
    const prevStep =
      ACTIVITY_STEPS.find(({ index }) => prevStepIndex === index)?.step ??
      "2-1";
    // await handleUpdate(formValues);
    handleChangeSelectedStep(prevStep);
  };

  const handleClickSubmit = async () => {
    await handleSubmit(formValues);
  };

  const handleClickContinue = async () => {
    const nextStepIndex = Math.min(ACTIVITY_STEPS.length, currentStepIndex + 1);
    const nextStep =
      ACTIVITY_STEPS.find(({ index }) => nextStepIndex === index)?.step ??
      "3-1";
    // await handleUpdate(formValues);
    handleChangeSelectedStep(nextStep);
  };

  useImperativeHandle(ref, () => ({
    submit,
    update,
  }));

  const contextValue: ActivityEditFormContextProps = useMemo(
    () => ({
      ...formValues,
      handleChangeFormValues,
    }),
    [formValues, activity]
  );

  return (
    <ActivityEditFormContext.Provider value={contextValue}>
      {isLoading && <ActivityLoading />}
      <div
        className={cn(
          "overflow-auto h-[calc(100dvh-160px)]",
          "sm:h-[calc(100dvh-60px)]"
        )}
      >
        {selectedStep === "2-1" && <ActivityName />}
        {selectedStep === "2-2" && (
          <ActivityCategory defaultCategories={defaultCategories} />
        )}
        {selectedStep === "2-3" && <Description />}
        {selectedStep === "2-4" && <ActivityTier defaultTiers={defaultTiers} />}
        {selectedStep === "2-5" && <HoursPerWeek />}
        {selectedStep === "2-6" && <LeadershipPosition />}
        {selectedStep === "3-1" && <ReviewAndReorder />}
        <FormActionButtonGroup
          isFirst={isFirstStep}
          isLast={isLastStep}
          onClickBack={handleClickBack}
          onClickSubmit={handleClickSubmit}
          onClickContinue={handleClickContinue}
        />
      </div>
    </ActivityEditFormContext.Provider>
  );
});

// const ActivityEditFormContainer = () => {
//   defaultFormValues
// } => {

// };
export default ActivityEditFormContainer;
