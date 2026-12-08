// Checklistan för hemberedskap. Visas på /checklista och används av kalkylatorn.
// `id` sparas i besökarens webbläsare – byt inte id på en befintlig punkt.

export interface ChecklistItem {
  id: string;
  text: string;
  /** Förklaring eller mängd */
  note?: string;
  /** Länk till guide eller faktaord */
  href?: string;
}

export interface ChecklistGroup {
  topic: string;
  title: string;
  items: ChecklistItem[];
}

export const CHECKLIST: ChecklistGroup[] = [
  {
    topic: "vatten",
    title: "Vatten",
    items: [
      { id: "vatten-lager", text: "Dricksvatten på flaska eller dunk", note: "3–5 liter per person och dygn", href: "/guider/hur-mycket-vatten-behover-man" },
      { id: "vatten-dunkar", text: "Tomma dunkar att hämta nödvatten i", note: "gärna flera på 10 liter", href: "/fakta/vattendunk" },
      { id: "vatten-rening", text: "Sätt att rena vatten", note: "reningstabletter, filter eller möjlighet att koka", href: "/fakta/vattenreningstablett" },
    ],
  },
  {
    topic: "mat",
    title: "Mat",
    items: [
      { id: "mat-kall", text: "Mat som kan ätas utan att lagas", note: "knäckebröd, konserver, nötter, müsli", href: "/guider/krismat-for-en-vecka" },
      { id: "mat-vatten", text: "Mat som bara behöver hett vatten", note: "gröt, pulvermos, buljong, frystorkat" },
      { id: "mat-kok", text: "Stormkök eller annat sätt att koka utan el, plus bränsle", href: "/fakta/stormkok" },
      { id: "mat-oppnare", text: "Manuell konservöppnare och tändstickor" },
      { id: "mat-engangs", text: "Engångstallrikar och bestick" },
    ],
  },
  {
    topic: "varme",
    title: "Värme",
    items: [
      { id: "varme-sovsack", text: "Sovsäck eller täcke per person", href: "/guider/hall-varmen-vid-stromavbrott" },
      { id: "varme-klader", text: "Varma kläder i lager: underställ, mössa, raggsockor" },
      { id: "varme-filtar", text: "Filtar och liggunderlag" },
      { id: "varme-ved", text: "Torr ved för en vecka (om ni har eldstad)" },
      { id: "varme-co", text: "Kolmonoxidvarnare och brandvarnare med fungerande batterier", href: "/fakta/kolmonoxid" },
    ],
  },
  {
    topic: "kommunikation",
    title: "Kommunikation",
    items: [
      { id: "info-radio", text: "Radio med FM som fungerar utan el", note: "batteri, vev eller solcell", href: "/guider/kommunikation-i-kris" },
      { id: "info-p4", text: "P4:s frekvens uppskriven på radion", href: "/fakta/p4-beredskapskanal" },
      { id: "info-lista", text: "Viktiga telefonnummer på papper", note: "familj, grannar, vård, 113 13" },
      { id: "info-plan", text: "Överenskommen mötesplats för familjen" },
    ],
  },
  {
    topic: "el-och-ljus",
    title: "Ström och ljus",
    items: [
      { id: "ljus-pannlampa", text: "Pannlampa eller ficklampa per person", href: "/guider/stromavbrott-ljus-och-laddning" },
      { id: "ljus-batterier", text: "Extra batterier till lampor och radio" },
      { id: "ljus-powerbank", text: "Laddade powerbanks", note: "minst en per vuxen", href: "/fakta/powerbank" },
      { id: "ljus-ljus", text: "Värmeljus, lykta och tändstickor" },
    ],
  },
  {
    topic: "pengar",
    title: "Pengar",
    items: [
      { id: "pengar-kontanter", text: "Kontanter i blandade valörer", note: "cirka 1 000 kr per vuxen", href: "/guider/kontanter-hemma" },
      { id: "pengar-kort", text: "Kort från två olika kortnätverk" },
      { id: "pengar-pin", text: "Fysiska kort och pinkoder lätt tillgängliga" },
      { id: "pengar-papper", text: "Kontonummer och försäkringsuppgifter på papper" },
    ],
  },
  {
    topic: "hygien-och-halsa",
    title: "Hygien och hälsa",
    items: [
      { id: "halsa-mediciner", text: "Egna mediciner för en månad", href: "/guider/hemapotek-och-mediciner" },
      { id: "halsa-apotek", text: "Hemapotek med förband, febernedsättande och termometer" },
      { id: "halsa-toalett", text: "Nödtoalett: hink, soppåsar och kattsand eller torvströ", href: "/guider/toalett-utan-vatten" },
      { id: "halsa-sprit", text: "Handsprit, våtservetter och toalettpapper" },
      { id: "halsa-mens", text: "Mensskydd och blöjor för minst en vecka" },
    ],
  },
];
