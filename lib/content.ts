
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content');

export type NavItem = {
    title: string;
    href: string;
    items?: NavItem[];
};

export async function getNavItems(): Promise<NavItem[]> {
    if (!fs.existsSync(CONTENT_DIR)) return [];

    const entries = fs.readdirSync(CONTENT_DIR, { withFileTypes: true });

    const navItems: NavItem[] = [];

    for (const entry of entries) {
        if (entry.isDirectory()) {
            const categoryPath = path.join(CONTENT_DIR, entry.name);
            const files = fs.readdirSync(categoryPath).filter(f => f.endsWith('.mdx'));

            const subItems: NavItem[] = files.map(file => {
                const filePath = path.join(categoryPath, file);
                const source = fs.readFileSync(filePath, 'utf-8');
                const { data } = matter(source);
                const slug = file.replace('.mdx', '');

                return {
                    title: data.title || slug,
                    href: `/${entry.name}/${slug}`,
                };
            });

            if (subItems.length > 0) {
                navItems.push({
                    title: entry.name,
                    href: `/${entry.name}`,
                    items: subItems,
                });
            }
        } else if (entry.name.endsWith('.mdx')) {
            // Root files (e.g. otm.mdx)
            const source = fs.readFileSync(path.join(CONTENT_DIR, entry.name), 'utf-8');
            const { data } = matter(source);
            const slug = entry.name.replace('.mdx', '');
            navItems.push({
                title: data.title || slug,
                href: `/general/${slug}`, // map root to general? or just /slug? Let's use /slug for root but generic handling is needed.
                // Simplified: everything in subfolders first.
            });
        }
    }

    return navItems;
}

export async function getContent(category: string, slug: string) {
    const filePath = path.join(CONTENT_DIR, category, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return null;

    const source = fs.readFileSync(filePath, 'utf-8');
    const { content, data } = matter(source);
    return { content, frontmatter: data };
}
