"use client";
import React, { useState } from "react";
import ChatContainer from "@/components/ChatContainer";
import Header from "@/components/Header";
import { Message } from "@/types/common";

export default function Home() {
  const [chatHistory, setChatHistory] = useState<Message[]>([]);

  const clear = () => {
    setChatHistory([]);
  };
  return (
    <div className="flex flex-col h-200">
      <Header handleClear={clear} />
      <ChatContainer
        chatHistory={chatHistory}
        setChatHistory={setChatHistory}
      />
    </div>
  );
}
