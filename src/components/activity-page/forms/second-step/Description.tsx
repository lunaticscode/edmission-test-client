import { useMemo, type ChangeEvent } from "react";
import { Leaf } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import FormWrapper from "../FormWrapper";
import { cn } from "@/lib/utils";
import { useActivityEditFormContext } from "../../ActivityEditFormContainer";

const MAX_LENGTH = 150;

const Description = () => {
  const { description, handleChangeFormValues } = useActivityEditFormContext();

  const remainingChars = useMemo(
    () => Math.max(0, MAX_LENGTH - description.length),
    [description.length]
  );

  const handleChangeTextarea = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const {
      target: { value },
    } = e;
    const isMaxLength = value.length > MAX_LENGTH;
    if (!isMaxLength) {
      handleChangeFormValues("description", value);
    }
  };

  return (
    <FormWrapper>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-foreground">Step 2-3</h1>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="space-y-6">
          <div className="flex items-center gap-3">
            <Leaf className="w-6 h-6 text-orange-500" />
            <h2 className="text-lg font-semibold text-foreground">
              Description
            </h2>
          </div>

          <div className="space-y-4">
            <p className="text-foreground">
              <span className="font-semibold">
                Describe the main tasks you did in this activity. More details
                the better!
              </span>
            </p>

            <Textarea
              value={description}
              onChange={handleChangeTextarea}
              placeholder="What specific tasks did you perform? Include concrete actions, numbers, and outcomes. Example: 'Led weekly training sessions for 30 members, organized fundraising events that raised $2,000, coordinated with local businesses to secure sponsorships...'"
              className="bg-muted/50 border-border min-h-32 resize-y"
            />

            <div className="flex justify-between text-sm text-muted-foreground">
              <span className={cn(remainingChars < 50 ? "text-red-500" : "")}>
                {remainingChars > 0
                  ? `${remainingChars} more chars for minimum`
                  : "Minimum reached!"}
              </span>
              <span>{description.length}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </FormWrapper>
  );
};

export default Description;
