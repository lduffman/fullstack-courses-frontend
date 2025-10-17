import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useState, type FunctionComponent } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import z from "zod";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";

type CommentFormProps = {
  isAuthenticated: boolean;
  onSubmit: (comment: string, title?: string) => void;
  className?: string;
}

const commentFormSchema = z.object({
  title: z.string().max(255, { message: "Title cannot exceed 255 characters" }).optional(),
  comment: z.string().min(1, { message: "Comment cannot be empty" }).max(500, { message: "Comment cannot exceed 500 characters" })
})

type CommentFormData = z.infer<typeof commentFormSchema>;

const defaultValues: CommentFormData = { title: "", comment: "" };

export const CommentForm: FunctionComponent<CommentFormProps> = ({ onSubmit, isAuthenticated, className }) => {
  const navigate = useNavigate();
  const [openDialog, setOpenDialog] = useState(false);

  const commentForm = useForm<CommentFormData>({
    resolver: zodResolver(commentFormSchema),
    defaultValues: defaultValues,
    mode: "all",
  });

  const handleSubmit = useCallback(
    (data: CommentFormData) => {
      if (!isAuthenticated) {
        setOpenDialog(true);
        return;
      }
      onSubmit(data.comment, data.title);
      commentForm.reset(defaultValues);
    },
    [commentForm, isAuthenticated, onSubmit]
  );

  return (
    <div className={className}>
      {/* Dialog for unauthenticated users */}
      <AlertDialog open={openDialog} onOpenChange={setOpenDialog}>
        <AlertDialogContent className="sm:max-w-lg">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-semibold">You're not authenticated</AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              You need to be logged in to submit a comment. Please log in or register to continue.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex justify-end gap-2">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => navigate("/login")}>Login</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Comment Form Card */}
      <Card className="max-w-2xl mt-6 shadow-lg border border-border">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Add a Comment</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...commentForm}>
            <form onSubmit={commentForm.handleSubmit(handleSubmit)} className="flex flex-col w-full gap-6">
              
              <FormField
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter a title..."
                        {...field}
                        className="resize-none h-10"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                name="comment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Comment</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Write your comment here..."
                        {...field}
                        className="resize-none h-24"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="self-end"
                disabled={!commentForm.formState.isValid || !commentForm.formState.isDirty}
              >
                Submit
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};
