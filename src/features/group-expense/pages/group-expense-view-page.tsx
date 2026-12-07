import { routes } from "@/routes";
import { Link, useParams } from "react-router";
import { useGroupExpenseBySlug } from "../store";

export function GroupExpenseViewPage() {
  const { slug } = useParams();
  const item = useGroupExpenseBySlug(slug);

  if (!item) {
    return (
      <div className="mx-auto max-w-2xl p-6">
        <p>Not found.</p>
        <Link to={routes.home.href()} className="underline">
          Back
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl p-6">
      <Link to={routes.home.href()} className="text-sm underline">
        ← Back
      </Link>
      <h1 className="my-4 text-xl font-semibold">{item.name}</h1>
      <pre className="text-sm whitespace-pre-wrap">{item.content}</pre>
    </div>
  );
}
