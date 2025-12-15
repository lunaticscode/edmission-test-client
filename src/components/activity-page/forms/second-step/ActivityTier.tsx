import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Tier } from "@/types/api-response";

import { CircleDot } from "lucide-react";
import type { FC } from "react";
import FormWrapper from "../FormWrapper";
import { useActivityEditFormContext } from "../../ActivityEditFormContainer";

interface ActivityTierProps {
  defaultTiers: Tier[];
}

const ActivityTier: FC<ActivityTierProps> = ({ defaultTiers }) => {
  const { tier, handleChangeFormValues } = useActivityEditFormContext();
  const handleChangeTier = (selectedTier: string) => {
    handleChangeFormValues("tier", selectedTier);
  };
  return (
    <FormWrapper>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-foreground">Step 2-4</h1>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="space-y-6">
          <div className="flex items-center gap-3">
            <CircleDot className="w-6 h-6 text-blue-500" />
            <h2 className="text-lg font-semibold text-foreground">
              Activity Tier
            </h2>
          </div>

          <div className="space-y-4">
            <p className="text-foreground">
              What is the name of your activity?
            </p>

            <Select value={tier} onValueChange={handleChangeTier}>
              <SelectTrigger className="w-full bg-muted/50 border-border">
                <SelectValue placeholder="Choose an activity type" />
              </SelectTrigger>
              <SelectContent>
                {defaultTiers.map((c, index) => (
                  <SelectItem value={c.label} key={`select-option-${index}`}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </FormWrapper>
  );
};
export default ActivityTier;
