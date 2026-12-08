import { BackLink } from "@/components/back-link";
import { PageContainer } from "@/components/page-container";
import { routes } from "@/routes";

type Props = {
  message?: string;
};

export function PageNotFound({ message = "Page not found." }: Props) {
  return (
    <PageContainer>
      <BackLink to={routes.home.href()} />
      <p>{message}</p>
    </PageContainer>
  );
}
