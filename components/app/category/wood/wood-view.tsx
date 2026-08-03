import { CategoryItem } from "@/types/queries/categories";
import { PageContainer } from "../../layout/page-container";
import { WoodDictionary } from "@/types/shared/locale";

interface WoodViewProps {
  category: CategoryItem;
  categoryDict: WoodDictionary;
}

export const WoodView = ({ category, categoryDict }: WoodViewProps) => {
  return (
    <PageContainer title={categoryDict.page_title || categoryDict.title || "Wooden Systems"}>
      <div className="text-center py-16">
        <p className="text-xl text-gray-600 dark:text-gray-400">
          {categoryDict.coming_soon || "Page under development"}
        </p>
      </div>
    </PageContainer>
  );
};
