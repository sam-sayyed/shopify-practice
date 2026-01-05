// import { Form } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { PHONE_REGEX } from '../../UI/constants';

const customerForm = ({ fetcher }) => {
    const schema = yup.object({
        firstName: yup.string().required("First Name is required"),
        lastName: yup.string().required("Last Name is required"),
        email: yup.string().email("Invalid email address").required("Email is required"),
        phone: yup.string().required("Phone is required"),
    }).required();

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: yupResolver(schema),
    });

    const createCustomer = (formData) => fetcher.submit(formData, { method: "POST" });

    return (
        <fetcher.Form method="post" action="/customers" onSubmit={handleSubmit(createCustomer)}>
            <s-text-field
                id="firstName"
                label="First Name"
                placeholder="Sumayyah"
                {...register("firstName")}
            />
            <s-text-field
                id="lastName"
                label="Last Name"
                placeholder="Sayyed"
                {...register("lastName")}
            />
            <s-email-field
                id="email"
                label="Email"
                placeholder="sumayyah@walqalum.com"
                details="Used for creating an account"
                {...register("email")}
            />
            <s-text-field
                id="phone"
                label="Phone Number"
                placeholder="03219483948"
                {...register("phone")}
            />

            <s-button type='submit' variant="primary">Create Customer</s-button>
        </fetcher.Form>
    )
}

export default customerForm
