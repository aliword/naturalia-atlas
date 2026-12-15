import type { BaseEntry } from "../types/naturalia";
// 按评估版本指向具体物种记录，避免把种级评估误用作亚种评估。
const assessments: Record<string, string> = {
  tiger: "15955/214862019",
  snow: "22732/300410481",
  panda: "712/121745669",
  blue: "105294257/87892860",
  king: "22683027/264589271",
  red: "22710066/94232476",
  cobra: "192109/2040894",
  newt: "179010104/48438418",
  sturgeon: "236/219152605",
  shell: "162636/933767",
  octopus: "163293/994503",
  ginkgo: "32353/9700472",
};
export function sources(entry: BaseEntry) {
  const refs = entry.references;
  const record =
    assessments["subspecies" in entry.taxonomy ? "tiger" : entry.id];
  if (record)
    refs.push({
      label: "IUCN Red List · 物种评估",
      url: "https://www.iucnredlist.org/species/" + record,
    });
  if (entry.conservationStatus.national)
    refs.push(
      entry.domain === "animal"
        ? {
            label: "国家重点保护野生动物名录（2021 年）",
            url: "https://www.forestry.gov.cn/html/main/main_5461/20210205122418860831352/file/20210205151950336764982.pdf",
          }
        : {
            label: "国家重点保护野生植物名录（2021 年）",
            url: "https://www.gov.cn/zhengce/zhengceku/2021-09/09/5636409/files/12887ada7c174d199e7ecd8996d07340.pdf",
          },
    );
}
