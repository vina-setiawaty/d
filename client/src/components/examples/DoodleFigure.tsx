import DoodleFigure from "../DoodleFigure";

export default function DoodleFigureExample() {
  return (
    <div className="relative w-full h-96 bg-background">
      <DoodleFigure onClick={() => console.log("Doodle figure clicked")} />
    </div>
  );
}
