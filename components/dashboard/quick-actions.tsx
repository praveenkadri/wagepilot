import { Button } from "@/components/ui/button";

export function QuickActions() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button variant="secondary">Add Employee</Button>
      <Button variant="secondary">Generate Letter</Button>
      <Button variant="secondary">Create Invoice</Button>
    </div>
  );
}
