import React, { useRef, useState } from 'react';
import ReactCrop, { Crop, PixelCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import Button from '../Button/Button';
import './ImageCropper.scss';

interface ImageCropperProps {
  onImageCropped: (croppedImage: string) => void;
  onCancel: () => void;
}

const ImageCropper: React.FC<ImageCropperProps> = ({ onImageCropped, onCancel }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [crop, setCrop] = useState<Crop>({
    unit: '%',
    width: 50,
    height: 50,
    x: 25,
    y: 25
  });
  const [completedCrop, setCompletedCrop] = useState<PixelCrop | null>(null);
  const [error, setError] = useState('');

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError('');

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5MB');
      return;
    }

    // Convert to base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setSelectedImage(base64String);
      // Reset crop when new image is selected
      setCrop({
        unit: '%',
        width: 50,
        height: 50,
        x: 25,
        y: 25
      });
    };
    reader.onerror = () => {
      setError('Failed to read image file');
    };
    reader.readAsDataURL(file);
  };

  const handleSelectClick = () => {
    fileInputRef.current?.click();
  };

  const getCroppedImage = async (): Promise<string | null> => {
    if (!completedCrop || !imageRef.current) {
      return selectedImage; // Return original if no crop
    }

    const image = imageRef.current;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return null;
    }

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    canvas.width = completedCrop.width;
    canvas.height = completedCrop.height;

    ctx.drawImage(
      image,
      completedCrop.x * scaleX,
      completedCrop.y * scaleY,
      completedCrop.width * scaleX,
      completedCrop.height * scaleY,
      0,
      0,
      completedCrop.width,
      completedCrop.height
    );

    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          resolve(null);
          return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve(reader.result as string);
        };
        reader.readAsDataURL(blob);
      }, 'image/jpeg', 0.95);
    });
  };

  const handleCrop = async () => {
    if (selectedImage) {
      console.log('✂️ ImageCropper: Starting crop process');
      console.log('✂️ ImageCropper: completedCrop:', completedCrop);
      const croppedImage = await getCroppedImage();
      if (croppedImage) {
        console.log('✅ ImageCropper: Crop successful, image length:', croppedImage.length);
        console.log('✅ ImageCropper: Calling onImageCropped callback');
        onImageCropped(croppedImage);
      } else {
        console.log('❌ ImageCropper: Crop failed');
        setError('Failed to crop image');
      }
    } else {
      console.log('⚠️ ImageCropper: No image selected');
    }
  };

  return (
    <div className="image-cropper">
      <div className="image-cropper__content">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="image-cropper__input"
        />

        {!selectedImage ? (
          <div className="image-cropper__placeholder">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect x="6" y="10" width="36" height="28" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
              <circle cx="16" cy="18" r="3" fill="currentColor"/>
              <path d="M6 32L16 22L26 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M26 26L32 20L42 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p>Select an image to upload and crop it</p>
            <Button onClick={handleSelectClick} variant="secondary">
              Choose Image
            </Button>
          </div>
        ) : (
          <div className="image-cropper__crop-container">
            <p className="image-cropper__instructions">
              Drag to adjust the crop area. Resize the corners to change the size.
            </p>
            <ReactCrop
              crop={crop}
              onChange={(c) => setCrop(c)}
              onComplete={(c) => setCompletedCrop(c)}
              aspect={1}
              circularCrop={false}
            >
              <img
                ref={imageRef}
                src={selectedImage}
                alt="Crop preview"
                className="image-cropper__image"
                onLoad={(e) => {
                  const { width, height } = e.currentTarget;
                  const size = Math.min(width, height) * 0.5;
                  setCrop({
                    unit: 'px',
                    width: size,
                    height: size,
                    x: (width - size) / 2,
                    y: (height - size) / 2
                  });
                }}
              />
            </ReactCrop>
            <Button onClick={handleSelectClick} variant="secondary" className="image-cropper__change-btn">
              Change Image
            </Button>
          </div>
        )}

        {error && (
          <div className="image-cropper__error">
            {error}
          </div>
        )}
      </div>

      <div className="image-cropper__actions">
        <Button onClick={onCancel} variant="secondary">
          Cancel
        </Button>
        <Button onClick={handleCrop} disabled={!selectedImage}>
          Crop & Save
        </Button>
      </div>
    </div>
  );
};

export default ImageCropper;

