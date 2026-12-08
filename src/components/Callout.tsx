// Inramad faktaruta i löpande text, t.ex. ett räkneexempel, ett tips eller en varning.
export default function Callout({
  title,
  tone = "moss",
  children,
}: {
  title: string;
  tone?: "moss" | "straw" | "brick" | "fog";
  children: React.ReactNode;
}) {
  const bg = { moss: "bg-moss", straw: "bg-straw", brick: "bg-brick", fog: "bg-fog" }[tone];
  return (
    <aside className={`${bg} rounded-3xl px-6 py-5 my-8 [&>p:last-child]:mb-0 [&>ul:last-child]:mb-0`}>
      <p className="!text-ink font-bold !mb-1.5">{title}</p>
      {children}
    </aside>
  );
}
