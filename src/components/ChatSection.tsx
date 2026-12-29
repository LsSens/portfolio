import { useState, useRef, useEffect } from "react";

const GREETING =
  "Olá! Sou a IA do portfólio do Lucas Sens. Pergunte sobre a experiência, os projetos e as tecnologias dele.";
const FAILURE =
  "Não consegui responder agora. Tente de novo em instantes ou fale direto com o Lucas pela seção de contato.";
const SUGGESTIONS = [
  "Qual é a experiência do Lucas?",
  "Com quais tecnologias ele trabalha?",
  "O que ele faz quando não sabe algo?",
];
const MAX_CHARS = 400;

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  /** Assinatura do servidor, só nas respostas da IA. */
  sig?: string;
}

const ChatSection = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: GREETING,
      isUser: false
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const conversationRef = useRef(0);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async (question = inputMessage) => {
    const text = question.trim();
    if (!text || isLoading) return;
    const conversation = conversationRef.current;

    const newUserMessage: Message = {
      id: Date.now(),
      text,
      isUser: true
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInputMessage("");
    setIsLoading(true);

    let reply = FAILURE;
    let sig: string | undefined;
    try {
      const history = [...messages, newUserMessage]
        .filter((message) => message.isUser || message.sig)
        .slice(-8)
        .map((message) => ({
          role: message.isUser ? "user" : "assistant",
          content: message.text,
          sig: message.sig,
        }));
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = await response.json();
      if (typeof data.reply === "string") {
        reply = data.reply;
        sig = data.sig;
      }
    } catch {
      // Mantém a mensagem de falha.
    }

    // O visitante limpou o chat enquanto a resposta chegava.
    if (conversation !== conversationRef.current) return;
    setMessages(prev => [...prev, { id: Date.now() + 1, text: reply, isUser: false, sig }]);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    conversationRef.current += 1;
    setMessages([
      {
        id: 1,
        text: GREETING,
        isUser: false
      }
    ]);
    setIsLoading(false);
  };

  return (
    <section id="ia" className="on-cobalto section bg-cobalto text-white">
      <div className="wrap grid lg:grid-cols-12 gap-x-12 gap-y-10">
        <div className="lg:col-span-5">
          <h2 className="title-section">Pergunte à minha IA</h2>
          <p className="mt-5 text-lg leading-relaxed max-w-[46ch]">
            Ela conhece meu currículo e meus projetos, e só responde sobre isso.
          </p>
          <ul className="mt-8 space-y-3">
            {SUGGESTIONS.map((suggestion) => (
              <li key={suggestion}>
                <button type="button" className="link-light text-left text-lg" disabled={isLoading} onClick={() => sendMessage(suggestion)}>
                  {suggestion}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="on-papel lg:col-span-7 min-w-0 bg-white text-tinta rounded-md">
          <div ref={listRef} aria-live="polite" className="h-[24rem] overflow-y-auto p-5 md:p-7 space-y-5">
            {messages.map((message) => (
              <div key={message.id} className={message.isUser ? "flex justify-end" : ""}>
                <p
                  className={`whitespace-pre-wrap break-words leading-relaxed ${
                    message.isUser ? "bg-marca rounded-md px-4 py-3 max-w-[85%]" : "max-w-[58ch]"
                  }`}
                >
                  <span className="sr-only">{message.isUser ? "Você: " : "IA: "}</span>
                  {message.text}
                </p>
              </div>
            ))}
            {isLoading && <p className="text-tinta-suave">Escrevendo a resposta…</p>}
          </div>

          <div className="p-5 md:p-7 pt-0 md:pt-0">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                aria-label="Sua pergunta"
                maxLength={MAX_CHARS}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Escreva sua pergunta"
                className="field sm:flex-1 min-w-0"
              />
              <button
                type="button"
                onClick={() => sendMessage()}
                disabled={!inputMessage.trim() || isLoading}
                className="button button-cobalto"
              >
                Perguntar
              </button>
            </div>
            <div className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm text-tinta-suave">
              <p>A IA pode errar. Não envie dados pessoais.</p>
              {messages.length > 1 && (
                <button type="button" onClick={clearChat} className="link">Limpar conversa</button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatSection;
