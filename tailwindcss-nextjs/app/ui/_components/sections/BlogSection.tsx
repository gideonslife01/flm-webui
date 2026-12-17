// app/ui/_components/sections/BlogSection.tsx

import { BlogList } from "../cards/BlogCard";
import { Section } from "../section/Section";

export function BlogSection() {
  return (
    <Section title="블로그 섹션 / Blog Section">
        {/* 블로그 카드 섹션 / Blog Card Section */}
        <BlogList />
    </Section>
  );
}
