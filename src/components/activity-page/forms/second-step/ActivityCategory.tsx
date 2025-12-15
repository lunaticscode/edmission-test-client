import { Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Category } from "@/types/api-response";
import type { FC } from "react";
import FormWrapper from "../FormWrapper";
import { useActivityEditFormContext } from "../../ActivityEditFormContainer";

interface ActivityCategoryProps {
  defaultCategories: Category[];
}

const ActivityCategory: FC<ActivityCategoryProps> = ({ defaultCategories }) => {
  const { category, handleChangeFormValues } = useActivityEditFormContext();

  const handleChangeCategory = (selectedTier: string) => {
    handleChangeFormValues("category", selectedTier);
  };
  return (
    <FormWrapper>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-foreground">Step 2-2</h1>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="space-y-6">
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6 text-green-500" />
            <h2 className="text-lg font-semibold text-foreground">
              Activity Category
            </h2>
          </div>

          <div className="space-y-4">
            <p className="text-foreground">
              Select the category that best describes your activity
            </p>

            <Select value={category} onValueChange={handleChangeCategory}>
              <SelectTrigger className="w-full bg-muted/50 border-border">
                <SelectValue placeholder="Choose an activity type" />
              </SelectTrigger>
              <SelectContent>
                {defaultCategories.map((c, index) => (
                  <SelectItem value={c} key={`select-option-${index}`}>
                    {c}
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

export default ActivityCategory;
