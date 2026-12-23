"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login } from "../actions";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { PasswordInput } from "@/components/ui/password-input";

export function LoginForm({ withLink }: { withLink: boolean }) {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="space-y-5">
      <Field label="Mot de passe" htmlFor="password" error={state?.error}>
        <PasswordInput id="password" name="password" autoComplete="current-password" required autoFocus aria-invalid={Boolean(state?.error)} />
      </Field>
      <Button type="submit" block disabled={pending}>{pending ? "Connexion…" : "Se connecter"}</Button>
      {withLink && (
        <p className="text-center text-sm">
          <Link href="/admin/mot-de-passe-oublie" className="text-walnut underline underline-offset-4">Recevoir un lien de connexion par e-mail</Link>
        </p>
      )}
    </form>
  );
}
