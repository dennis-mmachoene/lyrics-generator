// ============================================================================
// SRC/COMPONENTS/LYRICSDISPLAY.JSX - Enhanced Lyrics Display
// ============================================================================
import React, { useState } from 'react';
import { copyToClipboard } from '../utils/helpers';
import { useToast } from '../hooks/useToast';

const LyricsDisplay = ({ lyrics, onClear, loading }) => {
  const [copied, setCopied] = useState(false);
  const { success } = useToast();

  const handleCopy = async () => {
    const success = await copyToClipboard(lyrics);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([lyrics], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lyrics-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    success('Lyrics downloaded successfully!');
  };

  if (!lyrics && !loading) {
    return (
      <div className="bg-neutral-900/50 backdrop-blur-xl rounded-2xl border border-neutral-800/50 p-12 text-center shadow-2xl">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-neutral-800/50 rounded-full mb-6 border border-neutral-700/50">
          <svg className="w-10 h-10 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Ready to Create</h3>
        <p className="text-neutral-400 text-sm">
          Your generated lyrics will appear here
        </p>
        <p className="text-neutral-500 text-xs mt-2">
          Fill out the form above and hit generate to begin
        </p>
      </div>
    );
  }

  return (
    <div className="bg-neutral-900/50 backdrop-blur-xl rounded-2xl border border-neutral-800/50 p-6 shadow-2xl">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 via-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/25">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Generated Lyrics</h3>
            <p className="text-sm text-neutral-400">Your AI-powered creation</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            disabled={!lyrics}
            className={`px-4 py-2 rounded-xl transition-all duration-200 font-medium flex items-center gap-2 text-sm ${
              copied 
                ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                : 'bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700 hover:bg-neutral-700 disabled:opacity-50 disabled:cursor-not-allowed'
            }`}
          >
            {copied ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Copied!</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy</span>
              </>
            )}
          </button>
          <button
            onClick={handleDownload}
            disabled={!lyrics}
            className="px-4 py-2 bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700 hover:bg-neutral-700 rounded-xl transition-all duration-200 font-medium flex items-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Download</span>
          </button>
          <button
            onClick={onClear}
            disabled={!lyrics}
            className="px-4 py-2 bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700 hover:bg-neutral-700 rounded-xl transition-all duration-200 font-medium flex items-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>Clear</span>
          </button>
        </div>
      </div>

      <div className="bg-neutral-950/50 rounded-xl p-6 max-h-[500px] overflow-y-auto border border-neutral-800 scrollbar-thin scrollbar-thumb-neutral-700 scrollbar-track-transparent">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-500/10 rounded-full mb-4">
                <svg className="w-8 h-8 text-purple-400 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              <p className="text-neutral-300 font-medium">Generating your lyrics...</p>
              <p className="text-neutral-500 text-sm mt-1">This may take a few seconds</p>
            </div>
          </div>
        ) : (
          <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-neutral-200">
            {lyrics}
          </pre>
        )}
      </div>
    </div>
  );
};

export default LyricsDisplay;