
import { getContent, getNavItems } from "@/lib/content";
import { MathRenderer } from "@/components/MathRenderer";
import { notFound } from "next/navigation";

// Generate static params for all known notes to enable static export if needed
export async function generateStaticParams() {
    const navItems = await getNavItems();
    const params = [];

    for (const item of navItems) {
        if (item.items) {
            for (const sub of item.items) {
                // href is /category/slug
                const parts = sub.href.split('/').filter(Boolean);
                if (parts.length === 2) {
                    params.push({ category: parts[0], slug: parts[1] });
                }
            }
        }
    }
    return params;
}

export default async function NotePage({ params }: { params: Promise<{ category: string; slug: string }> }) {
    const { category, slug } = await params;
    const note = await getContent(category, slug);

    if (!note) {
        return notFound();
    }

    return (
        <article className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header className="mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2 uppercase tracking-wider">
                    {category}
                </p>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100">
                    {note.frontmatter.title || slug}
                </h1>
                {note.frontmatter.date && (
                    <p className="text-sm text-gray-500 mt-2">Last updated: {note.frontmatter.date}</p>
                )}
            </header>

            <MathRenderer content={note.content} />
        </article>
    );
}
