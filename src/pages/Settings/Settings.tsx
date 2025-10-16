import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import firebaseStorageService from '../../services/firebaseStorageService';
import Navigation from '../../components/Navigation/Navigation';
import Card from '../../components/Card/Card';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import ImageUpload from '../../components/ImageUpload/ImageUpload';
import { FormErrors } from '../../types';
import './Settings.scss';

const Settings: React.FC = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  
  // Profile state
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [profilePicture, setProfilePicture] = useState(user?.profilePicture || '');
  
  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // UI state
  const [profileErrors, setProfileErrors] = useState<FormErrors>({});
  const [passwordErrors, setPasswordErrors] = useState<FormErrors>({});
  const [profileSuccess, setProfileSuccess] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setProfilePicture(user.profilePicture || '');
    }
  }, [user]);

  // Auto-save profile picture when it changes
  const handleProfilePictureChange = async (newProfilePicture: string) => {
    setProfilePicture(newProfilePicture);

    if (!user) return;

    try {
      // If it's a base64 image, upload to Firebase Storage first
      let imageUrl = newProfilePicture;

      if (firebaseStorageService.isBase64Image(newProfilePicture)) {
        console.log('📤 Uploading profile picture to Firebase Storage...');
        imageUrl = await firebaseStorageService.uploadProfilePicture(user.id, newProfilePicture);
        console.log('✅ Profile picture uploaded, URL:', imageUrl);
      }

      const result = await authService.updateUserProfile(user.id, {
        profilePicture: imageUrl
      });

      if (result.success && result.user) {
        // Update the AuthContext immediately to reflect changes in Navigation
        updateUser(result.user);
      }
    } catch (error) {
      console.error('Failed to update profile picture:', error);
      setProfileErrors({ general: 'Failed to upload profile picture. Please try again.' });
    }
  };

  const validateProfileForm = (): boolean => {
    const errors: FormErrors = {};

    if (!name.trim()) {
      errors.name = 'Name is required';
    } else if (name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }

    if (!email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Invalid email format';
    }

    setProfileErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validatePasswordForm = (): boolean => {
    const errors: FormErrors = {};

    if (!currentPassword) {
      errors.password = 'Current password is required';
    }

    if (!newPassword) {
      errors.password = 'New password is required';
    } else if (newPassword.length < 6) {
      errors.password = 'New password must be at least 6 characters';
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Please confirm your new password';
    } else if (newPassword !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccess('');
    setProfileErrors({});

    if (!validateProfileForm() || !user) return;

    setIsUpdatingProfile(true);

    try {
      // If profile picture is base64, upload to Firebase Storage first
      let imageUrl = profilePicture;

      if (profilePicture && firebaseStorageService.isBase64Image(profilePicture)) {
        console.log('📤 Uploading profile picture to Firebase Storage...');
        imageUrl = await firebaseStorageService.uploadProfilePicture(user.id, profilePicture);
        console.log('✅ Profile picture uploaded, URL:', imageUrl);
        setProfilePicture(imageUrl); // Update local state with URL
      }

      const result = await authService.updateUserProfile(user.id, {
        name: name.trim(),
        email: email.trim(),
        profilePicture: imageUrl
      });

      if (result.success && result.user) {
        // Update the AuthContext with the new user data to trigger re-renders
        updateUser(result.user);
        setProfileSuccess('Profile updated successfully!');
        // Clear success message after 3 seconds
        setTimeout(() => setProfileSuccess(''), 3000);
      } else {
        setProfileErrors({ email: result.error || 'Failed to update profile' });
      }
    } catch (error) {
      console.error('Profile update error:', error);
      setProfileErrors({ email: 'An error occurred. Please try again.' });
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordSuccess('');
    setPasswordErrors({});

    if (!validatePasswordForm() || !user) return;

    setIsUpdatingPassword(true);

    try {
      const result = await authService.updatePassword(
        user.id,
        currentPassword,
        newPassword
      );

      if (result.success) {
        setPasswordSuccess('Password updated successfully!');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        // Clear success message after 3 seconds
        setTimeout(() => setPasswordSuccess(''), 3000);
      } else {
        setPasswordErrors({ password: result.error || 'Failed to update password' });
      }
    } catch (error) {
      setPasswordErrors({ password: 'An error occurred. Please try again.' });
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  return (
    <div className="settings">
      <Navigation />

      <div className="settings__container">
        <div className="settings__header">
          <button
            className="settings__back-button"
            onClick={() => navigate('/dashboard')}
            aria-label="Back to dashboard"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back
          </button>
          <h1 className="settings__title">Profile & Settings</h1>
          <p className="settings__subtitle">Manage your account settings and preferences</p>
        </div>

        <div className="settings__content">
          {/* Profile Picture Section */}
          <Card className="settings__section">
            <h2 className="settings__section-title">Profile Picture</h2>
            <ImageUpload
              currentImage={profilePicture}
              onImageChange={handleProfilePictureChange}
              userName={name}
            />
          </Card>

          {/* Profile Information Section */}
          <Card className="settings__section">
            <h2 className="settings__section-title">Profile Information</h2>
            
            <form onSubmit={handleProfileUpdate} className="settings__form">
              {profileSuccess && (
                <div className="settings__success-message">
                  {profileSuccess}
                </div>
              )}

              <Input
                label="Name"
                type="text"
                value={name}
                onChange={setName}
                placeholder="Enter your name"
                error={profileErrors.name}
                required
              />

              <Input
                label="Email"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="Enter your email"
                error={profileErrors.email}
                required
              />

              <Button
                type="submit"
                disabled={isUpdatingProfile}
                fullWidth
              >
                {isUpdatingProfile ? 'Updating...' : 'Update Profile'}
              </Button>
            </form>
          </Card>

          {/* Change Password Section */}
          <Card className="settings__section">
            <h2 className="settings__section-title">Change Password</h2>
            
            <form onSubmit={handlePasswordUpdate} className="settings__form">
              {passwordSuccess && (
                <div className="settings__success-message">
                  {passwordSuccess}
                </div>
              )}

              <Input
                label="Current Password"
                type="password"
                value={currentPassword}
                onChange={setCurrentPassword}
                placeholder="Enter current password"
                error={passwordErrors.password}
                required
              />

              <Input
                label="New Password"
                type="password"
                value={newPassword}
                onChange={setNewPassword}
                placeholder="Enter new password"
                required
              />

              <Input
                label="Confirm New Password"
                type="password"
                value={confirmPassword}
                onChange={setConfirmPassword}
                placeholder="Confirm new password"
                error={passwordErrors.confirmPassword}
                required
              />

              <Button
                type="submit"
                disabled={isUpdatingPassword}
                fullWidth
              >
                {isUpdatingPassword ? 'Updating...' : 'Change Password'}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;

