import type { Metadata } from "next";
import { Joins, Leaves, Levels, RoleMaker, StaffFAQ, StaffHero } from "@/components/staff/sections";
import { CTAFooter } from "@/components/home/cta-footer";

export const metadata: Metadata = {
  title: "Staff accounts: a login for everyone on your team | Seltrax",
  description:
    "Give each person their own login, choose which parts of your store they can open, and remove them in one click. Unlimited staff accounts, included in the Seltrax plan.",
  alternates: { canonical: "/staff-accounts" },
};

export default function StaffAccountsPage() {
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <StaffHero />
      <RoleMaker />
      <Joins />
      <Leaves />
      <Levels />
      <StaffFAQ />
      <CTAFooter />
    </main>
  );
}
