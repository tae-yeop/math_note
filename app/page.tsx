
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
          Advanced Math Notes
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A comprehensive collection of notes on Linear Algebra, Analysis, Algebra, and Probability Theory.
          Interactive, beautiful, and easy to navigate.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl mt-12 text-left">
        {[
          { title: "Linear Algebra", color: "bg-blue-50 border-blue-200 text-blue-700", href: "/LA" },
          { title: "Analysis", color: "bg-emerald-50 border-emerald-200 text-emerald-700", href: "/Analysis" },
          { title: "Algebra Theory", color: "bg-violet-50 border-violet-200 text-violet-700", href: "/Alge" },
          { title: "Probability", color: "bg-amber-50 border-amber-200 text-amber-700", href: "/Prob" },
        ].map((item) => (
          // Note: link to category not implemented yet, but Sidebar handles expanded state.
          // We can link to the first item or just the category if we implement category pages.
          // For now, let's link to the first known note if possible, or just the category root (which might 404 if not handled).
          // Let's assume we implement category index later or redirect.
          // For safety, let's just make them visual cards for now.

          <div key={item.title} className={`p-6 rounded-xl border ${item.color} dark:bg-opacity-10 dark:border-opacity-20 transition-all hover:scale-105`}>
            {/* <Link href={item.href} className="flex justify-between items-center"> */}
            <h3 className="text-lg font-semibold">{item.title}</h3>
            {/* <ArrowRight size={20} /> */}
            {/* </Link> */}
          </div>
        ))}
      </div>

      <div className="pt-8">
        <p className="text-sm text-gray-500">
          Select a topic from the sidebar to start reading.
        </p>
      </div>
    </div>
  );
}
