import { FormEvent, MouseEvent, useEffect, useRef, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { chatBot } from "../../../Redux Toolkit/Customer/AiChatBotSlice";
import PromptMessage from "./PromptMessage";
import ResponseMessage from "./ResponseMessage";

interface ChatBotProps {
  handleClose: (event: MouseEvent<HTMLButtonElement>) => void;
  productId?: number;
}

export default function ChatBot({ handleClose, productId }: ChatBotProps) {
  const dispatch = useAppDispatch();
  const [prompt, setPrompt] = useState("");
  const messagesRef = useRef<HTMLDivElement>(null);
  const { messages, loading, error } = useAppSelector((store) => store.aiChatBot);

  useEffect(() => {
    const container = messagesRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [messages, loading, error]);

  function sendPrompt(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.stopPropagation();
    const message = prompt.trim();
    if (!message || loading) return;
    dispatch(chatBot({ prompt: { prompt: message }, productId, userId: null }));
    setPrompt("");
  }

  return (
    <section className="mn-chat-panel" aria-label="MarketNest shopping assistant">
      <header className="mn-chat-header">
        <strong>MarketNest assistant</strong>
        <button className="mn-icon-button" type="button" aria-label="Close shopping assistant" onClick={handleClose}>
          <CloseIcon />
        </button>
      </header>
      <div className="mn-chat-messages" ref={messagesRef} aria-live="polite">
        <p>{productId ? "Ask about this product." : "Ask about your cart or order history."}</p>
        {messages.map((item, index) => item.role === "user" ? (
          <div key={index} className="self-end">
            <PromptMessage message={item.message} index={index} />
          </div>
        ) : (
          <div key={index} className="self-start"><ResponseMessage message={item.message} /></div>
        ))}
        {loading && <p role="status">Waiting for a response…</p>}
        {error && <p role="alert">{error}</p>}
      </div>
      <form className="mn-chat-entry" onSubmit={sendPrompt}>
        <input aria-label="Message" placeholder="Type a message" value={prompt} onChange={(event) => setPrompt(event.target.value)} />
        <button className="mn-button mn-button-primary" type="submit" aria-label="Send message" disabled={!prompt.trim() || loading}>
          <SendIcon fontSize="small" />
        </button>
      </form>
    </section>
  );
}
