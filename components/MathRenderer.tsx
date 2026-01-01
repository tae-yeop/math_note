
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export function MathRenderer({ content }: { content: string }) {
    return (
        <div className="prose prose-slate dark:prose-invert max-w-none">
            <ReactMarkdown
                remarkPlugins={[remarkMath]}
                rehypePlugins={[rehypeKatex]}
                components={{
                    // Optional: Custom components for code blocks etc.
                    code(props) {
                        const { children, className, node, ...rest } = props
                        const match = /language-(\w+)/.exec(className || '')
                        return match ? (
                            <pre className={className}>
                                <code>{children}</code>
                            </pre>
                        ) : (
                            <code className={className} {...rest}>
                                {children}
                            </code>
                        )
                    },
                    img(props) {
                        return (
                            <img
                                {...props}
                                className="max-w-full h-auto my-4 rounded-lg border border-gray-200 dark:border-gray-800"
                            />
                        );
                    }
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
}
