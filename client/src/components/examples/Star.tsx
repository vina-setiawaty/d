import Star from "../Star";

export default function StarExample() {
  const quote = {
    id: "1",
    text: "Death is not the opposite of life, but a part of it",
    author: "Haruki Murakami",
    source: "Norwegian Wood",
    type: "definition" as const,
    createdAt: new Date(),
  };

  return (
    <div className="relative w-full h-64 bg-background">
      <Star
        quote={quote}
        style={{ top: "50%", left: "50%" }}
      />
    </div>
  );
}
