import { CategoryItem } from "@/types/queries/categories";
import { PageContainer } from "../../layout/page-container";
import { AlumDictionary } from "@/types/shared/locale";

interface AlumViewProps {
  category: CategoryItem;
  categoryDict: AlumDictionary;
}

export const AlumView = ({ category, categoryDict }: AlumViewProps) => {
  return (
    <PageContainer title={categoryDict.page_title || categoryDict.title || "Aluminum Systems"}>
      <div className="text-center py-16">
        <p className="text-xl text-gray-600 dark:text-gray-400">
          {categoryDict.coming_soon || "Page under development"}
        </p>
      </div>
    </PageContainer>
  );
};
