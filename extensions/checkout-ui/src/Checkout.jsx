import '@shopify/ui-extensions/preact';
import { render } from "preact";
import { DISCOUNT_PERCENTAGE, MINIMUM_TOTAL_PRICE } from "../constants";

// 1. Export the extension
export default async () => {
  render(<Extension />, document.body)
};

function Extension() {
  // 2. Check instructions for feature availability, see https://shopify.dev/docs/api/checkout-ui-extensions/apis/cart-instructions for details
  if (!shopify.instructions.value.attributes.canUpdateAttributes) {
    // For checkouts such as draft order invoices, cart attributes may not be allowed
    // Consider rendering a fallback UI or nothing at all, if the feature is unavailable
    return (
      <s-banner heading="checkout-ui" tone="warning">
        {shopify.i18n.translate("attributeChangesAreNotSupported")}
      </s-banner>
    );
  }


  const totalCost = shopify.cost.totalAmount.value.amount
  const currency = shopify.cost.totalAmount.value.currencyCode;
  if (totalCost >= MINIMUM_TOTAL_PRICE) {
    return (
      <>
        <s-banner heading="BONUS">
          <s-stack gap="base">
            <s-text>
              {shopify.i18n.translate("discountParagraph", {
                price: <s-text type="emphasis">{totalCost} {currency}</s-text>,
              })}
            </s-text>
            <s-button onClick={handleClick}>
              {shopify.i18n.translate("applyDiscount")}
            </s-button>
          </s-stack>
        </s-banner>
        {shopify.discountCodes.value.map}
      </>
    );
  } else if (shopify.discountCodes.value.length == 0) {
    return (
      <s-banner heading={`Get ${DISCOUNT_PERCENTAGE}% off`}>
        <s-stack gap="base">
          <s-text>
            {shopify.i18n.translate("enticeCustomer", {
              price: <s-text type="emphasis">{MINIMUM_TOTAL_PRICE}</s-text>,
              discount: <s-text type="emphasis">{DISCOUNT_PERCENTAGE}</s-text>,
            })}
          </s-text>
          <s-button onClick={handleClick}>
            {shopify.i18n.translate("applyDiscount")}
          </s-button>
        </s-stack>
      </s-banner>
    );
  }

  // 3. Render a UI


  async function handleClick() {
    // 4. Call the API to modify checkout
    const result = await shopify.applyDiscountCodeChange({
      type: 'addDiscountCode',
      code: 'spent-600-plus',
    });

  }
}