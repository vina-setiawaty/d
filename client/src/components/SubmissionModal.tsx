import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { InsertQuote } from "@shared/schema";

interface SubmissionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (quote: InsertQuote) => void;
}

export default function SubmissionModal({ open, onClose, onSubmit }: SubmissionModalProps) {
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const maxChars = 280;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const lowerText = text.trim().toLowerCase();
    const type: "definition" | "moment" = 
      lowerText.includes("people die when") || 
      lowerText.includes("die when") ||
      lowerText.includes("truly die")
        ? "moment" 
        : "definition";

    onSubmit({
      text: text.trim(),
      author: author.trim() || undefined,
      type,
      source: "User Submission",
    });

    setText("");
    setAuthor("");
    onClose();
  };

  const handleCancel = () => {
    setText("");
    setAuthor("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleCancel}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif">Share Your Reflection</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Share your perspective on death or your thoughts on when you believe people truly die. 
              You might begin with "Death is..." to express what death means to you, or "I think people die when..." 
              to share your view on the moment of passing.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quote-text" className="text-sm font-medium">
              Your reflection
            </Label>
            <Textarea
              id="quote-text"
              placeholder="Death is... or I think people die when..."
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, maxChars))}
              rows={5}
              className="resize-none font-serif"
              data-testid="textarea-quote"
              required
            />
            <div className="flex justify-end">
              <span className="text-xs text-muted-foreground">
                {text.length}/{maxChars}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="author" className="text-sm font-medium">
              Your name <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Input
              id="author"
              placeholder="Anonymous"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              data-testid="input-author"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="flex-1"
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!text.trim()}
              className="flex-1"
              data-testid="button-submit"
            >
              Add to Sky
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
