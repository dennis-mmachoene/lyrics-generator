import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import LyricForm from '../components/LyricForm';
import LyricsDisplay from '../components/LyricsDisplay';
import HistoryList from '../components/HistoryList';
import LoadingSpinner from '../components/common/LoadingSpinner';
import lyricsService from '../services/lyrics.service';
import historyService from '../services/history.service';
import { useToast } from '../hooks/useToast';

const DashboardPage = () => {
  const [lyrics, setLyrics] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0 });
  const { success, error: showError } = useToast();

  useEffect(() => {
    fetchHistory();
  }, [pagination.page]);

  const fetchHistory = useCallback(async () => {
    try {
      setHistoryLoading(true);
      const response = await historyService.getAll({
        page: pagination.page,
        limit: pagination.limit,
      });
      setHistory(response.data);
      setPagination(prev => ({
        ...prev,
        total: response.total,
        pages: response.pages,
      }));
    } catch (err) {
      console.error('Failed to fetch history:', err);
      showError('Failed to load history');
    } finally {
      setHistoryLoading(false);
    }
  }, [pagination.page, pagination.limit, showError]);

  const handleGenerate = async (formData) => {
    setLoading(true);
    try {
      const response = await lyricsService.generate(formData);
      setLyrics(response.data.lyrics);
      success('Lyrics generated successfully!');
      
      // Refresh history to show new entry
      if (pagination.page === 1) {
        fetchHistory();
      } else {
        setPagination(prev => ({ ...prev, page: 1 }));
      }
    } catch (err) {
      const message = err.message || 'Failed to generate lyrics. Please try again.';
      showError(message);
      console.error('Generation error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleHistorySelect = useCallback((item) => {
    setLyrics(item.lyrics);
  }, []);

  const handleHistoryDelete = async (id) => {
    try {
      await historyService.delete(id);
      success('Conversation deleted');
      
      // Clear lyrics if current one was deleted
      const deletedItem = history.find(h => h._id === id);
      if (deletedItem && deletedItem.lyrics === lyrics) {
        setLyrics('');
      }
      
      fetchHistory();
    } catch (err) {
      showError('Failed to delete conversation');
      console.error('Delete error:', err);
    }
  };

  const handleClear = () => {
    setLyrics('');
  };

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Gradient orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Grid overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)] pointer-events-none"></div>

      <div className="relative z-10">
        <Navbar />
        
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <LyricForm onGenerate={handleGenerate} loading={loading} />
              <LyricsDisplay lyrics={lyrics} onClear={handleClear} loading={loading} />
            </div>

            <div>
              <HistoryList 
                history={history} 
                onSelect={handleHistorySelect}
                onDelete={handleHistoryDelete}
                loading={historyLoading}
                pagination={pagination}
                onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;