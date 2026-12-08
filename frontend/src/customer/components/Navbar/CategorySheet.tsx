import { Link } from "react-router-dom";
import { mainCategory } from "../../../data/category/mainCategory";
import { menLevelThree } from "../../../data/category/level three/menLevelThree";
import { menLevelTwo } from "../../../data/category/level two/menLevelTwo";
import { womenLevelThree } from "../../../data/category/level three/womenLevelThree";
import { womenLevelTwo } from "../../../data/category/level two/womenLevelTwo";
import { electronicsLevelTwo } from "../../../data/category/level two/electronicsLavelTwo";
import { furnitureLevelTwo } from "../../../data/category/level two/furnitureLevleTwo";
import { furnitureLevelThree } from "../../../data/category/level three/furnitureLevelThree";
import { electronicsLevelThree } from "../../../data/category/level three/electronicsLevelThree";

const categoryGroups = {
  men: { groups: menLevelTwo, links: menLevelThree },
  women: { groups: womenLevelTwo, links: womenLevelThree },
  electronics: { groups: electronicsLevelTwo, links: electronicsLevelThree },
  home_furniture: { groups: furnitureLevelTwo, links: furnitureLevelThree },
};

interface CategorySheetProps {
  selectedCategory: string;
  onNavigate: () => void;
}

export default function CategorySheet({ selectedCategory, onNavigate }: CategorySheetProps) {
  const department = mainCategory.find((item) => item.categoryId === selectedCategory);
  const categories = categoryGroups[selectedCategory as keyof typeof categoryGroups];
  if (!department || !categories) return null;

  return (
    <div className="mn-category-sheet">
      <Link className="mn-category-all" to={"/products/" + selectedCategory} onClick={onNavigate}>
        Shop all {department.name}
      </Link>
      <div className="mn-category-groups">
        {categories.groups.map((group) => (
          <div key={group.categoryId}>
            <Link className="mn-category-group-heading" to={"/products/" + group.categoryId} onClick={onNavigate}>{group.name}</Link>
            <ul>
              {categories.links.filter((item) => item.parentCategoryId === group.categoryId).map((item) => (
                <li key={item.categoryId}>
                  <Link to={"/products/" + item.categoryId} onClick={onNavigate}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
