import React, { useState, useEffect } from 'react';
import Avatar from '../Avatar/Avatar';
import Button from '../Button/Button';
import ImageCropper from '../ImageCropper/ImageCropper';
import './ImageUpload.scss';

interface ImageUploadProps {
  currentImage?: string;
  onImageChange: (base64Image: string) => void;
  userName?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  currentImage,
  onImageChange,
  userName = 'User'
}) => {
  const [preview, setPreview] = useState(currentImage);
  const [showImageCropper, setShowImageCropper] = useState(false);

  // Update preview when currentImage changes
  useEffect(() => {
    setPreview(currentImage);
  }, [currentImage]);

  const handleImageCropped = (croppedImage: string) => {
    setPreview(croppedImage);
    onImageChange(croppedImage);
    setShowImageCropper(false);
  };

  const handleRemove = () => {
    setPreview(undefined);
    onImageChange('');
  };

  return (
    <div className="image-upload">
      {!showImageCropper ? (
        <>
          <div className="image-upload__preview">
            <Avatar
              src={preview}
              alt={userName}
              size="large"
            />
          </div>

          <div className="image-upload__actions">
            <Button
              onClick={() => setShowImageCropper(true)}
              variant="secondary"
              type="button"
            >
              {preview ? 'Change Picture' : 'Upload Picture'}
            </Button>

            {preview && (
              <Button
                onClick={handleRemove}
                variant="danger"
                type="button"
              >
                Remove
              </Button>
            )}
          </div>

          <div className="image-upload__hint">
            Recommended: Square image, max 5MB
          </div>
        </>
      ) : (
        <ImageCropper
          onImageCropped={handleImageCropped}
          onCancel={() => setShowImageCropper(false)}
        />
      )}
    </div>
  );
};

export default ImageUpload;

