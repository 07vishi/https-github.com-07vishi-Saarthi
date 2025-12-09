import { MobileShell } from "@/components/mobile-shell"
import { RecipeDetail } from "@/components/recipe-detail"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function RecipePage({ params }: PageProps) {
  const { id } = await params
  return (
    <MobileShell>
      <RecipeDetail id={id} />
    </MobileShell>
  )
}
