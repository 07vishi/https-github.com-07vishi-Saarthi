import { VirtualTourDetail } from "@/components/virtual-tour-detail"

export default async function VirtualTourPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <VirtualTourDetail id={id} />
}
