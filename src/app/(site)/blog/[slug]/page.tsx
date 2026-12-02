import { ArticleView } from "@/components/site/Articles";
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { return <ArticleView section="blog" slug={(await params).slug} />; }
