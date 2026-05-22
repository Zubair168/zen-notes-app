import React from 'react';

export default function LoadingShimmer() {
  const skeletons = Array(3).fill(null);

  return (
    <div className="notes-grid" aria-label="Loading content...">
      {skeletons.map((_, index) => (
        <div key={index} className="glass-panel shimmer-card">
          <div>
            <div className="shimmer-element shimmer-title"></div>
            <div className="shimmer-element shimmer-line"></div>
            <div className="shimmer-element shimmer-line"></div>
            <div className="shimmer-element shimmer-line short"></div>
          </div>
          <div className="shimmer-footer">
            <div className="shimmer-element" style={{ height: '14px', width: '80px', borderRadius: '99px' }}></div>
          </div>
        </div>
      ))}
    </div>
  );
}
