import { getTranslations } from "next-intl/server";

export default async function Home() {
  const t = await getTranslations("Hero");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl font-bold">{t("title")}</h1>

      <p className="max-w-xl text-lg">{t("description")}</p>
    </main>
  );
}
