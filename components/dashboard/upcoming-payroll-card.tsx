import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function UpcomingPayrollCard() {
  return (
    <Card className="shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
      <CardHeader className="pb-4">
        <CardTitle>Upcoming Payroll</CardTitle>
        <CardDescription>
          Calculated based on your last payroll and current employee data.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-6 pt-0 md:grid-cols-[1.8fr_1fr]">
        <div className="space-y-3">
          <div className="grid gap-3 text-sm text-[#1F1F1F] md:grid-cols-3">
            <div>
              <div className="text-[#6B6B6B]">Pay date</div>
              <div className="mt-1 font-medium">Apr 30</div>
            </div>
            <div>
              <div className="text-[#6B6B6B]">Employees</div>
              <div className="mt-1 font-medium">8 included</div>
            </div>
            <div>
              <div className="text-[#6B6B6B]">Estimated payout</div>
              <div className="mt-1 font-medium">$18,800</div>
            </div>
          </div>

          <div>
            <div className="mb-2 text-sm text-[#6B6B6B]">Included employees</div>
            <div className="flex flex-wrap items-center gap-2">
              {["John Doe", "Sara Khan", "Mina Lee"].map((name) => (
                <span
                  key={name}
                  className="rounded-full border border-[#E8DFD8] bg-[#FBF7F3] px-3 py-1.5 text-sm text-[#1F1F1F]"
                >
                  {name}
                </span>
              ))}
              <span className="text-sm text-[#6B6B6B]">+5 more</span>
            </div>
          </div>
        </div>

        <Card padding="compact" className="rounded-2xl border border-[#E8DFD8] bg-[#FBF7F3] shadow-none">
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#6B6B6B]">Gross</span>
              <span className="font-medium">$24,000</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#6B6B6B]">Taxes</span>
              <span className="font-medium">$5,200</span>
            </div>
            <div className="flex items-center justify-between border-t border-[#E8DFD8] pt-3">
              <span className="text-[#6B6B6B]">Net</span>
              <span className="font-medium">$18,800</span>
            </div>
          </div>

          <Button variant="ghost" className="mt-5 px-0">
            Review Payroll
          </Button>
        </Card>
      </CardContent>
    </Card>
  );
}
