import React, { useEffect, useRef } from "react";
import ChatPill from "./ChatPill";
import Bounce from "react-activity/dist/Bounce";
import "react-activity/dist/Bounce.css";
import { ChatHistoryProps, Message } from "@/types/common";

const ChatHistory = ({ messages, isLoading }: ChatHistoryProps) => {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="h-full overflow-y-auto scrollbar-hide mx-auto w-full max-w-3xl">
      {messages.map(
        (msg: Message, index: number) =>
          msg.content !== "" && <ChatPill key={index} message={msg} />
      )}
      <Bounce
        color="#6FBA44"
        animating={isLoading}
        className="rounded-t-3xl p-4 bg-cyan-950 rouned-br-3xl"
      />
      <div ref={bottomRef} />
    </div>
  );
};
export default ChatHistory;
