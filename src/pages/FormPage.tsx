import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
// Import your UI components
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";

const schema = yup
  .object({
    fullName: yup.string().required("Full name is required").min(3),
    email: yup.string().email("Invalid email").required("Email is required"),
    role: yup.string().required("Role is required"),
    password: yup.string().required("Password is required").min(6),
  })
  .required();

export const FormPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: any) => console.log(data);

  return (
    <div className="max-w-2xl mx-auto">
      <Card title="Create User">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Clean usage: No styling classes needed here */}
          <Input
            label="Full Name"
            {...register("fullName")}
            error={errors.fullName?.message}
          />

          <Input
            label="Email"
            type="email"
            {...register("email")}
            error={errors.email?.message}
          />

          <Select
            label="Role"
            {...register("role")}
            error={errors.role?.message}
            options={[
              { value: "admin", label: "Administrator" },
              { value: "editor", label: "Editor" },
              { value: "viewer", label: "Viewer" },
            ]}
          />

          <Input
            label="Password"
            type="password"
            {...register("password")}
            error={errors.password?.message}
          />

          <button
            type="submit"
            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Submit Form
          </button>
        </form>
      </Card>
    </div>
  );
};
