import { useState, useCallback, useRef } from 'react';
import { AzureOpenAI } from 'openai';
import type { Message } from '../types';

const client = new AzureOpenAI({
  endpoint: import.meta.env.VITE_AZURE_OPENAI_ENDPOINT as string,
  apiKey: import.meta.env.VITE_AZURE_OPENAI_KEY as string,
  apiVersion: '2025-01-01-preview',
  dangerouslyAllowBrowser: true,
});

const DEPLOYMENT = import.meta.env.VITE_AZURE_OPENAI_DEPLOYMENT as string;

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [streaming, setStreaming] = useState(false);
  const messagesRef = useRef<Message[]>([]);

  // Keep ref in sync so sendMessage closure sees latest messages
  const setMessagesSync = (updater: (prev: Message[]) => Message[]) => {
    setMessages((prev) => {
      const next = updater(prev);
      messagesRef.current = next;
      return next;
    });
  };

  const sendMessage = useCallback(async (text: string) => {
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: text,
    };
    const assistantId = crypto.randomUUID();
    const assistantMsg: Message = {
      id: assistantId,
      role: 'assistant',
      content: '',
    };

    setMessagesSync((prev) => [...prev, userMsg, assistantMsg]);
    setStreaming(true);

    try {
      // Build history from current state (ref) excluding the empty assistant placeholder
      const history = messagesRef.current
        .filter((m) => m.id !== assistantId)
        .map((m) => ({
          role: (m.role === 'error' ? 'assistant' : m.role) as
            | 'user'
            | 'assistant',
          content: m.content,
        }));

      const stream = await client.chat.completions.create({
        model: DEPLOYMENT,
        messages: history,
        stream: true,
      });

      for await (const chunk of stream) {
        const delta = chunk.choices[0]?.delta?.content ?? '';
        if (delta) {
          setMessagesSync((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? { ...m, content: m.content + delta }
                : m
            )
          );
        }
      }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : 'Error desconocido';
      setMessagesSync((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? { ...m, role: 'error', content: `Error: ${errMsg}` }
            : m
        )
      );
    } finally {
      setStreaming(false);
    }
  }, []);

  return { messages, streaming, sendMessage };
}
