// app/ui/_components/sections/Section.tsx
interface Props {
  title: string;
  children: React.ReactNode;
}

export function Section({ title, children }: Props) {
  return (
    <section  className="py-5">
      <div className="ml-8">
        <h1 className="text-2xl font-bold mb-8">{title}</h1>
      </div>
      {children}
    </section>
  );
}
