import { ogImage, OG_SIZE } from "@/lib/og";

export const alt = "Beredskapshyllan – hemberedskap för en vecka";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    title: "Klara en vecka utan el, vatten och affärer.",
    subtitle: "Guider, checklistor och faktabas om hemberedskap",
  });
}
