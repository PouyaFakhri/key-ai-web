'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Send, 
  Copy, 
  RotateCcw,
  Paperclip,
  User,
  Bot
} from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addMessage, setLoading } from '../store/slices/chatSlice';
import { t } from '../lib/i18n';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import TimeDisplay from './TimeDisplay'; // کامپوننت کلاینت برای زمان

export function ChatInterface() {
  const dispatch = useAppDispatch();
  const { messages, isLoading } = useAppSelector((state) => state.chat);
  const language = useAppSelector((state) => state.language.current);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = useCallback(async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };

    dispatch(addMessage(userMessage));
    setInput('');
    dispatch(setLoading(true));

    try {
      setTimeout(() => {
        const aiMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant' as const,
          content: language === 'fa' 
            ? `من پیام شما را دریافت کردم: "${userMessage.content}". این یک پاسخ نمونه است. برای عملکرد واقعی، باید به یک API هوش مصنوعی متصل شوید.`
            : `I received your message: "${userMessage.content}". This is a mock response. For real functionality, you need to connect to an AI API.`,
          timestamp: new Date().toISOString(),
        };
        dispatch(addMessage(aiMessage));
        dispatch(setLoading(false));
      }, 1000);
    } catch (error) {
      console.error('Failed to send message:', error);
      dispatch(setLoading(false));
    }
  }, [input, isLoading, dispatch, language]);

  const handleCopyMessage = useCallback(async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      // می‌توانید toast اضافه کنید
    } catch (error) {
      console.error('Failed to copy message:', error);
    }
  }, []);

  const handleRegenerate = useCallback((messageId: string) => {
    console.log('Regenerate message:', messageId);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  return (
    <div className="space-y-4">
      {/* Chat Messages */}
      <Card className="border-border shadow-sm">
        <ScrollArea className="h-[500px] p-6">
          <div className="space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <Avatar className={`h-8 w-8 shrink-0 ${message.role === 'user' ? 'bg-blue-500' : 'bg-purple-500'}`}>
                  <AvatarFallback className="bg-transparent text-white">
                    {message.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </AvatarFallback>
                </Avatar>

                <div className={`flex-1 space-y-2 ${message.role === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                  <div 
                    className={`inline-block max-w-[80%] rounded-xl px-4 py-3 shadow-sm ${
                      message.role === 'user'
                        ? 'bg-blue-500 text-white'
                        : 'bg-card border border-border'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                  </div>

                  <div className={`flex items-center gap-2 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    {/* زمان فقط در کلاینت رندر می‌شود */}
                    <TimeDisplay 
                      timestamp={message.timestamp} 
                      locale={language === 'fa' ? 'fa-IR' : 'en-US'} 
                    />

                    {message.role === 'assistant' && (
                      <div className="flex items-center gap-1">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-6 px-2"
                          onClick={() => handleCopyMessage(message.content)}
                          aria-label={language === 'fa' ? 'کپی پیام' : 'Copy message'}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-6 px-2"
                          onClick={() => handleRegenerate(message.id)}
                          aria-label={language === 'fa' ? 'تولید مجدد' : 'Regenerate'}
                        >
                          <RotateCcw className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3">
                <Avatar className="h-8 w-8 bg-purple-500">
                  <AvatarFallback className="bg-transparent text-white">
                    <Bot className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-card border border-border rounded-xl px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>
      </Card>

      {/* Input Area */}
      <Card className="border-border shadow-sm">
        <CardContent className="p-4">
          <div className="space-y-3">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={language === 'fa' ? 'پیام خود را اینجا بنویسید...' : 'Type your message here...'}
              disabled={isLoading}
              className="min-h-[80px] resize-none border-none bg-transparent focus-visible:ring-0"
              onKeyDown={handleKeyDown}
            />
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-8"
                aria-label={language === 'fa' ? 'افزودن پیوست' : 'Attach file'}
              >
                <Paperclip className="h-4 w-4 mr-2" />
                {language === 'fa' ? 'پیوست' : 'Attach'}
              </Button>
              <Button 
                onClick={handleSend} 
                disabled={isLoading || !input.trim()}
                className="h-9 px-4 bg-blue-500 hover:bg-blue-600 text-white"
                aria-label={language === 'fa' ? 'ارسال پیام' : 'Send message'}
              >
                {language === 'fa' ? 'ارسال' : 'Send'}
                <Send className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}