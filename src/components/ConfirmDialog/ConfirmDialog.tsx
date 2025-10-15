import React from 'react';
import Button from '../Button/Button';
import './ConfirmDialog.scss';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'info';
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger'
}) => {
  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm();
    // Don't call onClose here - let the parent handle it
    // This prevents race conditions with state updates
  };

  const getIcon = () => {
    switch (variant) {
      case 'danger':
        return (
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="20" fill="currentColor" opacity="0.1"/>
            <path d="M24 16v12M24 32h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        );
      case 'warning':
        return (
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M24 8L8 40h32L24 8z" fill="currentColor" opacity="0.1"/>
            <path d="M24 20v8M24 32h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        );
      case 'info':
        return (
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="20" fill="currentColor" opacity="0.1"/>
            <path d="M24 24v8M24 16h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        );
    }
  };

  return (
    <div className="confirm-dialog-overlay" onClick={onClose}>
      <div 
        className={`confirm-dialog confirm-dialog--${variant}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="confirm-dialog__icon">
          {getIcon()}
        </div>
        
        <div className="confirm-dialog__content">
          <h3 className="confirm-dialog__title">{title}</h3>
          <p className="confirm-dialog__message">{message}</p>
        </div>

        <div className="confirm-dialog__actions">
          <Button 
            onClick={onClose}
            variant="secondary"
            type="button"
          >
            {cancelText}
          </Button>
          <Button 
            onClick={handleConfirm}
            variant={variant === 'info' ? 'primary' : 'danger'}
            type="button"
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;

