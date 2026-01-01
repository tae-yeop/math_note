
'use client';

import { NavItem } from '@/lib/content';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronDown, BookOpen } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';

function NavGroup({ item }: { item: NavItem }) {
    const [isOpen, setIsOpen] = useState(true);
    const pathname = usePathname();

    return (
        <div className="mb-4">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center w-full px-2 py-1 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
            >
                {isOpen ? <ChevronDown size={16} className="mr-1" /> : <ChevronRight size={16} className="mr-1" />}
                {item.title}
            </button>

            {isOpen && item.items && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="ml-4 mt-1 space-y-1 border-l border-gray-200 dark:border-gray-800"
                >
                    {item.items.map((subItem) => {
                        const isActive = pathname === subItem.href;
                        return (
                            <Link
                                key={subItem.href}
                                href={subItem.href}
                                className={clsx(
                                    "block px-4 py-1.5 text-sm transition-colors border-l -ml-px",
                                    isActive
                                        ? "text-blue-600 border-blue-600 font-medium bg-blue-50 dark:bg-blue-900/10 dark:text-blue-400 dark:border-blue-400"
                                        : "text-gray-600 hover:text-gray-900 hover:border-gray-400 dark:text-gray-400 dark:hover:text-gray-100 dark:hover:border-gray-600 border-transparent"
                                )}
                            >
                                {subItem.title}
                            </Link>
                        );
                    })}
                </motion.div>
            )}
        </div>
    );
}

export function Sidebar({ items }: { items: NavItem[] }) {
    return (
        <aside className="w-64 h-screen sticky top-0 overflow-y-auto border-r border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 p-6 hidden md:block">
            <div className="flex items-center mb-8 px-2">
                <BookOpen className="w-6 h-6 mr-2 text-blue-600" />
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                    Math Notes
                </h1>
            </div>

            <nav>
                {items.map((item) => (
                    <NavGroup key={item.href} item={item} />
                ))}

                {/* Helper link for root */}
                <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
                    <Link href="/" className="text-sm text-gray-500 hover:text-gray-900 dark:hover:text-gray-100">
                        Home
                    </Link>
                </div>
            </nav>
        </aside>
    );
}
