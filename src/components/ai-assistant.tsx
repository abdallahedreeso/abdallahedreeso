import { useEffect, useMemo, useRef, useState } from "react";
import { Bot, Send, Sparkles, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { getAssistantResponse, type AssistantMessage } from "@/lib/assistant-engine";
import { usePortfolioActions } from "@/store/use-portfolio-store";

const suggestions = [
  "What projects did you build?",
  "Tell me about your experience",
  "How can I contact you?",
];

export function AIAssistant() {
  const { openWindow } = usePortfolioActions();
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const responseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hi! I can help you explore Abdallah's experience, projects, skills, and contact details.",
    },
  ]);

  const lastAssistantAction = useMemo(
    () => messages[messages.length - 1]?.action,
    [messages]
  );

  useEffect(() => {
    return () => {
      if (responseTimerRef.current) clearTimeout(responseTimerRef.current);
    };
  }, []);

  const ask = (value: string) => {
    const question = value.trim();
    if (!question || isTyping) return;
    const response = getAssistantResponse(question);
    setMessages((current) => [
      ...current,
      { id: `${Date.now()}-user`, role: "user", content: question },
    ]);
    setInput("");
    setIsTyping(true);

    responseTimerRef.current = setTimeout(() => {
      setMessages((current) => [
        ...current,
        { id: `${Date.now()}-assistant`, role: "assistant", ...response },
      ]);
      setIsTyping(false);
      responseTimerRef.current = null;
    }, 1400);
  };

  return (
    <section className="flex h-full min-h-0 flex-col gap-4" aria-label="AI portfolio assistant">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-border/70 bg-background/30 p-3">
        <div className="custom-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto pr-1" aria-live="polite">
          {messages.map((message) => (
            <div key={message.id} className={cn("flex gap-2", message.role === "user" && "justify-end")}>
              {message.role === "assistant" && <Bot className="mt-1 h-4 w-4 shrink-0 text-cyan-500" />}
              <div className={cn("max-w-[85%] rounded-xl px-3 py-2 text-sm", message.role === "user" ? "bg-cyan-500 text-white" : "bg-muted/70")}>
                {message.content}
                {message.action && (
                  <Button variant="link" size="sm" className="mt-1 h-auto px-0 text-cyan-600 dark:text-cyan-300" onClick={() => openWindow(message.action!)}>
                    Open {message.action} window
                  </Button>
                )}
              </div>
              {message.role === "user" && <UserRound className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2" role="status" aria-label="Assistant is typing">
              <Bot className="mt-1 h-4 w-4 shrink-0 text-cyan-500" />
              <div className="flex items-center gap-1 rounded-xl bg-muted/70 px-4 py-3">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-500"
                    style={{ animationDelay: `${dot * 150}ms` }}
                  />
                ))}
              </div>
            </div>
          )}

          {messages.length === 1 && !isTyping && (
            <div className="flex flex-wrap gap-2 pt-2">
              {suggestions.map((suggestion) => <Button key={suggestion} variant="outline" size="sm" disabled={isTyping} onClick={() => ask(suggestion)}>{suggestion}</Button>)}
            </div>
          )}
        </div>

        {lastAssistantAction && <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground"><Sparkles className="h-3 w-3 text-cyan-500" /> You can open the related window from the answer.</p>}

        <form className="mt-3 flex shrink-0 gap-2 border-t border-border/60 pt-3" onSubmit={(event) => { event.preventDefault(); ask(input); }}>
          <Input value={input} onChange={(event) => setInput(event.target.value)} disabled={isTyping} placeholder={isTyping ? "Assistant is typing..." : "Ask about the portfolio..."} aria-label="Ask the portfolio assistant" />
          <Button type="submit" size="icon" disabled={isTyping || !input.trim()} aria-label="Send question"><Send className="h-4 w-4" /></Button>
        </form>
      </div>
    </section>
  );
}
