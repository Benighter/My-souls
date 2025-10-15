# Toast Notification - Usage Guide

## Overview
The Toast component provides non-intrusive, auto-dismissing notifications for user feedback.

## Import
```typescript
import Toast from '../../components/Toast/Toast';
```

## Basic Setup

### 1. Add State to Your Component
```typescript
const [toastMessage, setToastMessage] = useState('');
const [toastType, setToastType] = useState<'success' | 'error' | 'info' | 'warning'>('success');
const [showToast, setShowToast] = useState(false);
```

### 2. Create Helper Functions (Optional but Recommended)
```typescript
const showSuccessToast = (message: string) => {
  setToastMessage(message);
  setToastType('success');
  setShowToast(true);
};

const showErrorToast = (message: string) => {
  setToastMessage(message);
  setToastType('error');
  setShowToast(true);
};

const showInfoToast = (message: string) => {
  setToastMessage(message);
  setToastType('info');
  setShowToast(true);
};

const showWarningToast = (message: string) => {
  setToastMessage(message);
  setToastType('warning');
  setShowToast(true);
};
```

### 3. Add Toast Component to JSX
```tsx
<Toast
  message={toastMessage}
  type={toastType}
  isVisible={showToast}
  onClose={() => setShowToast(false)}
  duration={3000}
/>
```

## Usage Examples

### Success Notification
```typescript
const handleSave = () => {
  try {
    // Save logic here
    saveData();
    showSuccessToast('Data saved successfully!');
  } catch (error) {
    showErrorToast('Failed to save data');
  }
};
```

### Delete Confirmation
```typescript
const handleDelete = () => {
  try {
    deleteItem(itemId);
    showSuccessToast(`Successfully deleted ${itemName}`);
  } catch (error) {
    showErrorToast('Failed to delete item');
  }
};
```

### Form Submission
```typescript
const handleSubmit = async (formData) => {
  try {
    await submitForm(formData);
    showSuccessToast('Form submitted successfully!');
    resetForm();
  } catch (error) {
    showErrorToast('Failed to submit form. Please try again.');
  }
};
```

### Info Message
```typescript
const handleExport = () => {
  exportData();
  showInfoToast('Export started. This may take a few moments.');
};
```

### Warning Message
```typescript
const handleUnsavedChanges = () => {
  if (hasUnsavedChanges) {
    showWarningToast('You have unsaved changes!');
  }
};
```

## Toast Types

### Success (Green)
- **Use for**: Successful operations, confirmations
- **Color**: Green (`#059669`)
- **Icon**: Checkmark in circle
- **Example**: "Successfully saved", "Record deleted"

### Error (Red)
- **Use for**: Failed operations, errors
- **Color**: Red (`#dc2626`)
- **Icon**: X in circle
- **Example**: "Failed to save", "Network error"

### Warning (Orange)
- **Use for**: Warnings, cautions
- **Color**: Orange (`#d97706`)
- **Icon**: Triangle with exclamation
- **Example**: "Unsaved changes", "Low storage"

### Info (Blue)
- **Use for**: Informational messages
- **Color**: Blue (`#0284c7`)
- **Icon**: Info symbol in circle
- **Example**: "Processing...", "New update available"

## Props Reference

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `message` | `string` | Yes | - | The message to display |
| `type` | `'success' \| 'error' \| 'info' \| 'warning'` | No | `'success'` | Toast variant |
| `isVisible` | `boolean` | Yes | - | Controls visibility |
| `onClose` | `() => void` | Yes | - | Callback when toast closes |
| `duration` | `number` | No | `3000` | Auto-dismiss duration in ms (0 = no auto-dismiss) |

## Customization

### Change Duration
```tsx
<Toast
  message="This will stay for 5 seconds"
  type="success"
  isVisible={showToast}
  onClose={() => setShowToast(false)}
  duration={5000}
/>
```

### Disable Auto-Dismiss
```tsx
<Toast
  message="This will stay until manually closed"
  type="info"
  isVisible={showToast}
  onClose={() => setShowToast(false)}
  duration={0}
/>
```

## Best Practices

### ✅ Do's
- Keep messages short and clear
- Use appropriate toast types
- Provide actionable information
- Use consistent messaging patterns
- Auto-dismiss after 3-5 seconds for most cases

### ❌ Don'ts
- Don't show multiple toasts simultaneously (current implementation)
- Don't use for critical errors (use modal instead)
- Don't make messages too long
- Don't use for every single action
- Don't keep toasts visible indefinitely (except for critical info)

## Message Guidelines

### Good Messages
✅ "Successfully deleted John Doe"
✅ "Record updated"
✅ "Failed to save. Please try again."
✅ "Export completed"

### Bad Messages
❌ "Success" (too vague)
❌ "An error occurred" (not helpful)
❌ "The operation you just performed has been completed successfully and the data has been saved to the database" (too long)

## Accessibility

The Toast component includes:
- ARIA labels on close button
- Semantic HTML structure
- Keyboard accessible close button
- High contrast colors
- Clear visual indicators

## Mobile Responsiveness

On mobile devices (< 768px):
- Toast appears at top center
- Full width with margins
- Optimized touch targets
- Readable font sizes

## Advanced: Multiple Toasts

For showing multiple toasts, you'll need to implement a toast queue system:

```typescript
interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

const [toasts, setToasts] = useState<ToastItem[]>([]);

const addToast = (message: string, type: ToastItem['type']) => {
  const id = Date.now().toString();
  setToasts(prev => [...prev, { id, message, type }]);
};

const removeToast = (id: string) => {
  setToasts(prev => prev.filter(t => t.id !== id));
};

// Render
{toasts.map((toast, index) => (
  <Toast
    key={toast.id}
    message={toast.message}
    type={toast.type}
    isVisible={true}
    onClose={() => removeToast(toast.id)}
    style={{ top: `${20 + index * 80}px` }}
  />
))}
```

## Integration with Dashboard

The Dashboard component demonstrates the complete implementation:

<augment_code_snippet path="src/pages/Dashboard/Dashboard.tsx" mode="EXCERPT">
````typescript
// State
const [toastMessage, setToastMessage] = useState('');
const [toastType, setToastType] = useState<'success' | 'error' | 'info' | 'warning'>('success');
const [showToast, setShowToast] = useState(false);

// Helper functions
const showSuccessToast = (message: string) => {
  setToastMessage(message);
  setToastType('success');
  setShowToast(true);
};
````
</augment_code_snippet>

## Troubleshooting

### Toast Not Appearing
- Check `isVisible` prop is `true`
- Verify z-index isn't being overridden
- Check console for errors

### Toast Not Auto-Dismissing
- Verify `duration` prop is set and > 0
- Check if `onClose` callback is working

### Toast Appearing Behind Modal
- Toast has `z-index: 9999` by default
- If modal has higher z-index, adjust accordingly

## Support

For issues or questions:
1. Check this guide
2. Review the Dashboard implementation
3. Check browser console for errors
4. Verify all props are correctly passed

