// app/ui/_components/sections/ServiceSection.tsx

import { ServiceCard } from "../cards/ServiceCard";
import { Section } from "../section/Section";
import { BarChart3, Layers3, ShieldCheck } from 'lucide-react';

export function ServiceSection() {
  return (
    <Section title="서비스 카드 섹션 / Service Card Section">
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {/* 서비스 카드 섹션 / Service Card Section */}
        <ServiceCard
          title="Automated Workflow"
          description="Automate repetitive tasks and increase your team's operational efficiency."
          icon={Layers3}
          features={['Condition-based automatic execution', 'Integration with various apps', 'Real-time notifications']}
          href="/signup"
          ctaText="Start"
        />

        <ServiceCard
          title="Real-time analysis"
          description="View key metrics at a glance and make decisions quickly."
          icon={BarChart3}
          features={['Real-time Dashboard', 'Customized Report', 'Share with Team']}
          href="/signup"
          featured          // --> true , featured={false} --> false
          ctaText="Start"
        />

        <ServiceCard
          title="Enterprise Security"
          description="Securely protect sensitive data and ensure regulatory compliance."
          icon={ShieldCheck}
          features={['Role-based permissions', 'Data Encryption', 'Activity Audit Log']}
          href="/contact"
          ctaText="Inquiry"
        />
        </section>
    </Section>
  );
}
