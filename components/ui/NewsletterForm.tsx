"use client";
import { useState } from "react";
import { NewsletterValues } from "@/types";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { submitPublicForm } from "@/lib/form-submit";

export default function NewsletterForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterValues>({ defaultValues: { email: "" } });
  const [isLoading, setIsLoading] = useState(false);

  const submit = handleSubmit(async ({ email }) => {
    setIsLoading(true);
    try {
      await submitPublicForm({
        formName: "newsletter",
        payload: { email },
        emailSubject: "Newsletter Subscription",
        emailFields: [
          { label: "Form", value: "Newsletter" },
          { label: "Email", value: email },
        ],
      });
      toast.success("Subscribed. Check your inbox.");
      reset();
    } catch (err) {
      const error = err as { data?: { error?: string }; message?: string };
      toast.error(error.data?.error || error.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  });

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input type="hidden" name="form_name" value="newsletter" />
      <input
        type="email"
        placeholder="you@brand.com"
        className={`field text-sm flex-1 ${errors.email ? "field-error" : ""}`}
        aria-label="Email for newsletter"
        {...register("email", {
          required: true,
          pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        })}
      />
      <button
        type="submit"
        disabled={isLoading}
        className="btn btn-primary btn-sm disabled:opacity-50"
        aria-label="Subscribe">
        <Send size={14} />
      </button>
    </form>
  );
}
