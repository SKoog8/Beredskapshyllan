import type { Metadata } from "next";
import Shell from "@/components/Shell";
import PageIntro from "@/components/PageIntro";
import TopicGrid from "@/components/TopicGrid";

export const metadata: Metadata = {
  title: "Ämnen inom hemberedskap",
  description:
    "Hemberedskap i åtta delar: grunderna, vatten, mat, värme, kommunikation, pengar, ström och ljus samt hygien och hälsa.",
  alternates: { canonical: "/amnen" },
};

export default function TopicsPage() {
  return (
    <Shell>
      <PageIntro eyebrow="Ämnen" title="Hemberedskap i åtta delar">
        <p>Varje ämne samlar guider, ord ur faktabasen och prylar som är värda att ha hemma.</p>
      </PageIntro>
      <TopicGrid />
    </Shell>
  );
}
