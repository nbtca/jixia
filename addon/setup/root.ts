import { useHead } from "@unhead/vue";

export default () => {
  // Slidev's default titleTemplate ends in "- Slidev"; a deck that sets its own is left alone.
  useHead({ titleTemplate: (title) => title?.replace(/ - Slidev$/, " · 稷下") ?? "稷下" });
};
