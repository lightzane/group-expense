import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { routes } from "@/routes";
import { LucideCheck, LucideEllipsisVertical, LucideEye, LucideTrash2 } from "lucide-react";
import { Link } from "react-router";
import type { GroupExpense } from "../types";

type Props = {
  item: GroupExpense;
  onSelect: () => void;
  onDelete: () => void;
};

export function GroupExpenseRowActions({ item, onSelect, onDelete }: Props) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Actions for ${item.name}`}
          onClick={(e) => e.stopPropagation()}
        >
          <LucideEllipsisVertical />
        </Button>
      </DropdownMenuTrigger>
      {/* Portaled, but React events still bubble to the row. */}
      <DropdownMenuContent align="start" onClick={(e) => e.stopPropagation()}>
        <DropdownMenuItem asChild>
          <Link to={routes.expenseDetail.href(item.slug)}>
            <LucideEye /> View
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={onSelect}>
          <LucideCheck /> Select
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={onDelete}>
          <LucideTrash2 /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
