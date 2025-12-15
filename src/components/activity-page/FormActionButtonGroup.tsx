import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import type { FC } from "react";

interface FormActionButtonGroupProps {
  isFirst?: boolean;
  isLast?: boolean;
  onClickBack?: () => void;
  onClickSubmit?: () => void;
  onClickContinue?: () => void;
}

const FormActionButtonGroup: FC<FormActionButtonGroupProps> = ({
  isFirst,
  isLast,
  onClickBack,
  onClickContinue,
  onClickSubmit,
}) => {
  return (
    <div className="flex justify-between items-center p-2 sm:p-4">
      <Button
        onClick={onClickBack}
        disabled={isFirst}
        variant="outline"
        className="gap-2"
      >
        <ChevronLeft className="w-4 h-4" />
        Back
      </Button>

      {isLast ? (
        <Button
          onClick={onClickSubmit}
          className="gap-2 bg-blue-600 hover:bg-blue-700"
        >
          Submit
        </Button>
      ) : (
        <Button
          onClick={onClickContinue}
          className="gap-2 bg-blue-600 hover:bg-blue-700"
        >
          Continue
          <ChevronRight className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
};
export default FormActionButtonGroup;
