import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send, User, Bot } from "lucide-react";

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
  timestamp: Date;
  /** Assinatura do servidor, só nas respostas da IA. */
  sig?: string;
}

const ChatSection = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: GREETING,
      isUser: false,
      timestamp: new Date()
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
      isUser: true,
      timestamp: new Date()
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
    setMessages(prev => [...prev, { id: Date.now() + 1, text: reply, isUser: false, timestamp: new Date(), sig }]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const clearChat = () => {
    conversationRef.current += 1;
    setMessages([
      {
        id: 1,
        text: GREETING,
        isUser: false,
        timestamp: new Date()
      }
    ]);
    setIsLoading(false);
  };

  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in">
            Converse com a minha IA
          </h2>
          <div className="w-20 h-1 primary-gradient mx-auto mb-8"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pergunte sobre minha experiência, meus projetos e as tecnologias que uso.
            Quem responde é uma IA que conhece o meu currículo.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-0 card-shadow animate-fade-in">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center text-lg">
                  <Bot className="w-5 h-5 mr-2 text-primary" />
                  IA do Lucas Sens
                </CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearChat}
                    className="text-muted-foreground hover:text-primary"
                  >
                    Limpar Chat
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              <div ref={listRef} aria-live="polite" className="h-96 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] p-4 rounded-2xl ${message.isUser
                          ? 'bg-primary text-primary-foreground ml-8'
                          : 'bg-secondary text-secondary-foreground mr-8'
                        }`}
                    >
                      <div className="flex items-start space-x-3">
                        {!message.isUser && (
                          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                            <Bot className="w-4 h-4 text-primary" />
                          </div>
                        )}
                        {message.isUser && (
                          <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center flex-shrink-0 mt-1">
                            <User className="w-4 h-4 text-primary-foreground" />
                          </div>
                        )}
                        <div className="flex-1">
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
                          <p className={`text-xs mt-2 opacity-70`}>
                            {formatTime(message.timestamp)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-secondary text-secondary-foreground p-4 rounded-2xl mr-8">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                          <Bot className="w-4 h-4 text-primary" />
                        </div>
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {messages.length === 1 && !isLoading && (
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTIONS.map((suggestion) => (
                      <Button key={suggestion} variant="outline" size="sm" className="rounded-full h-auto whitespace-normal text-left" onClick={() => sendMessage(suggestion)}>
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 border-t bg-secondary/20">
                <div className="flex space-x-3">
                  <input
                    type="text"
                    aria-label="Sua pergunta"
                    maxLength={MAX_CHARS}
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Pergunte sobre o Lucas..."
                    className="flex-1 min-w-0 p-3 border border-input rounded-full focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth resize-none"
                    disabled={isLoading}
                  />
                  <Button
                    aria-label="Enviar pergunta"
                    onClick={() => sendMessage()}
                    disabled={!inputMessage.trim() || isLoading}
                    className="px-6 rounded-full primary-gradient text-primary-foreground hover:opacity-90 transition-smooth"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="mt-3 text-xs text-muted-foreground text-center">
                  Respostas geradas por IA, que pode errar. Não envie dados pessoais.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ChatSection;