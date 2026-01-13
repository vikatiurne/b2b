import { CategoryItem } from "@/types/queries/categories";
import { PageContainer } from "../../layout/page-container";


interface WoodViewProps {
  category: CategoryItem;
  categoryDict: Record<string, string>;
}

export const WoodView = ({ category, categoryDict }: WoodViewProps) => {
  return (
    <PageContainer title={categoryDict.title}>
      <div>WoodView</div>
    </PageContainer>
  );
};
