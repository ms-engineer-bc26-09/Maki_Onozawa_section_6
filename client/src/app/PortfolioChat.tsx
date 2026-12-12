"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export default function PortfolioChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "こんにちは。プロフィールや作品、スキルについてお気軽にご質問ください。",
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = input.trim();
    if (!question || isSending) return;

    const outgoingMessages = [
      ...messages,
      { role: "user" as const, content: question },
    ].slice(-12);
    setMessages(outgoingMessages);
    setInput("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: outgoingMessages }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "回答を取得できませんでした。");
      }

      setMessages((current) => [
        ...current,
        { role: "assistant" as const, content: data.answer },
      ].slice(-12));
    } catch (error) {
      console.error("Portfolio chat request failed:", error);
      setMessages((current) => [
        ...current,
        {
          role: "assistant" as const,
          content: "回答を取得できませんでした。時間をおいてもう一度お試しください。",
        },
      ].slice(-12));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[80]">
      {isOpen && (
        <section
          id="portfolio-chat"
          aria-label="ポートフォリオ案内チャット"
          className="mb-3 flex h-[min(32rem,75vh)] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-[#eadfd5] bg-white shadow-2xl"
        >
          <header className="bg-[#49676a] px-4 py-3 text-white">
            <h2 className="font-semibold">ポートフォリオ案内</h2>
            <p className="text-xs opacity-80">掲載情報をもとにお答えします</p>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto p-3" aria-live="polite">
            {messages.map((message, index) => (
              <div
                key={`${index}-${message.role}`}
                className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${
                  message.role === "user"
                    ? "ml-auto bg-[#d9a99a] text-white"
                    : "bg-[#f5f1ec] text-[#59483f]"
                }`}
              >
                {message.content}
              </div>
            ))}
            {isSending && <p className="text-xs text-gray-500">回答を作成しています…</p>}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t p-3">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={1200}
              placeholder="質問を入力"
              aria-label="質問"
              className="min-w-0 flex-1 rounded-full border px-3 py-2 text-sm text-gray-900 outline-none focus:border-[#49676a]"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              className="rounded-full bg-[#49676a] px-4 py-2 text-sm text-white disabled:opacity-50"
            >
              送信
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="portfolio-chat"
        onClick={() => setIsOpen((open) => !open)}
        className="ml-auto block rounded-full bg-[#49676a] px-5 py-3 font-medium text-white shadow-lg"
      >
        {isOpen ? "チャットを閉じる" : "質問する"}
      </button>
    </div>
  );
}
