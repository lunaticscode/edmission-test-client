import { CircleDot } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import FormWrapper from "../FormWrapper";
import { useMemo, type ChangeEvent } from "react";
import { cn } from "@/lib/utils";
import { useActivityEditFormContext } from "../../ActivityEditFormContainer";

const MAX_LENGTH = 50;

const ActivityName = () => {
  const { name = "", handleChangeFormValues } = useActivityEditFormContext();

  const remainingChars = useMemo(
    () => Math.max(0, MAX_LENGTH - name.length),
    [name?.length]
  );

  const handleChangeName = (e: ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    const isMaxLength = value.length > MAX_LENGTH;
    if (!isMaxLength) {
      handleChangeFormValues("name", value);
    }
  };
  return (
    <FormWrapper>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-foreground">Step 2-1</h1>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="space-y-6">
          <div className="flex items-center gap-3">
            <CircleDot className="w-6 h-6 text-blue-500" />
            <h2 className="text-lg font-semibold text-foreground">
              Activity Name
            </h2>
          </div>

          <div className="space-y-4">
            <p className="text-foreground">
              What is the name of your activity?
            </p>

            <Input
              placeholder="e.g., National Honor Society, Varsity Soccer, Student Council"
              className="bg-muted/50 border-border"
              onChange={handleChangeName}
              value={name}
              maxLength={MAX_LENGTH}
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span className={cn(remainingChars < 10 ? "text-red-500" : "")}>
                {remainingChars > 0
                  ? `${remainingChars} more chars for minimum`
                  : "Minimum reached!"}
              </span>
              <span>{name.length}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </FormWrapper>
  );
};

export default ActivityName;
