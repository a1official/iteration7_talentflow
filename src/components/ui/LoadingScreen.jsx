import React from 'react';
import './LoadingScreen.css';

const LoadingScreen = ({ message = "Loading...", subMessage = "" }) => {
  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="loading-spinner"></div>
        <div className="loading-message">{message}</div>
        {subMessage && (
          <div className="loading-submessage">{subMessage}</div>
        )}
      </div>
    </div>
  );
};

export default LoadingScreen;