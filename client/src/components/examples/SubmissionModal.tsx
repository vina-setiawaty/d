import { useState } from "react";
import SubmissionModal from "../SubmissionModal";
import { Button } from "@/components/ui/button";

export default function SubmissionModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Submission Modal</Button>
      <SubmissionModal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={(quote) => {
          console.log("Submitted quote:", quote);
        }}
      />
    </div>
  );
}
