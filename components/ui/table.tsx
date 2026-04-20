import * as React from "react";
import { cn } from "@/lib/utils";

export type TableShellProps = React.HTMLAttributes<HTMLDivElement>;

export function TableShell({ className, ...props }: TableShellProps) {
  return <div className={cn("data-table-shell", className)} {...props} />;
}

export type DataTableProps = React.TableHTMLAttributes<HTMLTableElement>;

export const DataTable = React.forwardRef<HTMLTableElement, DataTableProps>(({ className, ...props }, ref) => {
  return <table ref={ref} className={cn("data-table", className)} {...props} />;
});

DataTable.displayName = "DataTable";

export const TableHead = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => {
    return <thead ref={ref} className={cn(className)} {...props} />;
  }
);

TableHead.displayName = "TableHead";

export const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => {
    return <tbody ref={ref} className={cn(className)} {...props} />;
  }
);

TableBody.displayName = "TableBody";

export const TableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => {
    return <tr ref={ref} className={cn(className)} {...props} />;
  }
);

TableRow.displayName = "TableRow";

export const TableHeaderCell = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => {
    return <th ref={ref} className={cn(className)} {...props} />;
  }
);

TableHeaderCell.displayName = "TableHeaderCell";

export const TableCell = React.forwardRef<HTMLTableCellElement, React.TdHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => {
    return <td ref={ref} className={cn(className)} {...props} />;
  }
);

TableCell.displayName = "TableCell";
