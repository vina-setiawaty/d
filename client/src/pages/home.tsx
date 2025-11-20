import { useState, useMemo } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import Starfield from "@/components/Starfield";
import DoodleFigure from "@/components/DoodleFigure";
import SubmissionModal from "@/components/SubmissionModal";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Quote, InsertQuote } from "@shared/schema";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const { toast } = useToast();

  // Fetch quotes from the backend
  const { data: allQuotes = [], isLoading } = useQuery<Quote[]>({
    queryKey: ["/api/quotes"],
  });

  const createQuoteMutation = useMutation({
    mutationFn: async (newQuote: InsertQuote) => {
      return apiRequest<Quote>("/api/quotes", {
        method: "POST",
        body: JSON.stringify(newQuote),
        headers: {
          "Content-Type": "application/json",
        },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/quotes"] });
      setRefreshKey(prev => prev + 1);
      toast({
        title: "Reflection added",
        description: "Your reflection has been added to the sky",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add your reflection. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Randomly select 30 quotes to display
  const displayedQuotes = useMemo(() => {
    if (allQuotes.length === 0) return [];
    const shuffled = [...allQuotes].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(30, allQuotes.length));
  }, [allQuotes, refreshKey]);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
    toast({
      title: "Stars refreshed",
      description: "Discover new perspectives on mortality",
    });
  };

  const handleSubmit = (newQuote: InsertQuote) => {
    createQuoteMutation.mutate(newQuote);
  };

  if (isLoading) {
    return (
      <div className="relative w-full h-screen bg-background overflow-hidden flex items-center justify-center">
        <div className="text-muted-foreground">Loading reflections...</div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen bg-background overflow-hidden">
      {/* Background gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card/20" />

      {/* Starfield */}
      <Starfield key={refreshKey} quotes={displayedQuotes} />

      {/* Doodle figure */}
      <DoodleFigure onClick={() => setModalOpen(true)} />

      {/* Submission modal */}
      <SubmissionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      />

      {/* Controls */}
      <div className="fixed top-4 right-4 z-10 flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={handleRefresh}
          className="bg-card/80 backdrop-blur-sm border-card-border hover:bg-card"
          data-testid="button-refresh"
          aria-label="Refresh stars"
        >
          <RefreshCw className="w-4 h-4" />
        </Button>
        <div className="px-4 py-2 rounded-lg bg-card/80 backdrop-blur-sm border border-card-border">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{allQuotes.length}</span> reflections
          </p>
        </div>
      </div>
    </div>
  );
}
