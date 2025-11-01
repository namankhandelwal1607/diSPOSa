// import React, { useState } from 'react';
// import { RefreshCw, Copy, Mail, Inbox } from 'lucide-react';

// const Stake = () => {
//   const [copied, setCopied] = useState(false);
//   const [email, setEmail] = useState("example@disposa.email");

//   const handleCopy = async () => {
//     await navigator.clipboard.writeText(email);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 1500);
//   };

//   return (
//     <div className="max-w-2xl mx-auto px-4 pt-16 pb-10">
//       {/* Header */}
//       <div className="text-center mb-10">
//         <h1 className="text-4xl font-extrabold tracking-tight mb-3 text-gray-600">
//           Temp Mail for{" "}
//           <span className="bg-gradient-to-r from-gray-600 via-gray-300 to-gray-600 bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(255,255,255,0.2)]">
//             diSPOSa
//           </span>
//         </h1>
//         <p className="text-gray-500 text-base">
//           Quick. Private. Disposable.
//           <br />
//           <span className="text-gray-700 text-sm">
//             Mail that lives fast and dies young
//           </span>
//         </p>
//       </div>

//       {/* Metallic Card */}
//       <div className="rounded-2xl p-6 border border-gray-700 shadow-[0_0_30px_rgba(0,0,0,0.5)] bg-gradient-to-br from-[#1c1c1c] via-[#2a2a2a] to-[#1a1a1a] backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,255,255,0.08)]">
//         {/* Email Display */}
//         <label className="block text-sm font-medium text-gray-400 mb-3">
//           Your Temporary Email
//         </label>
//         <div className="flex items-center justify-between bg-gradient-to-br from-[#2b2b2b] via-[#242424] to-[#1f1f1f] rounded-xl p-3 mb-4 border border-gray-700 shadow-inner">
//           <div className="flex items-center space-x-3">
//             <Mail className="w-5 h-5 text-sky-400 drop-shadow-[0_0_6px_rgba(56,189,248,0.3)]" />
//             <span className="text-gray-100 font-mono text-sm tracking-wide">
//               {email}
//             </span>
//           </div>
//           <div className="flex items-center space-x-2">
//             <button
//               onClick={handleCopy}
//               className="text-gray-400 hover:text-gray-100 transition"
//               title="Copy email"
//             >
//               <Copy className="w-4 h-4" />
//             </button>
//             <button
//               className="text-gray-400 hover:text-gray-100 transition"
//               title="Refresh inbox"
//             >
//               <RefreshCw className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//         {copied && (
//           <div className="text-emerald-400 text-sm mb-3 text-center transition">
//             Copied to clipboard!
//           </div>
//         )}
//         <div className="flex justify-between items-center mb-3 text-center">
//           <span className="text-sm text-gray-200 text-center">Rules to eat a diSPOSa!!</span>
//         </div>

//         <div className="bg-gradient-to-br from-[#1d1d1d] via-[#222] to-[#111] rounded-xl border border-gray-700 p-5 h-64 overflow-y-auto backdrop-blur-sm shadow-inner">
//           <div className="flex flex-col items-center justify-center h-full text-gray-500">
//             <p className="text-sm">Use for legal purposes only</p>
//             <p className="text-sm">E-mails are temporary</p>
//             <p className="text-sm">No acoount recovery</p>
//             <p className="text-sm">We don't log or track you</p>
//             <p className="text-sm">The time is ticking ,be quick</p>

//           </div>
//         </div>

