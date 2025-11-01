import React, { useEffect, useState, useRef } from "react";
import { Mail, Clock, Copy } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

function formatTime(s) {
  const m = Math.floor(s / 60);
  const ss = s % 60;
  return `${m}:${ss.toString().padStart(2, "0")}`;
}

export default function InboxView({ inbox, onExpired }) {
  const [messages, setMessages] = useState([]);
  const [ttl, setTtl] = useState(inbox.expiresIn);
  const intervalRef = useRef();
  const pollRef = useRef();
  const [copied, setCopied] = useState(false);

  // countdown + polling
  useEffect(() => {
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
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      alert("Copy failed");
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 pt-16 pb-10">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight mb-3 text-gray-600">
          Inbox for{" "}
          <span className="bg-gradient-to-r from-gray-600 via-gray-300 to-gray-600 bg-clip-text text-transparent">
            diSPOSa
          </span>
        </h1>
        <p className="text-gray-500 text-base">
          View your received emails below in real-time.
          <br />
          <span className="text-gray-700 text-sm">
            Secure, disposable and private.
          </span>
        </p>
      </div>

      {/* Metallic Card */}
      <div className="rounded-2xl p-6 border border-gray-700 shadow-[0_0_30px_rgba(0,0,0,0.5)] bg-gradient-to-br from-[#1c1c1c] via-[#2a2a2a] to-[#1a1a1a] backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,255,255,0.08)]">
        
        {/* Email Header */}
        <div className="flex items-center justify-between bg-gradient-to-br from-[#2b2b2b] via-[#242424] to-[#1f1f1f] rounded-xl p-3 mb-4 border border-gray-700 shadow-inner">
          <div className="flex items-center space-x-3">
            <Mail className="w-5 h-5 text-sky-400 drop-shadow-[0_0_6px_rgba(56,189,248,0.3)]" />
            <span className="text-gray-100 font-mono text-sm tracking-wide break-all">
              {inbox.emailAddress}
            </span>
          </div>
          <button
            onClick={copyEmail}
            className="text-gray-400 hover:text-gray-100 transition"
            title="Copy email"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>

        {copied && (
          <div className="text-emerald-400 text-sm mb-3 text-center transition">
            Copied to clipboard!
          </div>
        )}

        {/* Countdown */}
        <div className="flex items-center justify-center text-gray-400 text-sm mb-5">
          <Clock className="w-4 h-4 mr-2" />
          Expires in:{" "}
          <span className="ml-1 text-gray-100 font-mono">
            {formatTime(ttl)}
          </span>
        </div>

        {/* Messages Section */}
        <div className="bg-gradient-to-br from-[#1d1d1d] via-[#222] to-[#111] rounded-xl border border-gray-700 p-5 h-[26rem] overflow-y-auto shadow-inner">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <p className="text-sm mb-1">No messages yet</p>
              <p className="text-xs text-gray-600">Waiting for incoming emails...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className="border border-gray-700 rounded-xl p-4 bg-gradient-to-br from-[#232323] via-[#202020] to-[#1a1a1a] shadow-inner"
                >
                  <div className="flex justify-between items-center text-sm text-gray-400 mb-2">
                    <div className="truncate max-w-[60%]">
                      <span className="font-semibold text-gray-200">{m.from}</span>
                    </div>
                    <div>{new Date(m.receivedAt).toLocaleString()}</div>
                  </div>
                  <div className="text-gray-100 font-semibold mb-2">{m.subject}</div>
                  <pre className="text-gray-400 text-sm whitespace-pre-wrap overflow-x-auto">
                    {m.body}
                  </pre>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
