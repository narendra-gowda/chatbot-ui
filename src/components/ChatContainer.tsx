"use client";
import React, { useCallback, useState } from "react";
import TextInput from "./TextInput";
import ChatHistory from "./ChatHistory";
import { chatCompletion } from "@/app/api/route";
import { ChatContainerProps, Message } from "@/types/common";
import { getCurrentTime } from "@/utils/dateTime";

const ChatContainer = ({ chatHistory, setChatHistory }: ChatContainerProps) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = useCallback(
    async (message: string) => {
      const sanitizedMessage = message.trim();
      if (!sanitizedMessage) return;
      const history: Message[] = [
        ...chatHistory,
        {
          role: "user",
          content: sanitizedMessage,
          time: getCurrentTime(),
        },
      ];
      setLoading(true);
      setChatHistory(history);

      try {
        const response: any = await chatCompletion(sanitizedMessage);
        if (response) {
          const reply = {
            role: response.role,
            content: response.content || "No response",
            time: getCurrentTime(),
          };
          setChatHistory((prev) => [...prev, reply]);
        }
      } catch (error) {
        console.log("Something went wrong with request", error);
      } finally {
        setLoading(false);
      }
    },
    [chatHistory]
  );

  return (
    <div className="flex px-10 pb-10 size-full gap-10 flex-col">
      <ChatHistory messages={chatHistory} isLoading={loading} />
      <TextInput handleSendButton={handleSubmit} isLoading={loading} />
    </div>
  );
};
export default ChatContainer;
