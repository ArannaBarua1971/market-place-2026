"use client"

import * as React from "react"
import { ArrowUpIcon, LoaderCircleIcon, RotateCwIcon } from "lucide-react"
import { Streamdown } from "streamdown"

import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from "@/components/ui/input-group"
import { Message, MessageContent } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { askQuestionToGemini } from "@/lib/api/ChatbotApi"

type ChatItem = {
  id: string
  role: "user" | "assistant"
  text: string
}

export default function Chat() {
  const [messages, setMessages] = React.useState<ChatItem[]>([])
  const [input, setInput] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState("")

  const addMessage = (role: ChatItem["role"], text: string) =>
    setMessages((all) => [...all, { id: crypto.randomUUID(), role, text }])

  async function send(event: React.FormEvent) {
    event.preventDefault()
    const question = input.trim()
    if (!question || loading) return

    addMessage("user", question)
    setInput("")
    setError("")
    setLoading(true)

    let timer: ReturnType<typeof setTimeout> | undefined
    try {
      const res = await Promise.race([
        askQuestionToGemini(question),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(new Error("Timeout")), 30000)
        }),
      ])
      if (!res.ok || !res.data) throw new Error("No response")
      addMessage("assistant", res.data)
    } catch (err) {
      console.error(err)
      setError("No response from the server. Please try again.")
    } finally {
      clearTimeout(timer)
      setLoading(false)
    }
  }

  function reset() {
    setMessages([])
    setError("")
  }

  return (
    <div className="mx-auto flex h-200 w-full max-w-2xl flex-col gap-4 p-6">
      <header className="flex items-center justify-between">
        <h1 className="font-medium">New thread</h1>
        <Button variant="ghost" size="icon" aria-label="Reset" disabled={loading} onClick={reset}>
          <RotateCwIcon />
        </Button>
      </header>

      <div className="min-h-0 flex-1">
        {messages.length === 0 ? (
          <Empty className="h-full">
            <EmptyHeader>
              <EmptyTitle>What are you searching...</EmptyTitle>
              <EmptyDescription>Ask the assistant to do work easier.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <MessageScrollerProvider autoScroll>
            <MessageScroller>
              <MessageScrollerViewport>
                <MessageScrollerContent aria-busy={loading} className="gap-6">
                  {messages.map((message) => (
                    <MessageScrollerItem
                      key={message.id}
                      messageId={message.id}
                      scrollAnchor={message.role === "user"}
                    >
                      <ChatMessage message={message} />
                    </MessageScrollerItem>
                  ))}
                  {loading && (
                    <div role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
                      <LoaderCircleIcon className="size-4 animate-spin" />
                      Thinking...
                    </div>
                  )}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </MessageScrollerProvider>
        )}
      </div>

      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

      <form onSubmit={send}>
        <InputGroup>
          <InputGroupTextarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault()
                e.currentTarget.form?.requestSubmit()
              }
            }}
            placeholder="Ask the agent..."
            aria-label="Message"
          />
          <InputGroupAddon align="block-end">
            <InputGroupButton type="submit" variant="default" size="icon-sm" className="ml-auto" disabled={loading || !input.trim()}>
              <ArrowUpIcon />
              <span className="sr-only">Send</span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>
    </div>
  )
}

function ChatMessage({ message }: { message: ChatItem }) {
  if (message.role === "user") {
    return (
      <Message align="end">
        <MessageContent>
          <Bubble align="end" variant="muted">
            <BubbleContent>{message.text}</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    )
  }

  return (
    <Message>
      <MessageContent>
        <Streamdown>{message.text}</Streamdown>
      </MessageContent>
    </Message>
  )
}