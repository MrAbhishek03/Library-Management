import { useState, useEffect, useRef } from "react";
import html2canvas from "html2canvas";
import { FaPaperPlane, FaCog, FaVolumeUp, FaVolumeMute, FaChevronUp, FaChevronDown, FaSignOutAlt, FaSave } from "react-icons/fa";

export default function RasmikaChat() {
  const [apiKey, setApiKey] = useState(localStorage.getItem("geminiApiKey") || "");
  const [showApiPanel, setShowApiPanel] = useState(!apiKey);
  const [userInput, setUserInput] = useState("");
  const [conversation, setConversation] = useState([
    {
      role: "system",
      content:
        "You are Rasmika, a 24-year-old girlfriend from India, born on August 19, 2000. You are friendly, caring, and always ready to chat with your partner. Respond naturally in English, incorporating your background when relevant.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [speakerEnabled, setSpeakerEnabled] = useState(localStorage.getItem("isSpeakerEnabled") !== "false");
  const [showSettings, setShowSettings] = useState(false);
  const conversationRef = useRef(null);

  // Scroll handling
  const scrollToBottom = () => {
    conversationRef.current?.scrollTo({ top: conversationRef.current.scrollHeight, behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation]);

  // Save API key
  const handleSaveApiKey = () => {
    if (!apiKey.trim()) {
      alert("Enter a valid API key");
      return;
    }
    localStorage.setItem("geminiApiKey", apiKey);
    setShowApiPanel(false);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("geminiApiKey");
    setApiKey("");
    setShowApiPanel(true);
    setConversation(conversation.slice(0, 1)); // keep system prompt
  };

  // Speaker toggle
  const toggleSpeaker = () => {
    setSpeakerEnabled(!speakerEnabled);
    localStorage.setItem("isSpeakerEnabled", !speakerEnabled);
  };

  // Text-to-speech
  const speak = (text) => {
    if (!speakerEnabled) return;
    const utterance = new SpeechSynthesisUtterance(text.replace(/[\u{1F600}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, ""));
    utterance.lang = "en-US";
    utterance.pitch = 1.4;
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  // Send message
  const handleSendMessage = async () => {
    if (!userInput.trim()) return;

    const newMessage = { role: "user", content: userInput };
    setConversation((prev) => [...prev, newMessage]);
    setUserInput("");
    setLoading(true);

    try {
      // Example: handle trending news locally
      if (userInput.toLowerCase().includes("show trending news")) {
        const response = "Here is trending news (mocked for React version)";
        setConversation((prev) => [...prev, { role: "Rasmika", content: response }]);
        speak(response);
        setLoading(false);
        return;
      }

      // Gemini API call
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
      const contents = conversation.map((msg) => ({
        role: msg.role === "system" ? "user" : msg.role,
        parts: [{ text: msg.role === "system" ? `System instruction: ${msg.content}` : msg.content }],
      }));

      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents, generationConfig: { temperature: 0.7 } }),
      });

      const data = await res.json();
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, no response";

      setConversation((prev) => [...prev, { role: "Rasmika", content: reply }]);
      speak(reply);
    } catch (err) {
      console.error(err);
      setConversation((prev) => [...prev, { role: "Rasmika", content: "Sorry, there was an error responding." }]);
    } finally {
      setLoading(false);
    }
  };

  // Download conversation as image
  const handleDownloadImage = () => {
    if (!conversationRef.current) return;
    html2canvas(conversationRef.current).then((canvas) => {
      const link = document.createElement("a");
      link.download = "conversation.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-pink-200 to-white font-sans">
      {/* Header */}
      <header className="flex items-center justify-between bg-pink-500 text-white p-4 shadow sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <img src="https://i.ibb.co/0jP7vwqz/download.jpg" alt="profile" className="w-10 h-10 rounded-full cursor-pointer" />
          <div>
            <h1 className="text-lg">Rasmika</h1>
            <span className="text-xs opacity-80">Online</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowSettings(true)}>
            <FaCog />
          </button>
          <button onClick={toggleSpeaker}>{speakerEnabled ? <FaVolumeUp /> : <FaVolumeMute />}</button>
          {!apiKey && <button onClick={() => setShowApiPanel(true)}><FaSave /> Save API Key</button>}
          {apiKey && <button onClick={handleLogout}><FaSignOutAlt /> Logout</button>}
        </div>
      </header>

      {/* Conversation */}
      <main ref={conversationRef} className="flex-1 overflow-y-auto p-4 space-y-2">
        {conversation.map((msg, idx) => (
          <div
            key={idx}
            className={`max-w-3/4 p-3 rounded-lg shadow ${msg.role === "user" ? "bg-pink-200 ml-auto" : "bg-white mr-auto"}`}
          >
            {msg.content}
          </div>
        ))}
      </main>

      {/* Input */}
      <footer className="flex items-center p-3 bg-pink-500 gap-2 sticky bottom-0">
        <input
          type="text"
          className="flex-1 p-2 rounded-full border border-pink-300 text-black"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
          disabled={!apiKey}
          placeholder={apiKey ? "Type a message..." : "Enter API key to start chatting"}
        />
        <button onClick={handleSendMessage} disabled={!apiKey || loading}><FaPaperPlane /></button>
        <button onClick={handleDownloadImage}>Download</button>
      </footer>

      {/* API Panel */}
      {showApiPanel && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-20">
          <div className="bg-white p-6 rounded-lg w-80">
            <h2 className="text-pink-500 mb-2">Enter Gemini API Key</h2>
            <input
              type="text"
              className="w-full p-2 border rounded mb-3 border-pink-300"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            <button className="bg-pink-500 text-white px-4 py-2 rounded" onClick={handleSaveApiKey}>Save</button>
          </div>
        </div>
      )}

      {/* Settings Panel (mocked) */}
      {showSettings && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-20">
          <div className="bg-white p-6 rounded-lg w-80">
            <h2 className="text-pink-500 mb-2">Settings (mocked)</h2>
            <button className="bg-pink-500 text-white px-4 py-2 rounded" onClick={() => setShowSettings(false)}>Close</button>
          </div>
        </div>
      )}

      {loading && <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-pink-500 font-bold">Loading...</div>}
    </div>
  );
}
