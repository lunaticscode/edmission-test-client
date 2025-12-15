import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";
import FormWrapper from "../FormWrapper";

const ReviewAndReorder = () => {
  return (
    <FormWrapper>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-foreground">Step 3-1</h1>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="space-y-6">
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6 text-green-500" />
            <h2 className="text-lg font-semibold text-foreground">Review</h2>
          </div>

          <div className="space-y-4">
            <p className="text-foreground">Click submit.</p>
          </div>
        </CardContent>
      </Card>
    </FormWrapper>
  );
};

export default ReviewAndReorder;
