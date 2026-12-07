import { BackLink } from "@/components/back-link";
import { routes } from "@/routes";

export function GroupExpenseNotFound() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 p-6">
      <BackLink to={routes.home.href()} />
      <p>Not found.</p>
    </div>
  );
}
