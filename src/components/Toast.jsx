import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const isSuccess = toast.type === 'success';
  const isDanger = toast.type === 'danger';

  return (
    <div className="toast-container">
      <div className={`toast ${isSuccess ? 'toast-success' : isDanger ? 'toast-danger' : ''}`}>
        {isSuccess && <CheckCircle2 size={18} color="#10b981" />}
        {isDanger && <AlertCircle size={18} color="#f43f5e" />}
        {!isSuccess && !isDanger && <Info size={18} color="#6366f1" />}
        
        <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>
          {toast.message}
        </span>

        <button 
          onClick={onClose} 
          style={{ background: 'transparent', marginLeft: 'auto', color: 'var(--text-muted)', display: 'flex' }}
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
