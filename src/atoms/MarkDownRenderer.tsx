import React, { FC } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

type MarkdownRendererProps = {
  content: string;
};

export const MarkdownRenderer: FC<MarkdownRendererProps> = ({ content }) => (
  <Markdown rehypePlugins={[remarkGfm]}>{content}</Markdown>
);
