import type { ComponentType } from "react";
import type { Source } from "@/components/ArticlePage";
import * as hemberedskap from "./hemberedskap-for-en-vecka";
import * as vatten from "./hur-mycket-vatten-behover-man";
import * as mat from "./krismat-for-en-vecka";
import * as varme from "./hall-varmen-vid-stromavbrott";
import * as kommunikation from "./kommunikation-i-kris";
import * as kontanter from "./kontanter-hemma";
import * as strom from "./stromavbrott-ljus-och-laddning";
import * as toalett from "./toalett-utan-vatten";
import * as hemapotek from "./hemapotek-och-mediciner";

interface GuideContent {
  default: ComponentType;
  sources?: Source[];
}

// Innehållet till varje guide i src/lib/guides.ts. Ny guide: skapa filen och lägg till en rad här.
export const CONTENT: Record<string, GuideContent> = {
  "hemberedskap-for-en-vecka": hemberedskap,
  "hur-mycket-vatten-behover-man": vatten,
  "krismat-for-en-vecka": mat,
  "hall-varmen-vid-stromavbrott": varme,
  "kommunikation-i-kris": kommunikation,
  "kontanter-hemma": kontanter,
  "stromavbrott-ljus-och-laddning": strom,
  "toalett-utan-vatten": toalett,
  "hemapotek-och-mediciner": hemapotek,
};
