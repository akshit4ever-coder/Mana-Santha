import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, Trash2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/UI/button";

export const Route = createFileRoute("/delete-account")({
  head: () => ({
    meta: [
      { title: "Delete Account — Mana Santa" },
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Delete or remove your Mana Santa account and personal data." },
    ],
  }),
  component: DeleteAccountPage,
});

function DeleteAccountPage() {
  const { user, signOut } = useAuth();
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!user) return;
    if (!window.confirm("Permanent action: delete your Mana Santa account and personal data? This cannot be undone.")) return;

    setDeleting(true);
    setMessage(null);

    const { data, error } = await supabase.functions.invoke("delete-account", {
      body: { confirmation: "DELETE_ACCOUNT" },
    });

    if (error || !data?.success) {
      let message = error?.message || data?.error || "Unable to delete account. Please try again.";
      try {
        const context = (error as any)?.context;
        if (context?.json) {
          const body = await context.json();
          if (body?.error) message = String(body.error);
        }
      } catch {
        // Keep the generic message if the response body cannot be read.
      }
      setMessage(message);
      setDeleting(false);
      return;
    }

    await signOut();
    setDeleting(false);
    setMessage("Your account and associated personal data have been deleted.");
  };

  return (
    <main className="min-h-screen bg-[#f8f6ef] px-4 py-10">
      <article className="mx-auto max-w-2xl rounded-2xl border border-[#e5decf] bg-white p-6 shadow-sm sm:p-10">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-700">
          <Trash2 className="h-6 w-6" />
        </div>
        <h1 className="text-3xl font-bold text-[#173522]">Delete Your Mana Santa Account</h1>

        {!user ? (
          <div className="mt-6">
            <p className="text-sm leading-7 text-slate-700">Please sign in to delete your own account.</p>
            <Button asChild className="mt-5"><Link to="/auth" search={{ redirect: "/delete-account", mode: "signin" } as any}>Sign in</Link></Button>
          </div>
        ) : (
          <div className="mt-6">
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-900">
              <div className="mb-2 flex items-center gap-2 font-semibold"><AlertTriangle className="h-4 w-4" />Permanent account deletion</div>
              This permanently deletes your profile, addresses, cart, wishlist and account login. Delivered, cancelled or refunded order records may be retained in anonymized form for accounting and legal obligations. Active orders must be delivered or cancelled before deletion.
            </div>

            {message ? <p className="mt-5 rounded-lg bg-slate-100 p-3 text-sm text-slate-800" role="status">{message}</p> : null}

            <Button type="button" variant="destructive" className="mt-6" onClick={handleDelete} disabled={deleting}>
              {deleting ? "Deleting account..." : "Permanently Delete Account"}
            </Button>
          </div>
        )}

        <div className="mt-8 border-t pt-5 text-sm"><Link to="/privacy-policy" className="font-medium text-[#176B3A] underline">Read the Privacy Policy</Link></div>
      </article>
    </main>
  );
}
