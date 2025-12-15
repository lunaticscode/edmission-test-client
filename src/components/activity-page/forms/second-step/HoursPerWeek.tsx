import { TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import FormWrapper from "../FormWrapper";
import type { ChangeEvent } from "react";
import { useActivityEditFormContext } from "../../ActivityEditFormContainer";

const HOURS_PER_WEEK_MAX = 40;
const HOURS_PER_WEEK_MIN = 0;

const HoursPerWeek = () => {
  const { hoursPerWeek, handleChangeFormValues } = useActivityEditFormContext();
  const handleChangeRange = (e: ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    handleChangeFormValues("hoursPerWeek", Number(value));
  };

  return (
    <FormWrapper>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-foreground">Step 2-5</h1>
      </div>

      <Card className="bg-card border-border">
        <CardContent>
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-green-500" />
            <h2 className="text-lg font-semibold text-foreground">
              Hours per Week
            </h2>
          </div>

          <div>
            <Input
              type={"range"}
              value={hoursPerWeek}
              min={HOURS_PER_WEEK_MIN}
              max={HOURS_PER_WEEK_MAX}
              onChange={handleChangeRange}
              className="bg-muted/50 border-border resize-y"
            />
            <div>{hoursPerWeek}</div>
          </div>
        </CardContent>
      </Card>
    </FormWrapper>
  );
};

export default HoursPerWeek;