//         {/* Connect Button */}
//         <button
//           className="w-full mt-6 py-3 bg-gradient-to-r from-[#3b82f6] via-[#60a5fa] to-[#93c5fd] text-gray-900 font-semibold rounded-xl hover:from-[#60a5fa] hover:to-[#bfdbfe] transition-all duration-300 shadow-[0_0_25px_rgba(96,165,250,0.3)] hover:shadow-[0_0_35px_rgba(147,197,253,0.4)]"
//         >
//           Cook me a diSPOSa
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Stake;
import React, { useState, useEffect } from 'react';
import { RefreshCw, Copy, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';  // 🔹 for navigation

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

const Stake = () => {
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("example@disposa.email");
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [inboxInfo, setInboxInfo] = useState(null);
  const navigate = useNavigate();  // 🔹 hook to redirect

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  useEffect(() => {
    if (timeLeft === 0 && email !== "example@disposa.email") {
      alert("Your disposable email has expired!");
      setEmail("example@disposa.email");
      setInboxInfo(null);
    }
  }, [timeLeft, email]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const createInbox = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/inboxes`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to create inbox');
      const data = await res.json();

      console.log("Created Inbox:", data);
      setInboxInfo(data);
      
      if (data.emailAddress) setEmail(data.emailAddress);
      else if (data.address) setEmail(data.address);
      else setEmail("unknown@disposa.email");

      setTimeLeft(data.expiresIn || 600);
    } catch (err) {
      console.error(err);
      alert("Error creating inbox");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 redirect to inbox view page, passing inbox info as state
  const goToInbox = () => {
    if (inboxInfo) {
      navigate("/inbox", { state: { inbox: inboxInfo } });
    } else {
      alert("Please create a disposable inbox first!");
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 pt-16 pb-10">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight mb-3 text-gray-600">
          Temp Mail for{" "}
          <span className="bg-gradient-to-r from-gray-600 via-gray-300 to-gray-600 bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(255,255,255,0.2)]">
            diSPOSa
          </span>
        </h1>
        <p className="text-gray-500 text-base">
          Quick. Private. Disposable.
          <br />
          <span className="text-gray-700 text-sm">
            Mail that lives fast and dies young
          </span>
        </p>
      </div>

      {/* Metallic Card */}
      <div className="rounded-2xl p-6 border border-gray-700 shadow-[0_0_30px_rgba(0,0,0,0.5)] bg-gradient-to-br from-[#1c1c1c] via-[#2a2a2a] to-[#1a1a1a] backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,255,255,0.08)]">
        
        {/* Email Display */}
        <label className="block text-sm font-medium text-gray-400 mb-3">
          Your Temporary Email
        </label>
        <div className="flex items-center justify-between bg-gradient-to-br from-[#2b2b2b] via-[#242424] to-[#1f1f1f] rounded-xl p-3 mb-4 border border-gray-700 shadow-inner">
          <div className="flex items-center space-x-3">
            <Mail className="w-5 h-5 text-sky-400 drop-shadow-[0_0_6px_rgba(56,189,248,0.3)]" />
            <span className="text-gray-100 font-mono text-sm tracking-wide">
              {email}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="text-gray-400 hover:text-gray-100 transition"
              title="Copy email"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              onClick={createInbox}
              disabled={loading}
              className="text-gray-400 hover:text-gray-100 transition"
              title="Refresh inbox"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {copied && (
          <div className="text-emerald-400 text-sm mb-3 text-center transition">
            Copied to clipboard!
          </div>
        )}

        {/* Rules Section */}
<div className="flex justify-between items-center mb-4">
  <h2 className="text-sm font-semibold text-gray-200 tracking-wide">
    🍽️ Rules to eat a diSPOSa!!
  </h2>
  {timeLeft > 0 && (
    <span className="text-sm text-gray-400 font-mono">
      {formatTime(timeLeft)}
    </span>
  )}
</div>

<div className="bg-gradient-to-br from-[#1a1a1a] via-[#222] to-[#111] rounded-xl border border-gray-700 p-5 backdrop-blur-sm shadow-inner">
  <ul className="list-disc list-inside space-y-2 text-gray-400 text-sm leading-relaxed">
    <li className="hover:text-gray-200 transition">Use for legal purposes only</li>
    <li className="hover:text-gray-200 transition">E-mails are temporary</li>
    <li className="hover:text-gray-200 transition">No account recovery available</li>
    <li className="hover:text-gray-200 transition">We don’t log or track you</li>
    <li className="hover:text-gray-200 transition">The clock is ticking — be quick!</li>
  </ul>
</div>


        {/* Create Inbox Button */}
        <button
          onClick={createInbox}
          disabled={loading}
          className="w-full mt-6 py-3 bg-gradient-to-r from-[#3b82f6] via-[#60a5fa] to-[#93c5fd] text-gray-900 font-semibold rounded-xl hover:from-[#60a5fa] hover:to-[#bfdbfe] transition-all duration-300 shadow-[0_0_25px_rgba(96,165,250,0.3)] hover:shadow-[0_0_35px_rgba(147,197,253,0.4)]"
        >
          {loading ? "Cooking your diSPOSa..." : "Cook me a diSPOSa"}
        </button>

        {/* 🔹 New button to go to InboxView */}
        <button
          onClick={goToInbox}
          className="w-full mt-4 py-3 bg-gradient-to-r from-[#10b981] via-[#34d399] to-[#6ee7b7] text-gray-900 font-semibold rounded-xl hover:from-[#34d399] hover:to-[#a7f3d0] transition-all duration-300 shadow-[0_0_25px_rgba(16,185,129,0.3)] hover:shadow-[0_0_35px_rgba(110,231,183,0.4)]"
        >
          View Inbox
        </button>
      </div>
    </div>
  );
};

export default Stake;
