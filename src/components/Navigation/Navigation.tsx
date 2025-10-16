import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../Avatar/Avatar';
import './Navigation.scss';

const Navigation: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
      setIsDropdownOpen(false);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleProfileClick = () => {
    navigate('/settings');
    setIsDropdownOpen(false);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <nav className="navigation">
      <div className="navigation__container">
        {/* Spacer for layout balance */}
        <div className="navigation__spacer"></div>

        {/* Centered Brand */}
        <button
          className="navigation__brand"
          onClick={() => navigate('/dashboard')}
          aria-label="Go to dashboard"
        >
          <svg className="navigation__logo" width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18" fill="url(#soulGradient)" />
            <path
              d="M20 10C20 10 15 15 15 20C15 22.7614 17.2386 25 20 25C22.7614 25 25 22.7614 25 20C25 15 20 10 20 10Z"
              fill="white"
              opacity="0.95"
            />
            <circle cx="20" cy="20" r="4" fill="white" />
            <defs>
              <linearGradient id="soulGradient" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                <stop stopColor="#8B5CF6" />
                <stop offset="0.5" stopColor="#7C3AED" />
                <stop offset="1" stopColor="#EC4899" />
              </linearGradient>
            </defs>
          </svg>
          <span className="navigation__title">My Soul</span>
        </button>

        {/* User Profile */}
        <div className="navigation__user" ref={dropdownRef}>
          <button 
            className="navigation__profile-button"
            onClick={toggleDropdown}
            aria-label="User menu"
          >
            <Avatar 
              src={user?.profilePicture} 
              alt={user?.name || 'User'}
              size="small"
            />
            <span className="navigation__user-name">{user?.name}</span>
            <svg 
              className={`navigation__dropdown-icon ${isDropdownOpen ? 'navigation__dropdown-icon--open' : ''}`}
              width="20" 
              height="20" 
              viewBox="0 0 20 20" 
              fill="none"
            >
              <path 
                d="M5 7.5L10 12.5L15 7.5" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {isDropdownOpen && (
            <div className="navigation__dropdown">
              <button 
                className="navigation__dropdown-item"
                onClick={handleProfileClick}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path 
                    d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" 
                    fill="currentColor"
                  />
                  <path 
                    d="M10 12C4.477 12 0 14.686 0 18V20H20V18C20 14.686 15.523 12 10 12Z" 
                    fill="currentColor"
                  />
                </svg>
                Profile & Settings
              </button>

              <div className="navigation__dropdown-divider"></div>

              <button 
                className="navigation__dropdown-item navigation__dropdown-item--danger"
                onClick={handleLogout}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path 
                    d="M13 3H17C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V15C19 15.5304 18.7893 16.0391 18.4142 16.4142C18.0391 16.7893 17.5304 17 17 17H13M8 13L12 9M12 9L8 5M12 9H1" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

