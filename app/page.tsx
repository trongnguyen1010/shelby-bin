"use client";

import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [blobId, setBlobId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!text) return;
    setLoading(true);
    setError(null);
    setBlobId(null);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to upload to Shelby");
      }

      setBlobId(data.blobId || data.id || "Success! (blob ID not explicitly returned)");
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 flex flex-col items-center py-12 px-4 selection:bg-purple-500/30">
      <div className="w-full max-w-3xl flex flex-col gap-6">
        <header className="flex items-center justify-between pb-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 stroke-purple-500 stroke-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            Shelby-Bin
          </h1>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            GitHub
          </a>
        </header>

        <main className="flex flex-col gap-4">
          <p className="text-sm text-gray-400">
            Paste your code or text below to store it decentrally on the Shelby network.
          </p>
          <textarea
            className="w-full h-96 p-4 bg-gray-900 border border-gray-800 rounded-lg text-gray-300 font-mono text-sm leading-relaxed focus:outline-none focus:ring-1 focus:ring-purple-500/50 resize-y transition-shadow"
            placeholder="Enter text or paste code here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={loading}
          />

          <div className="flex justify-end">
            <button
              onClick={handleSave}
              disabled={!text || loading}
              className="px-6 py-2 bg-purple-600 text-white font-medium text-sm rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : (
                "Save to Shelby"
              )}
            </button>
          </div>

          {error && (
            <div className="mt-2 p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-md text-sm">
              <span className="font-semibold block mb-1">Upload Error</span>
              {error}
            </div>
          )}

          {blobId && (
            <div className="mt-2 p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-md text-sm break-all">
              <span className="font-semibold block mb-1">Successfully Uploaded!</span>
              <p className="mb-2">Your Blob ID or URL is ready. Keep it safe to retrieve your text later.</p>
              <div className="bg-black/50 p-2 rounded border border-green-500/10 font-mono text-xs select-all">
                {blobId}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
