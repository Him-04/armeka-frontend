import { useState, useEffect, useRef } from "react";
import { Shield, Mic, MicOff, Send } from "lucide-react";

export default function ChatSidebar({ user }) {
  const [isListening, setIsListening] = useState(false);
  const [fromVoice, setFromVoice] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: `Hi ${user.name}! I'm your AI learning assistant. Ask questions about chapters, concepts, or assessments.`,
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("❌ Speech Recognition not supported. Use Chrome.");
    }
  }, []);

  const toggleVoice = () => {
    if (isListening || isTyping) return;

    if ("webkitSpeechRecognition" in window) {
      const recognition = new window.webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = "en-IN";

      recognition.start();
      setIsListening(true);

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.trim();
        setTextInput(transcript);
        setFromVoice(true);
        handleSend(transcript, true);
        setIsListening(false);
      };

      recognition.onerror = (event) => {
        console.error("Voice Error:", event.error);
        setIsListening(false);
      };

      recognition.onend = () => setIsListening(false);
    }
  };

  const handleSend = async (messageText, isVoice = false) => {
    const cleaned = messageText.trim();
    if (!cleaned || isTyping) return;

    if (["stop", "exit", "cancel"].includes(cleaned.toLowerCase())) {
      window.speechSynthesis.cancel();
      setMessages((prev) => [
        ...prev,
        { sender: "user", text: cleaned },
        { sender: "bot", text: "🔇 Voice stopped." },
      ]);
      setFromVoice(false);
      return;
    }

    setMessages((prev) => [...prev, { sender: "user", text: cleaned }]);
    setTextInput("");
    setFromVoice(isVoice);
    setIsTyping(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/ask-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: cleaned, inputMode: isVoice ? "voice" : "text" }),
      });

      const data = await res.json();
      const botReply = data.answer || "Sorry, I couldn't find an answer.";

      if (isVoice) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(botReply);
        utterance.lang = "en-IN";
        utterance.rate = 1.05;
        window.speechSynthesis.speak(utterance);
      }

      let typedText = "";
      setMessages((prev) => [...prev, { sender: "bot", text: typedText }]);

      const typeReply = () => {
        if (typedText.length < botReply.length) {
          typedText += botReply.charAt(typedText.length);
          setMessages((prev) => {
            const updated = [...prev];
            updated[updated.length - 1] = { sender: "bot", text: typedText };
            return updated;
          });
          setTimeout(typeReply, 25);
        } else {
          setIsTyping(false);
        }
      };
      typeReply();
    } catch (err) {
      console.error("❌ Error:", err);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Server error. Try again later." },
      ]);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        sender: "bot",
        text: `Hi ${user.name}! I'm your AI learning assistant. Ask questions about chapters, concepts, or assessments.`,
      },
    ]);
  };

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-emerald-50 to-teal-50">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
          AI Learning Assistant
        </h2>
        <p className="text-sm text-gray-600">Ask me about your training</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-3 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.sender === "bot" && (
              <div className="w-8 h-8 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-full flex items-center justify-center">
                <Shield className="h-4 w-4 text-white" />
              </div>
            )}
            <div
              className={`p-3 rounded-2xl text-sm max-w-[250px] ${
                msg.sender === "user"
                  ? "bg-emerald-600 text-white rounded-tr-sm"
                  : "bg-gray-100 text-gray-800 rounded-tl-sm"
              }`}
            >
              {msg.text}
            </div>
            {msg.sender === "user" && (
              <div className="h-8 w-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs font-medium">
                {user.name.charAt(0)}
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="text-sm text-gray-500 animate-pulse pl-2">🧠 Typing...</div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        {isListening && (
          <div className="mb-2 text-sm text-emerald-600 bg-emerald-50 p-2 rounded">
            🎙️ Listening... Speak now
          </div>
        )}
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <input
              value={textInput}
              disabled={isTyping}
              onChange={(e) => setTextInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSend(textInput, false);
              }}
              placeholder="Ask me anything..."
              className="w-full h-12 px-3 pr-12 border border-gray-300 rounded-md focus:ring-1 focus:ring-emerald-500"
            />
            <button
              onClick={() => handleSend(textInput, false)}
              disabled={!textInput.trim() || isTyping}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white hover:bg-emerald-100 h-8 w-8 rounded flex items-center justify-center"
            >
              <Send className="h-4 w-4 text-emerald-600" />
            </button>
          </div>
          <button
            onClick={toggleVoice}
            disabled={isTyping}
            className={`h-12 w-12 flex items-center justify-center rounded-md ${
              isListening
                ? "bg-red-500 hover:bg-red-600 text-white"
                : "border border-gray-300 hover:bg-gray-100"
            }`}
          >
            {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </button>
        </div>

        {/* Controls */}
        <div className="flex justify-between items-center mt-3">
          <div
            onClick={clearChat}
            className="text-xs text-gray-500 hover:text-emerald-600 cursor-pointer flex items-center gap-1"
          >
            🧹 Clear Chat
          </div>
          <button
            onClick={() => window.speechSynthesis.cancel()}
            className="text-xs text-red-500 hover:text-red-700"
          >
            🛑 Stop Voice
          </button>
        </div>
      </div>
    </div>
  );
}
