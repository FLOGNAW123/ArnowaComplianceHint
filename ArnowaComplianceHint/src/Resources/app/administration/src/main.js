import "./module/arnowa-compliance-hint/components/arnowa-compliance-hint-card";
import "./module/arnowa-compliance-hint/extension/sw-product-detail-specifications";

const { Module } = Shopware;

Module.register("arnowa-compliance-hint", {
  type: "plugin",
  name: "ArnowaComplianceHint",
  title: "arnowa-compliance-hint.card.title",
  description: "arnowa-compliance-hint.card.title",

  snippets: {
    "de-DE": import("./module/arnowa-compliance-hint/snippet/de-DE.json"),
    "en-GB": import("./module/arnowa-compliance-hint/snippet/en-GB.json"),
  },
});
