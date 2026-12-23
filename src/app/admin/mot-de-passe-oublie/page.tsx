import Link from "next/link";
import { redirect } from "next/navigation";
import { loginLinkAvailable } from "@/lib/admin/accounts";
import { ForgotForm } from "./forgot-form";

export const metadata = { title: "Lien de connexion" };

export default function LinkPage() {
  if (!loginLinkAvailable()) redirect("/admin/login");
  return (
    <div className="mx-auto mt-10 max-w-sm rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">
      <h1 className="mb-1 font-serif text-3xl text-ink">Lien de connexion</h1>
      <p className="mb-6 text-sm text-stone">Saisissez votre adresse e-mail : vous recevrez un lien qui vous connecte directement à l’administration.</p>
      <ForgotForm />
      <p className="mt-6 text-center text-sm"><Link href="/admin/login" className="text-walnut underline underline-offset-4">Retour à la connexion</Link></p>
    </div>
  );
}
