import { CategoryItem } from "@/types/queries/categories";
import { PageContainer } from "../../layout/page-container";

interface AlumViewProps {
  category: CategoryItem;
  categoryDict: Record<string, string>;
}

export const AlumView = ({ category, categoryDict }: AlumViewProps) => {
  return (
    <PageContainer title={categoryDict.title}>
      <div>AlumPage</div>
    </PageContainer>
  );
};
