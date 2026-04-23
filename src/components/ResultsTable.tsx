import { StatusBadge } from "./StatusBadge";
import { Activity } from "lucide-react";

interface HealthValue {
  name: string;
  nameHindi: string;
  value: string;
  unit: string;
  normalRange: string;
  status: "normal" | "low" | "high";
}

interface ResultsTableProps {
  values: HealthValue[];
  reportType: string;
}

export function ResultsTable({ values, reportType }: ResultsTableProps) {
  if (values.length === 0) {
    return null;
  }

  return (
    <div className="w-full animate-fade-in-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-primary/10">
          <Activity className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground">Test Results</h3>
          <p className="text-sm text-muted-foreground">{reportType}</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-secondary/50">
                <th className="px-4 py-4 text-left text-sm font-semibold text-foreground">
                  Test Name
                </th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-foreground">
                  Value
                </th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-foreground hidden sm:table-cell">
                  Normal Range
                </th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-foreground">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {values.map((item, index) => (
                <tr
                  key={index}
                  className="hover:bg-secondary/30 transition-colors"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <td className="px-4 py-4">
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.nameHindi}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="font-semibold text-foreground">
                      {item.value}{" "}
                      <span className="text-muted-foreground font-normal">
                        {item.unit}
                      </span>
                    </span>
                  </td>
                  <td className="px-4 py-4 text-muted-foreground hidden sm:table-cell">
                    {item.normalRange}
                  </td>
                  <td className="px-4 py-4">
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
