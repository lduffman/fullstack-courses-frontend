import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useRegisterMutation } from "@/store/api/user.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, type FunctionComponent } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import z from "zod";

const registerSchema = z.object({
  username: z.string().min(2, { message: "Username must be at least 2 characters long" }),
  email: z.email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
  confirmPassword: z.string().min(6, { message: "Password must be at least 6 characters long" })
}).superRefine(({ password, confirmPassword }, ctx) => {
  if (password !== confirmPassword) {
    ctx.addIssue({
      code: "custom",
      message: "Passwords do not match",
      path: ["confirmPassword"]
    });
  }
});

type RegisterFormData = z.infer<typeof registerSchema>;

export const RegisterPage: FunctionComponent = () => {
  const navigate = useNavigate();
  const [register] = useRegisterMutation();

  const formResolver = zodResolver(registerSchema);

  const registerForm = useForm({
    resolver: formResolver,
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: ""
    },
    mode: "onChange",
  });

  const onSubmit = useCallback(async (data: RegisterFormData) => {
    console.log("Login data:", data);
    register({ 
      username: data.username,
      email: data.email, 
      password: data.password 
    })
      .unwrap()
      .then((response) => {
        console.log("User registration successful:", response);
        toast.success("Registration successful! You can now log in.");
        navigate("/login", { replace: true });
      })
      .catch((error) => {
        console.error("User registration failed:", error);
        toast.error("Registration failed. Please try again.");
        registerForm.resetField("password");
        registerForm.resetField("confirmPassword");
      });
  }, [registerForm, register, navigate]);

  return (
    <div className="w-full flex flex-col items-center p-4">
      <Card className="flex w-full max-w-sm p-6">
        <Form {...registerForm}>
          <form onSubmit={registerForm.handleSubmit(onSubmit)} className="flex flex-col w-full gap-4">
            <FormField
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username *</FormLabel>
                  <FormControl>
                    <Input type="text" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="email"
              render={({ field }) => (
                <FormItem >
                  <FormLabel>Email *</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="Enter your email account" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password *</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password *</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button className="mt-4 hover:cursor-pointer self-end" type="submit">
              Register
            </Button>
          </form>
        </Form>
      </Card>
    </div>
  );
};