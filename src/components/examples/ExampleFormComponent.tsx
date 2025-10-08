import { zodResolver } from "@hookform/resolvers/zod";
import { type FunctionComponent } from "react";
import { useForm, type SubmitHandler, } from "react-hook-form";
import { z } from "zod";
import { Button } from "../ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";

const SignUpSchema = z.object({
  email: z.email("Invalid email address"),
  password: z
    .string()
    .min(3, "Too short")
    .max(20, "Too long")
});

type SignUpSchemaType = z.infer<typeof SignUpSchema>;


const ExampleFormComponent: FunctionComponent = () => {

  const form = useForm<SignUpSchemaType>({
    resolver: zodResolver(SignUpSchema)
  });

  const onSubmit: SubmitHandler<SignUpSchemaType> = (data) => console.log(data);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <>
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            </>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <>
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            </>
          )}
        >
        </FormField>
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
};

export default ExampleFormComponent;