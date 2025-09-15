"use client";
import { TextInputProps } from "@/types/common";
import React, { useState, useEffect, useRef } from "react";
import Sentry from "react-activity/dist/Sentry";
import "react-activity/dist/Sentry.css";
import { FaCircleArrowUp } from "react-icons/fa6";

const TextInput = ({ handleSendButton, isLoading }: TextInputProps) => {
  const [text, setText] = useState("");
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const onValueChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const userMessage = e.target.value;
    const sanitizedMessage = userMessage.replace(/^[\s\W]+/, "");
    setText(sanitizedMessage);
  };
  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    setText("");
    handleSendButton(text);
  };

  const keyDownHandler = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key == "Enter" && !e.shiftKey) {
      !isLoading ? handleSubmit(e) : e.preventDefault();
    }
  };

  useEffect(() => {
    const textArea = textAreaRef.current;
    if (textArea) {
      textArea.style.height = "auto";
      textArea.style.height = `${textArea.scrollHeight}px`;
    }
  }, [text]);

  return (
    <div className="w-full max-w-xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="flex border border-tertiary rounded-4xl p-2 pl-6 gap-5"
      >
        <textarea
          placeholder="Hello, how can I help you today?"
          className="w-full text-white placeholder-grey py-2 focus:outline-none text-wrap max-h-40 resize-none scrollbar-hide"
          onChange={onValueChange}
          value={text}
          style={{ caretColor: "#6FBA44" }}
          rows={1}
          ref={textAreaRef}
          onKeyDown={keyDownHandler}
        />
        {isLoading ? (
          <Sentry color="white" size={16} className="m-1" />
        ) : text ? (
          <button
            className="text-primary cursor-pointer hover:brightness-150 active:brightness-100"
            type="submit"
          >
            <FaCircleArrowUp className="w-8 h-8" />
          </button>
        ) : null}
      </form>
    </div>
  );
};
export default TextInput;
