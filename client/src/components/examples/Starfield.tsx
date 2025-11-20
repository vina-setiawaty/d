import Starfield from "../Starfield";

export default function StarfieldExample() {
  const mockQuotes = [
    {
      id: "1",
      text: "Death is not the opposite of life, but a part of it",
      author: "Haruki Murakami",
      source: "Norwegian Wood",
      type: "definition" as const,
    },
    {
      id: "2",
      text: "To die will be an awfully big adventure",
      author: "J.M. Barrie",
      source: "Peter Pan",
      type: "definition" as const,
    },
    {
      id: "3",
      text: "I think people die when they are forgotten",
      author: "Anonymous",
      source: "Reddit",
      type: "moment" as const,
    },
    {
      id: "4",
      text: "Death is nothing to us",
      author: "Epicurus",
      type: "definition" as const,
    },
    {
      id: "5",
      text: "People die when they stop dreaming",
      author: "Anonymous",
      source: "Philosophy Forum",
      type: "moment" as const,
    },
  ];

  return (
    <div className="relative w-full h-screen bg-background">
      <Starfield quotes={mockQuotes} />
    </div>
  );
}
