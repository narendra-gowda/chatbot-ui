export interface Message {
    role: "system" | "user" | "assistant" | "developer";
    content: string;
    time: string;
}

export interface ChatContainerProps {
    chatHistory: Message[];
    setChatHistory: React.Dispatch<React.SetStateAction<Message[]>>;
}

export interface ChatHistoryProps {
    messages: Message[];
    isLoading: boolean;
}

export interface ChatPillProps {
    message: Message;
}

export interface TextInputProps {
    handleSendButton: (message: string) => void;
    isLoading: boolean;
}

export interface HeaderProps {
    handleClear: () => void;
}