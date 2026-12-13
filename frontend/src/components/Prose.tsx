import { ReactNode } from "react";

// Text blocks shared by /regles and /a-propos

export const P = ({ children }: { children: ReactNode }) => (
  <p className="text-2xl leading-relaxed text-white/90">{children}</p>
);

export const List = ({
  ordered,
  children,
}: {
  ordered?: boolean;
  children: ReactNode;
}) => {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={`ml-6 flex flex-col gap-2 text-2xl leading-relaxed text-white/90 ${ordered ? "list-decimal" : "list-disc"}`}
    >
      {children}
    </Tag>
  );
};

export const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section className="flex flex-col gap-6">
    <h2>{title}</h2>
    {children}
  </section>
);

export const PageTitle = ({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) => (
  <header className="flex flex-col items-center gap-8 text-center">
    <h1 className="text-4xl text-white lg:text-7xl">{title}</h1>
    {children}
  </header>
);

export const Separator = () => <hr className="my-16 w-full border-white/10" />;
