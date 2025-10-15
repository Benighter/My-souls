import React, { useState, useEffect } from 'react';
import Input from '../Input/Input';
import Button from '../Button/Button';
import ImageCropper from '../ImageCropper/ImageCropper';
import Avatar from '../Avatar/Avatar';
import { SoulRecordFormData } from '../../types';
import './SoulRecordForm.scss';

interface SoulRecordFormProps {
  onSubmit: (data: SoulRecordFormData) => void;
  onCancel: () => void;
  initialData?: SoulRecordFormData;
  isEditing?: boolean;
}

const SoulRecordForm: React.FC<SoulRecordFormProps> = ({
  onSubmit,
  onCancel,
  initialData,
  isEditing = false
}) => {
  const defaultFormData: SoulRecordFormData = {
    dateWon: new Date().toISOString().split('T')[0],
    profilePicture: '',
    firstName: '',
    surname: '',
    contactNumber: '',
    residence: '',
    roomNumber: '',
    homeAddress: ''
  };

  // Merge initialData but filter out undefined values to preserve defaults
  const getInitialFormData = (): SoulRecordFormData => {
    if (!initialData) return defaultFormData;

    const merged: SoulRecordFormData = { ...defaultFormData };

    // Only override if the value is defined (not undefined)
    if (initialData.dateWon !== undefined) merged.dateWon = initialData.dateWon;
    if (initialData.profilePicture !== undefined) merged.profilePicture = initialData.profilePicture;
    if (initialData.firstName !== undefined) merged.firstName = initialData.firstName;
    if (initialData.surname !== undefined) merged.surname = initialData.surname;
    if (initialData.contactNumber !== undefined) merged.contactNumber = initialData.contactNumber;
    if (initialData.residence !== undefined) merged.residence = initialData.residence;
    if (initialData.roomNumber !== undefined) merged.roomNumber = initialData.roomNumber;
    if (initialData.homeAddress !== undefined) merged.homeAddress = initialData.homeAddress;

    console.log('🔧 SoulRecordForm: Initial form data:', {
      hasProfilePicture: !!merged.profilePicture,
      profilePictureLength: merged.profilePicture?.length || 0,
      firstName: merged.firstName,
      surname: merged.surname
    });

    return merged;
  };

  const [formData, setFormData] = useState<SoulRecordFormData>(getInitialFormData());

  const [showImageCropper, setShowImageCropper] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Monitor formData changes for debugging
  useEffect(() => {
    console.log('🔄 SoulRecordForm: formData changed:', {
      firstName: formData.firstName,
      surname: formData.surname,
      hasProfilePicture: !!formData.profilePicture,
      profilePictureLength: formData.profilePicture?.length || 0
    });
  }, [formData]);

  const handleInputChange = (field: keyof SoulRecordFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleImageCropped = (croppedImage: string) => {
    console.log('🖼️ ImageCropper: Image cropped, length:', croppedImage.length);
    console.log('🖼️ ImageCropper: First 100 chars:', croppedImage.substring(0, 100));
    setFormData(prev => {
      const updated = { ...prev, profilePicture: croppedImage };
      console.log('📝 SoulRecordForm: Updated formData with profilePicture:', {
        hasProfilePicture: !!updated.profilePicture,
        profilePictureLength: updated.profilePicture?.length || 0
      });
      return updated;
    });
    setShowImageCropper(false);
  };

  const handleRemoveImage = () => {
    console.log('🗑️ SoulRecordForm: Removing profile picture');
    setFormData(prev => ({ ...prev, profilePicture: '' }));
  };

  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.dateWon) {
      newErrors.dateWon = 'Date is required';
    }

    if (!formData.firstName || formData.firstName.trim() === '') {
      newErrors.firstName = 'First Name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log('📤 SoulRecordForm: Form submitted');
    console.log('📤 SoulRecordForm: formData:', {
      dateWon: formData.dateWon,
      firstName: formData.firstName,
      surname: formData.surname,
      hasProfilePicture: !!formData.profilePicture,
      profilePictureLength: formData.profilePicture?.length || 0,
      profilePicturePreview: formData.profilePicture?.substring(0, 50)
    });

    if (validate()) {
      console.log('✅ SoulRecordForm: Validation passed, calling onSubmit');
      console.log('✅ SoulRecordForm: Full formData being submitted:', formData);
      onSubmit(formData);
    } else {
      console.log('❌ SoulRecordForm: Validation failed');
    }
  };

  const getDisplayName = () => {
    if (formData.firstName && formData.surname) {
      return `${formData.firstName} ${formData.surname}`;
    }
    if (formData.firstName) return formData.firstName;
    if (formData.surname) return formData.surname;
    return 'Person';
  };

  return (
    <div className="soul-record-form">
      <form onSubmit={handleSubmit} className="soul-record-form__form">
        <div className="soul-record-form__content">
          {/* Profile Picture Section */}
          <div className="soul-record-form__section">
        <h3 className="soul-record-form__section-title">Profile Picture (Optional)</h3>
        
        {!showImageCropper ? (
          <div className="soul-record-form__image-preview">
            <Avatar 
              src={formData.profilePicture} 
              alt={getDisplayName()}
              size="large"
            />
            <div className="soul-record-form__image-actions">
              <Button 
                type="button"
                onClick={() => setShowImageCropper(true)}
                variant="secondary"
              >
                {formData.profilePicture ? 'Change Picture' : 'Add Picture'}
              </Button>
              {formData.profilePicture && (
                <Button 
                  type="button"
                  onClick={handleRemoveImage}
                  variant="danger"
                >
                  Remove
                </Button>
              )}
            </div>
          </div>
        ) : (
          <ImageCropper
            onImageCropped={handleImageCropped}
            onCancel={() => setShowImageCropper(false)}
          />
        )}
      </div>

      {/* Required Fields */}
      <div className="soul-record-form__section">
        <h3 className="soul-record-form__section-title">Required Information</h3>
        <Input
          label="Date Won"
          type="date"
          value={formData.dateWon}
          onChange={(value) => handleInputChange('dateWon', value)}
          error={errors.dateWon}
          max={new Date().toISOString().split('T')[0]}
          required
        />
        <Input
          label="First Name"
          type="text"
          value={formData.firstName || ''}
          onChange={(value) => handleInputChange('firstName', value)}
          placeholder="Enter first name"
          error={errors.firstName}
          required
        />
      </div>

      {/* Personal Details */}
      <div className="soul-record-form__section">
        <h3 className="soul-record-form__section-title">Personal Details (Optional)</h3>
        <Input
          label="Surname"
          type="text"
          value={formData.surname || ''}
          onChange={(value) => handleInputChange('surname', value)}
          placeholder="Enter surname"
        />
        <Input
          label="Contact Number"
          type="tel"
          value={formData.contactNumber || ''}
          onChange={(value) => handleInputChange('contactNumber', value)}
          placeholder="Enter contact number"
        />
      </div>

      {/* Address Details */}
      <div className="soul-record-form__section">
        <h3 className="soul-record-form__section-title">Address Details (Optional)</h3>
        <div className="soul-record-form__row">
          <Input
            label="Residence/Building"
            type="text"
            value={formData.residence || ''}
            onChange={(value) => handleInputChange('residence', value)}
            placeholder="Building name"
          />
          <Input
            label="Room Number"
            type="text"
            value={formData.roomNumber || ''}
            onChange={(value) => handleInputChange('roomNumber', value)}
            placeholder="Room #"
          />
        </div>
        <Input
          label="Home Address"
          type="text"
          value={formData.homeAddress || ''}
          onChange={(value) => handleInputChange('homeAddress', value)}
          placeholder="Full home address"
        />
      </div>

        </div>

        {/* Form Actions - Sticky Footer */}
        <div className="soul-record-form__actions">
          <Button type="button" onClick={onCancel} variant="secondary">
            Cancel
          </Button>
          <Button type="submit">
            {isEditing ? 'Update Record' : 'Add Soul'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SoulRecordForm;

