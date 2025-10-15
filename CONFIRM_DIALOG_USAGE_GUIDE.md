# ConfirmDialog - Quick Usage Guide

## Import
```typescript
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
```

## Basic Setup
```typescript
// Add state
const [showConfirm, setShowConfirm] = useState(false);
const [itemToDelete, setItemToDelete] = useState<Item | null>(null);

// Handler to show dialog
const handleDeleteClick = (item: Item) => {
  setItemToDelete(item);
  setShowConfirm(true);
};

// Handler for confirmation
const handleConfirm = () => {
  if (itemToDelete) {
    // Perform the action
    deleteItem(itemToDelete.id);
    setItemToDelete(null);
  }
};
```

## Variant Examples

### 1. Danger (Delete/Remove)
```tsx
<ConfirmDialog
  isOpen={showDeleteConfirm}
  onClose={() => setShowDeleteConfirm(false)}
  onConfirm={handleDelete}
  title="Delete Item"
  message="Are you sure you want to delete this item? This action cannot be undone."
  confirmText="Delete"
  cancelText="Cancel"
  variant="danger"
/>
```

**Use for:**
- Deleting records
- Removing items
- Clearing data
- Permanent actions

### 2. Warning (Risky Actions)
```tsx
<ConfirmDialog
  isOpen={showWarning}
  onClose={() => setShowWarning(false)}
  onConfirm={handleProceed}
  title="Unsaved Changes"
  message="You have unsaved changes. Leaving now will discard them."
  confirmText="Leave Anyway"
  cancelText="Stay"
  variant="warning"
/>
```

**Use for:**
- Unsaved changes
- Leaving pages
- Overwriting data
- Potentially risky actions

### 3. Info (Informational)
```tsx
<ConfirmDialog
  isOpen={showInfo}
  onClose={() => setShowInfo(false)}
  onConfirm={handleExport}
  title="Export Data"
  message="This will download all your records as a CSV file."
  confirmText="Export"
  cancelText="Cancel"
  variant="info"
/>
```

**Use for:**
- Downloads
- Exports
- Sharing
- Non-destructive confirmations

## Common Patterns

### Pattern 1: Delete with Item Name
```tsx
<ConfirmDialog
  isOpen={showDeleteConfirm}
  onClose={() => {
    setShowDeleteConfirm(false);
    setSelectedItem(null);
  }}
  onConfirm={handleDeleteConfirm}
  title="Delete Soul Record"
  message={`Are you sure you want to delete ${selectedItem?.name}? This action cannot be undone.`}
  confirmText="Delete"
  cancelText="Cancel"
  variant="danger"
/>
```

### Pattern 2: Logout Confirmation
```tsx
<ConfirmDialog
  isOpen={showLogoutConfirm}
  onClose={() => setShowLogoutConfirm(false)}
  onConfirm={handleLogout}
  title="Logout"
  message="Are you sure you want to logout?"
  confirmText="Logout"
  cancelText="Stay Logged In"
  variant="warning"
/>
```

### Pattern 3: Batch Delete
```tsx
<ConfirmDialog
  isOpen={showBatchDelete}
  onClose={() => setShowBatchDelete(false)}
  onConfirm={handleBatchDelete}
  title="Delete Multiple Records"
  message={`Are you sure you want to delete ${selectedItems.length} records? This action cannot be undone.`}
  confirmText={`Delete ${selectedItems.length} Records`}
  cancelText="Cancel"
  variant="danger"
/>
```

### Pattern 4: Account Deletion
```tsx
<ConfirmDialog
  isOpen={showAccountDelete}
  onClose={() => setShowAccountDelete(false)}
  onConfirm={handleAccountDelete}
  title="Delete Account"
  message="This will permanently delete your account and all associated data. This action cannot be undone."
  confirmText="Delete My Account"
  cancelText="Keep My Account"
  variant="danger"
/>
```

## Props Reference

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `isOpen` | boolean | Yes | - | Controls dialog visibility |
| `onClose` | () => void | Yes | - | Called when dialog closes |
| `onConfirm` | () => void | Yes | - | Called when user confirms |
| `title` | string | Yes | - | Dialog title |
| `message` | string | Yes | - | Dialog message |
| `confirmText` | string | No | "Confirm" | Confirm button text |
| `cancelText` | string | No | "Cancel" | Cancel button text |
| `variant` | 'danger' \| 'warning' \| 'info' | No | 'danger' | Visual style |

