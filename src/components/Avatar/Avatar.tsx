import React from 'react';
import './Avatar.scss';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({ 
  src, 
  alt = 'User avatar', 
  size = 'medium',
  className = '' 
}) => {
  const getInitials = (name: string): string => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const hasValidImage = src && src.trim().length > 0;

  return (
    <div className={`avatar avatar--${size} ${className}`.trim()}>
      {hasValidImage ? (
        <img src={src} alt={alt} className="avatar__image" />
      ) : (
        <div className="avatar__placeholder">
          <span className="avatar__initials">
            {alt ? getInitials(alt) : 'U'}
          </span>
        </div>
      )}
    </div>
  );
};

export default Avatar;

