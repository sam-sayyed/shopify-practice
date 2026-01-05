import { useFetcher } from "react-router";
import CustomerForm from "../components/UI/customerForm";
import { useEffect } from "react";
import { authenticate } from "../shopify.server";
import { useAppBridge } from "@shopify/app-bridge-react";


export const action = async ({ request }) => {
    const { admin } = await authenticate.admin(request);
    const formData = await request.formData();

    const input = {
        email: formData.get("email"),
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        phone: formData.get("phone"),
    };

    const response = await admin.graphql(
        `#graphql
      mutation customerCreate($input: CustomerInput!) {
        customerCreate(input: $input) {
          userErrors {
            field
            message
          }
          customer {
            id
            email
            phone
            firstName
            lastName
          }
        }
      }`, {
        variables: { input },
    });

    const responseJson = await response.json();

    return {
        customer: responseJson
    };

}

export default function Customers() {
    const fetcher = useFetcher();
    const shopify = useAppBridge();

    const isLoading =
        ["loading", "submitting"].includes(fetcher.state) &&
        fetcher.formMethod === "POST";

    useEffect(() => {
        console.log("fetcher ===", fetcher);

        if (fetcher.data?.customerCreate?.customer?.id) {
            shopify.toast.show("Customer created");
        }
    }, [fetcher.data?.customerCreate?.customer?.id, shopify]);

    return (
        isLoading
            ? <s-paragraph><s-text>Loading...</s-text></s-paragraph>
            : <CustomerForm fetcher={fetcher} />
    )
}