"use client";
import { ChatPillProps } from "@/types/common";
import React from "react";
import { MarkdownRenderer } from "@/atoms/MarkDownRenderer";
import "../app/globals.css";

const ChatPill = ({ message }: ChatPillProps) => {
  const isUser = message.role == "user";

  const bubbleClass = `rounded-t-3xl p-4 max-w-xl inline-block whitescpace-pre-line font-medium text-white ${
    isUser
      ? "bg-primary mt-8 self-end rounded-bl-3xl"
      : "bg-cyan-950 self-start rounded-br-3xl"
  }`;

  const timeClass = `mx-4 mb-4 text-sm text-gray-300 ${
    isUser ? "self-end" : "self-start"
  }`;

  return (
    <div className="flex flex-col">
      <div className={bubbleClass}>
        <MarkdownRenderer content={message.content} />
      </div>
      <p className={timeClass}>{message.time}</p>
    </div>
  );
};
export default ChatPill;
