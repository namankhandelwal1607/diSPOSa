import React, { useEffect, useState, useRef } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

function formatTime(s) {
  const m = Math.floor(s / 60);
  const ss = s % 60;
  return `${m}:${ss.toString().padStart(2, "0")}`;
}

const InboxView = ({ inbox, onExpired }) => {
  const [messages, setMessages] = useState([]);
  const [ttl, setTtl] = useState(inbox.expiresIn);
  const intervalRef = useRef();
  const pollRef = useRef();

  useEffect(() => {
    // countdown tick
    intervalRef.current = setInterval(() => {
      setTtl((t) => {
        if (t <= 1) {
          clearInterval(intervalRef.current);
          clearInterval(pollRef.current);
          onExpired();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    // poll messages every 2s
    async function fetchMessages() {
      try {
        const res = await fetch(`${API_BASE}/api/inboxes/${inbox.inboxId}/messages`);
        if (res.status === 404) {
          clearInterval(intervalRef.current);
          clearInterval(pollRef.current);
          onExpired();
          return;
        }
        const data = await res.json();
        setMessages(data.messages || []);
        if (data.ttlSeconds !== undefined) setTtl(data.ttlSeconds);
      } catch (err) {
        console.error("Poll error", err);
      }
    }

    fetchMessages();
    pollRef.current = setInterval(fetchMessages, 2000);

    return () => {
      clearInterval(intervalRef.current);
      clearInterval(pollRef.current);
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(inbox.emailAddress);
      alert("Copied to clipboard");
    } catch (e) {
      alert("Copy failed");
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 pt-16 pb-10">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight mb-3 text-gray-600">
          Your{" "}
          <span className="bg-gradient-to-r from-gray-600 via-gray-300 to-gray-600 bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(255,255,255,0.2)]">
            diSPOSa
          </span>{" "}
          Inbox
        </h1>
        <p className="text-gray-500 text-base">
          Temporary inbox to receive emails instantly.
          <br />
          <span className="text-gray-700 text-sm">Auto-refreshes every 2 seconds.</span>
        </p>
      </div>

      {/* Card */}
      <div className="rounded-2xl p-6 border border-gray-700 shadow-[0_0_30px_rgba(0,0,0,0.5)] bg-gradient-to-br from-[#1c1c1c] via-[#2a2a2a] to-[#1a1a1a] backdrop-blur-md">
        {/* Inbox Info */}
        <div className="flex items-center justify-between bg-gradient-to-br from-[#2b2b2b] via-[#242424] to-[#1f1f1f] rounded-xl p-3 mb-4 border border-gray-700 shadow-inner">
          <div className="flex flex-col">
            <span className="text-gray-400 text-xs">Inbox Address</span>
            <span className="text-gray-100 font-mono text-sm tracking-wide">
              {inbox.emailAddress}
            </span>
          </div>
          <button
            onClick={copyEmail}
            className="text-gray-400 hover:text-gray-100 transition text-sm"
            title="Copy inbox address"
          >
            Copy
          </button>
        </div>

        {/* TTL */}
        <div className="flex justify-between text-gray-400 text-sm mb-4">
          <span>Expires in</span>
          <span>{formatTime(ttl)}</span>
        </div>

        {/* Messages */}
        <div>
          {messages.length === 0 && (
            <div className="text-gray-500 text-center text-sm py-4">No messages yet</div>
          )}
          {messages.map((m) => (
            <div
              key={m.id}
              className="p-4 rounded-lg border border-gray-700 bg-[#1e1e1e] mb-3"
            >
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>{m.from}</span>
                <span>{new Date(m.receivedAt).toLocaleString()}</span>
              </div>
              <div className="text-gray-100 font-medium">{m.subject}</div>
              <pre className="text-gray-400 text-xs mt-2 whitespace-pre-wrap">
                {m.body}
              </pre>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function Withdraw() {
  const [expired, setExpired] = useState(false);
  const [inbox] = useState({
    inboxId: "demo123",
    emailAddress: "demo@disposa.mail",
    expiresIn: 600,
  });

  if (expired) {
    return (
      <div className="text-center text-gray-400 mt-20">
        <h2 className="text-2xl font-semibold mb-2">Inbox Expired</h2>
        <p>Your disposable inbox has expired. Please create a new one.</p>
      </div>
    );
  }

  return <InboxView inbox={inbox} onExpired={() => setExpired(true)} />;
}
