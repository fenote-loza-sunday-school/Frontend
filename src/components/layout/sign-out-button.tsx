"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { authApi } from "@/features/auth";

export function SignOutButton({ fullWidth = true }: { fullWidth?: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const onClick = async () => {
    setPending(true);
    try {
      await authApi.logout();
    } finally {
      router.replace("/login");
      router.refresh();
    }
  };
  return (
    <Button variant="secondary" fullWidth={fullWidth} loading={pending} onClick={onClick}>
      {pending ? null : <Icon name="logout" size={18} />}
      {pending ? t("auth.signingOut") : t("nav.signOut")}
    </Button>
  );
}