## Styling Customization

The component uses the app's design system variables. To customize:

### Colors
Edit `src/styles/variables.scss`:
```scss
$danger-color: #dc2626;   // Red
$warning-color: #d97706;  // Orange
$info-color: #0284c7;     // Blue
```

### Animations
Edit `src/components/ConfirmDialog/ConfirmDialog.scss`:
```scss
animation: fadeIn 0.2s ease;      // Overlay fade
animation: slideUp 0.3s ease;     // Dialog slide
```

## Best Practices

### 1. Clear Messages
✅ **Good:** "Are you sure you want to delete Tholoana M? This action cannot be undone."
❌ **Bad:** "Delete?"

### 2. Specific Button Text
✅ **Good:** "Delete Record", "Leave Page", "Export Data"
❌ **Bad:** "OK", "Yes", "Confirm"

### 3. Use Appropriate Variants
- **Danger:** Destructive, permanent actions
- **Warning:** Potentially risky actions
- **Info:** Informational, non-destructive

### 4. Include Consequences
✅ **Good:** "This action cannot be undone."
✅ **Good:** "You will lose all unsaved changes."
❌ **Bad:** No mention of consequences

### 5. Clean Up State
```typescript
onClose={() => {
  setShowConfirm(false);
  setSelectedItem(null);  // Clean up
}}
```

## Accessibility Tips

1. **Use descriptive titles:** Screen readers announce the title first
2. **Clear button labels:** Avoid generic "OK" or "Yes"
3. **Keyboard support:** Dialog supports Escape key and Tab navigation
4. **Focus management:** First button receives focus when opened

## Mobile Considerations

- Buttons stack vertically on mobile
- Full-width buttons for easy tapping
- Larger touch targets
- Reduced padding for smaller screens

## Common Mistakes to Avoid

### ❌ Don't: Forget to clean up state
```typescript
onClose={() => setShowConfirm(false)}  // Missing cleanup
```

### ✅ Do: Clean up properly
```typescript
onClose={() => {
  setShowConfirm(false);
  setSelectedItem(null);
}}
```

### ❌ Don't: Use generic messages
```typescript
message="Are you sure?"
```

### ✅ Do: Be specific
```typescript
message="Are you sure you want to delete this soul record? This action cannot be undone."
```

### ❌ Don't: Forget variant
```typescript
// Defaults to danger, might not be appropriate
<ConfirmDialog ... />
```

### ✅ Do: Choose appropriate variant
```typescript
<ConfirmDialog variant="warning" ... />
```

## Testing

### Manual Testing Checklist
- [ ] Dialog opens on trigger
- [ ] Cancel button closes dialog
- [ ] Confirm button executes action
- [ ] Click outside closes dialog
- [ ] Escape key closes dialog
- [ ] Animations are smooth
- [ ] Mobile layout works
- [ ] Buttons are accessible

### Unit Test Example
```typescript
describe('ConfirmDialog', () => {
  it('calls onConfirm when confirm button is clicked', () => {
    const onConfirm = jest.fn();
    render(
      <ConfirmDialog
        isOpen={true}
        onClose={() => {}}
        onConfirm={onConfirm}
        title="Test"
        message="Test message"
      />
    );
    
    fireEvent.click(screen.getByText('Confirm'));
    expect(onConfirm).toHaveBeenCalled();
  });
});
```

## Quick Reference

### Minimal Example
```tsx
<ConfirmDialog
  isOpen={show}
  onClose={() => setShow(false)}
  onConfirm={handleAction}
  title="Confirm"
  message="Are you sure?"
/>
```

### Full Example
```tsx
<ConfirmDialog
  isOpen={showDeleteConfirm}
  onClose={() => {
    setShowDeleteConfirm(false);
    setSelectedRecord(null);
  }}
  onConfirm={handleDeleteConfirm}
  title="Delete Soul Record"
  message={`Are you sure you want to delete ${selectedRecord?.firstName} ${selectedRecord?.surname}? This action cannot be undone.`}
  confirmText="Delete"
  cancelText="Cancel"
  variant="danger"
/>
```

## Support

For issues or questions:
1. Check the implementation in `src/components/ConfirmDialog/`
2. Review examples in `src/pages/Dashboard/Dashboard.tsx`
3. See full documentation in `CONFIRM_DIALOG_IMPLEMENTATION.md`

