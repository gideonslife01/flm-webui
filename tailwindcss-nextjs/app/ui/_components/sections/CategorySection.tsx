// app/ui/_components/sections/CategorySection.tsx

import {
  Coffee,
  CookingPot,
  Hamburger,
  ShoppingBasket,
  Smartphone,
  Utensils,
} from 'lucide-react';

import { CategoryCard } from "../cards/CategoryCard";
import { Section } from "../section/Section";

export function CategorySection() {
  return (
    <Section title="카테고리 섹션 / Category section">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 m-8">

        <CategoryCard
          title="Korean food"
          description="Home-cooked meals"
          icon={CookingPot}
          href="/category/korean"
          count={184}
          accent="orange"
        />

        <CategoryCard
          title="Café, Dessert"
          description="Coffee, bread, and desserts"
          icon={Coffee}
          href="/category/cafe"
          count={96}
          accent="pink"
        />

        <CategoryCard
          title="C-store,Grocery store"
          description="일상용품과 간편식"
          icon={ShoppingBasket}
          href="/category/mart"
          count={72}
          accent="green"
        />

        <CategoryCard
          title="Computer"
          description="Desktop and monitor"
          icon={Utensils}
          href="/category/desktop"
          count={0} // count == 0 --> description
          accent="blue"
        />

        <CategoryCard
          title="Smart Phone"
          description="Android,IOS"
          icon={Smartphone}
          href="/category/smartphone"
          count={58}
          accent="yellow"
        />

        <CategoryCard
          title="Western food"
          description="Burger,Steak"
          icon={Hamburger}
          href="/category/westernfood"
          count={41}
          accent="slate"
        />
      </div>
    </Section>
  );
}
