// ============================================================================
// SRC/COMPONENTS/LYRICFORM.JSX - Enhanced Lyric Form
// ============================================================================
import React, { useState } from 'react';
import { validators } from '../utils/validators';

const GENRES = [
  'Pop', 'R&B', 'Hip-Hop', 'Country', 'Soul', 'Rock', 'Afrobeat', 
  'Jazz', 'Electronic', 'Folk', 'Blues', 'Reggae', 'Gospel', 
  'Indie', 'Alternative', 'Dancehall', 'Amapiano', 'R&B x Pop', 
  'Afrobeat x Soul', 'Hip-Hop x R&B', 'Country x Pop', 'Rock x Alternative'
];

const MOODS = [
  'Happy', 'Sad', 'Romantic', 'Melancholic', 'Energetic', 'Calm',
  'Uplifting', 'Dark', 'Nostalgic', 'Inspiring', 'Passionate',
  'Confident', 'Vulnerable', 'Playful', 'Intense', 'Dreamy'
];

const LyricForm = ({ onGenerate, loading }) => {
  const [formData, setFormData] = useState({
    prompt: '',
    genre: 'Pop',
    theme: '',
    mood: 'Happy',
    artistInfluence: '',
  });
  const [errors, setErrors] = useState({});
  const [charCount, setCharCount] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (name === 'prompt') {
      setCharCount(value.length);
    }
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    const promptValidation = validators.prompt(formData.prompt);
    if (!promptValidation.isValid) {
      newErrors.prompt = promptValidation.message;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (formData.prompt.trim()) {
      onGenerate({
        ...formData,
        prompt: formData.prompt.trim(),
        theme: formData.theme.trim(),
        artistInfluence: formData.artistInfluence.trim(),
      });
    }
  };

  return (
    <div className="bg-neutral-900/50 backdrop-blur-xl rounded-2xl border border-neutral-800/50 p-6 shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 via-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/25">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Generate Lyrics</h2>
          <p className="text-sm text-neutral-400">Create unique, AI-powered song lyrics</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="genre" className="block text-sm font-medium text-neutral-300 mb-2">
              Genre
            </label>
            <select
              id="genre"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              disabled={loading}
              className="w-full px-4 py-2.5 bg-neutral-950/50 border border-neutral-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {GENRES.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="mood" className="block text-sm font-medium text-neutral-300 mb-2">
              Mood
            </label>
            <select
              id="mood"
              name="mood"
              value={formData.mood}
              onChange={handleChange}
              disabled={loading}
              className="w-full px-4 py-2.5 bg-neutral-950/50 border border-neutral-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {MOODS.map(mood => (
                <option key={mood} value={mood}>{mood}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="theme" className="block text-sm font-medium text-neutral-300 mb-2">
            Theme <span className="text-neutral-500 font-normal">(Optional)</span>
          </label>
          <input
            id="theme"
            name="theme"
            type="text"
            value={formData.theme}
            onChange={handleChange}
            disabled={loading}
            placeholder="e.g., Love, Heartbreak, Success, Freedom"
            className="w-full px-4 py-2.5 bg-neutral-950/50 border border-neutral-800 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label htmlFor="artistInfluence" className="block text-sm font-medium text-neutral-300 mb-2">
            Artist Influence <span className="text-neutral-500 font-normal">(Optional)</span>
          </label>
          <input
            id="artistInfluence"
            name="artistInfluence"
            type="text"
            value={formData.artistInfluence}
            onChange={handleChange}
            disabled={loading}
            placeholder="e.g., Drake, Adele, Burna Boy, Taylor Swift"
            className="w-full px-4 py-2.5 bg-neutral-950/50 border border-neutral-800 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <p className="text-xs text-neutral-500 mt-2">
            Style inspiration - we'll create original lyrics in a similar vibe
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="prompt" className="block text-sm font-medium text-neutral-300">
              Your Prompt
            </label>
            <span className={`text-xs ${charCount > 1000 ? 'text-red-400' : 'text-neutral-500'}`}>
              {charCount}/1000
            </span>
          </div>
          <textarea
            id="prompt"
            name="prompt"
            value={formData.prompt}
            onChange={handleChange}
            disabled={loading}
            placeholder="Describe your song idea... e.g., 'Write a heartbreak ballad about moving on' or 'Create an uplifting anthem about chasing dreams'"
            rows="5"
            className={`w-full px-4 py-3 bg-neutral-950/50 border ${
              errors.prompt ? 'border-red-500' : 'border-neutral-800'
            } rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500/40 transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed`}
          />
          {errors.prompt && (
            <p className="mt-2 text-sm text-red-400">{errors.prompt}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-medium hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-purple-500/25"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Generating...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>Generate Lyrics</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default LyricForm;