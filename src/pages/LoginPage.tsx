import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useLoginMutation } from "@/store/api/auth.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, type FunctionComponent } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import z from "zod";

const loginSchema = z.object({
  email: z.email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters long" })
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginPage: FunctionComponent = () => {
  const navigate = useNavigate();
  const [login] = useLoginMutation();

  const formResolver = zodResolver(loginSchema);

  const loginForm = useForm({
    resolver: formResolver,
    defaultValues: {
      email: "",
      password: ""
    },
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const onSubmit = useCallback((data: LoginFormData) => {
    console.log("Login data:", data);
    login(data)
      .unwrap()
      .then((response) => {
        console.log("Login successful:", response);
        navigate("/", { replace: true });
      })
      .catch((error) => {
        console.error("Login failed:", error);
        toast.error("Login failed. Please check your credentials and try again.");
        loginForm.resetField("password");
      });
  }, [loginForm, login, navigate]);

  return (
    <div className="w-full flex flex-col items-center p-4">
      <Card className="flex w-full max-w-sm p-6">
        <Form {...loginForm}>
          <form onSubmit={loginForm.handleSubmit(onSubmit)} className="flex flex-col w-full gap-4">
            <FormField
              name="email"
              render={({ field }) => (
                <FormItem >
                  <FormLabel>Email</FormLabel>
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
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage/>
                </FormItem>
              )}
            />
            <Button className="mt-4 hover:cursor-pointer self-end" type="submit">
              Login
            </Button>
          </form>
        </Form>
        <Separator className="my-2" />
        <Link to="/register" className="text-sm text-right hover:underline">
          Create an account
        </Link>
      </Card>
    </div>
  );
};

export default LoginPage;