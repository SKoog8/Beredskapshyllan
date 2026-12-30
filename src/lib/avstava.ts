// Långa sammansatta ord är för breda för rubriker på smala mobiler. Ett mjukt bindestreck gör att
// de kan delas, men syns bara när ordet faktiskt bryts.
const FORLED =
  "brandskydds|beredskaps|krisberedskaps|mönstrings|kolmonoxid|försvars|totalförsvars|civilförsvars|bostadsrätts|funktions|avbrotts|informations|trygghets|koknings|betalnings|vattenrenings|komfort|kris";
const EFTERLED =
  "kontroll|lager|pärm|underlag|varnare|organisation|förening|förbund|nedsättning|ersättning|ansvar|punkt|hyllan|rekommendation|beredskap|tablett|temperatur|veckan|plikt|information";

export function avstava(rubrik: string): string {
  return rubrik.replace(new RegExp(`(${FORLED})(${EFTERLED})`, "gi"), "$1\u00AD$2");
}
