import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

interface MarkdownContentProps {
  content: string;
  className?: string;
}

/**
 * 渲染 AI 生成的 Markdown 内容。
 *
 * Args:
 *   content: Markdown 正文，支持 GFM 表格、列表、加粗和代码块。
 *   className: 外层样式扩展，用于适配不同页面间距。
 *
 * Returns:
 *   带统一暗色排版和横向表格滚动的 Markdown 视图。
 */
export function MarkdownContent({ content, className }: MarkdownContentProps) {
  return (
    <div className={cn("prose prose-sm prose-invert max-w-none text-foreground", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          table: ({ children }) => (
            <div className="my-3 overflow-x-auto rounded-lg border border-border/60">
              <table className="my-0 min-w-full">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="whitespace-nowrap bg-muted/40 px-3 py-2 text-left font-medium">{children}</th>
          ),
          td: ({ children }) => (
            <td className="whitespace-nowrap px-3 py-2 align-top">{children}</td>
          ),
          a: ({ children, href }) => (
            <a href={href} target="_blank" rel="noreferrer">
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
