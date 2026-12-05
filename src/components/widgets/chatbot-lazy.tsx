"use client";

import dynamic from "next/dynamic";

const Chatbot = dynamic(() => import("@/components/widgets/chatbot").then((m) => m.Chatbot), {
  ssr: false,
});

export function ChatbotLazy() {
  return <Chatbot />;
}