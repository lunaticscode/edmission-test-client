import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { CircleDot } from "lucide-react";
import FormWrapper from "../FormWrapper";
import { useActivityEditFormContext } from "../../ActivityEditFormContainer";

const LeadershipPosition = () => {
  const { handleChangeFormValues, isLeadership } = useActivityEditFormContext();
  const handleChangeChecked = (checked: boolean) => {
    handleChangeFormValues("isLeadership", checked);
  };

  return (
    <FormWrapper>
      {/* Header Section */}
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-foreground">Step 2-6</h1>
      </div>

      {/* Main Card */}
      <Card className="bg-card border-border">
        <CardContent className="space-y-6">
          {/* Section Header */}
          <div className="flex items-center gap-3">
            <CircleDot className="w-6 h-6 text-blue-500" />
            <h2 className="text-lg font-semibold text-foreground">
              Leadership Position
            </h2>
          </div>

          {/* Question */}
          <div className="flex items-center gap-x-2">
            <Checkbox
              onCheckedChange={handleChangeChecked}
              checked={isLeadership}
              id="leadershipPosition"
            />
            <Label htmlFor="leadershipPosition">Leadership Position</Label>
          </div>
        </CardContent>
      </Card>
    </FormWrapper>
  );
};
export default LeadershipPosition;
