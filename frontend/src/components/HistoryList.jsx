// ============================================================================
// SRC/COMPONENTS/HISTORYLIST.JSX - Enhanced History Component
// ============================================================================
import React from 'react';
import { formatDate, truncateText } from '../utils/helpers';
import LoadingSpinner from './common/LoadingSpinner';

const HistoryList = ({ history, onSelect, onDelete, loading, pagination, onPageChange }) => {
  if (loading && history.length === 0) {
    return (
      <div className="bg-neutral-900/50 backdrop-blur-xl rounded-2xl border border-neutral-800/50 p-6 sticky top-24 shadow-2xl">
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner size="lg" color="purple" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-neutral-900/50 backdrop-blur-xl rounded-2xl border border-neutral-800/50 p-6 sticky top-24 shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 via-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/25">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">History</h3>
          <p className="text-xs text-neutral-400">
            {pagination?.total > 0 ? `${pagination.total} creation${pagination.total !== 1 ? 's' : ''}` : 'No creations yet'}
          </p>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-neutral-800/50 rounded-full mb-4 border border-neutral-700/50">
            <svg className="w-8 h-8 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-neutral-300 font-medium">No history yet</p>
          <p className="text-neutral-500 text-sm mt-1">Generate your first lyrics!</p>
        </div>
      ) : (
        <>
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-neutral-700 scrollbar-track-transparent">
            {history.map((item) => (
              <div
                key={item._id}
                className="group border border-neutral-800 rounded-xl p-4 hover:border-neutral-700 hover:bg-neutral-800/50 transition-all cursor-pointer"
                onClick={() => onSelect(item)}
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-medium px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg shadow-sm">
                    {item.genre}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(item._id);
                    }}
                    className="text-neutral-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                    aria-label="Delete"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <p className="text-sm text-neutral-300 mb-3 line-clamp-2">
                  {truncateText(item.prompt)}
                </p>

                <div className="flex items-center justify-between">
                  <p className="text-xs text-neutral-500 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {formatDate(item.timestamp)}
                  </p>
                  <svg className="w-4 h-4 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {pagination && pagination.pages > 1 && (
            <div className="mt-4 pt-4 border-t border-neutral-800 flex items-center justify-between">
              <button
                onClick={() => onPageChange(pagination.page - 1)}
                disabled={pagination.page === 1}
                className="text-sm text-neutral-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              <span className="text-sm text-neutral-500">
                Page {pagination.page} of {pagination.pages}
              </span>
              <button
                onClick={() => onPageChange(pagination.page + 1)}
                disabled={pagination.page === pagination.pages}
                className="text-sm text-neutral-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default HistoryList;