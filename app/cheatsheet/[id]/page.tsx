// /app/cheatsheet/[id]/page.tsx
import { getCheatsheetById } from "@/lib/cheatsheets-data";
import { notFound } from "next/navigation";
import CheatsheetDetailClient from "./CheatsheetDetailClient";

// Server Component
interface PageProps {
  params: { id: string }; // server receives plain id
}

export default async function CheatsheetDetailPage({ params }: PageProps) {
  const cheatsheet = await getCheatsheetById(params.id);

  if (!cheatsheet) notFound();

  // Pass the fetched data to the client component
  return <CheatsheetDetailClient cheatsheet={cheatsheet} />;
}
