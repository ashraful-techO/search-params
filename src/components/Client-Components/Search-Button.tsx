import { Button } from "@/components/ui/button";

export function ButtonDemo() {
  const handleButton = () => {
    console.log(`Button clicked`);
  };
  return (
    <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <Button type="submit" variant="outline" onClick={handleButton}>
        Search
      </Button>
      {/* <Button variant="outline" size="icon" aria-label="Submit">
        <ArrowUpIcon />
      </Button> */}
    </div>
  );
}
