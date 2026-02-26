const { Component } = Shopware;

Component.override("sw-product-detail", {
  created() {
    this.$super("created");

    this.productCriteria.addAssociation("arnowaComplianceHint");
  },
});
