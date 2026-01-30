import NewsDetail from "@/components/features/news/NewsDetail";
import MainLayout from "@/layout/MainLayout";


interface Props {
  params: Promise<{ id: string; slug: string }>;
}
export default async function Page({ params }: Props) {
  const paramsId = await params;
  return (
    <MainLayout>
      <NewsDetail id={parseInt(paramsId.id)} />
    </MainLayout>
  );
}

export async function generateMetadata({ params }: Props) {
  const paramsId = await params;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/article/${parseInt(
      paramsId.id
    )}`
  );

  if (!res.ok) {
    return {
      title: "Berita tidak ditemukan",
    };
  }
  const data = await res.json();
  const article = data.data;

  return {
    title: article.title,
    openGraph: {
      title: article.title,
      images: [
        {
          url: article?.article_images?.[0]?.image || "/images/default.jpg",
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      images: [article?.article_images?.[0]?.image || "/images/default.jpg"],
    },
  };
}
