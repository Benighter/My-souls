import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { SoulRecord, SoulRecordFormData } from '../../types';
import { soulRecordService } from '../../services/soulRecordService';
import Navigation from '../../components/Navigation/Navigation';
import MonthNavigator from '../../components/MonthNavigator/MonthNavigator';
import StatsCards from '../../components/StatsCards/StatsCards';
import SoulRecordTable from '../../components/SoulRecordTable/SoulRecordTable';
import SoulRecordForm from '../../components/SoulRecordForm/SoulRecordForm';
import SoulRecordDetailView from '../../components/SoulRecordDetailView/SoulRecordDetailView';
import Modal from '../../components/Modal/Modal';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import Toast from '../../components/Toast/Toast';
import Button from '../../components/Button/Button';
import Card from '../../components/Card/Card';
import './Dashboard.scss';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [allRecords, setAllRecords] = useState<SoulRecord[]>([]);
  const [monthRecords, setMonthRecords] = useState<SoulRecord[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<SoulRecord | null>(null);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error' | 'info' | 'warning'>('success');
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (user) {
      loadRecords();
    }
  }, [user]);

  useEffect(() => {
    filterRecordsByMonth();
  }, [currentMonth, allRecords]);

  // Debug: Monitor allRecords changes
  useEffect(() => {
    console.log('🔍 Dashboard: allRecords state changed');
    console.log('📊 Dashboard: New allRecords count:', allRecords.length);
    console.log('📊 Dashboard: Record IDs in state:', allRecords.map(r => r.id));
  }, [allRecords]);

  // Debug: Monitor monthRecords changes
  useEffect(() => {
    console.log('🔍 Dashboard: monthRecords state changed');
    console.log('📊 Dashboard: New monthRecords count:', monthRecords.length);
    console.log('📊 Dashboard: Record IDs in month view:', monthRecords.map(r => r.id));
  }, [monthRecords]);

  const loadRecords = async () => {
    if (!user) return;
    console.log('🔄 Dashboard: loadRecords called for user:', user.id);
    try {
      const userRecords = await soulRecordService.getUserRecords(user.id);
      console.log('📊 Dashboard: Loaded records count:', userRecords.length);
      console.log('📊 Dashboard: Record IDs:', userRecords.map(r => r.id));
      setAllRecords(userRecords);
    } catch (error) {
      console.error('❌ Dashboard: Error loading records:', error);
      showErrorToast('Failed to load records');
    }
  };

  const filterRecordsByMonth = async () => {
    if (!user) return;
    const month = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`;
    try {
      const filtered = await soulRecordService.getRecordsByMonth(user.id, month);
      setMonthRecords(filtered);
    } catch (error) {
      console.error('❌ Dashboard: Error filtering records:', error);
    }
  };

  const handleMonthChange = (newMonth: Date) => {
    setCurrentMonth(newMonth);
  };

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

  const handleAddRecord = async (formData: SoulRecordFormData) => {
    console.log('📥 Dashboard: handleAddRecord called');
    console.log('📥 Dashboard: Received formData:', {
      dateWon: formData.dateWon,
      firstName: formData.firstName,
      surname: formData.surname,
      hasProfilePicture: !!formData.profilePicture,
      profilePictureLength: formData.profilePicture?.length || 0,
      profilePicturePreview: formData.profilePicture?.substring(0, 50)
    });

    if (!user) {
      console.log('❌ Dashboard: No user found');
      showErrorToast('Failed to add record: No user found');
      return;
    }

    try {
      console.log('💾 Dashboard: Calling soulRecordService.createRecord');
      const createdRecord = await soulRecordService.createRecord(user.id, formData);
      console.log('✅ Dashboard: Record created:', {
        id: createdRecord.id,
        hasProfilePicture: !!createdRecord.profilePicture,
        profilePictureLength: createdRecord.profilePicture?.length || 0
      });

      await loadRecords();
      setShowAddModal(false);

      const name = formData.firstName || formData.surname || 'Record';
      showSuccessToast(`Successfully added ${name}`);
    } catch (error) {
      console.error('❌ Dashboard: Error adding record:', error);
      showErrorToast('Failed to add record. Please try again.');
    }
  };

  const handleEditRecord = async (formData: SoulRecordFormData) => {
    console.log('📝 Dashboard: handleEditRecord called');
    console.log('📝 Dashboard: Received formData:', {
      dateWon: formData.dateWon,
      firstName: formData.firstName,
      surname: formData.surname,
      hasProfilePicture: !!formData.profilePicture,
      profilePictureLength: formData.profilePicture?.length || 0
    });

    if (!user || !selectedRecord) {
      console.log('❌ Dashboard: No user or selected record');
      showErrorToast('Failed to update record: No record selected');
      return;
    }

    try {
      console.log('💾 Dashboard: Calling soulRecordService.updateRecord');
      const updatedRecord = await soulRecordService.updateRecord(selectedRecord.id, formData);
      console.log('✅ Dashboard: Record updated:', updatedRecord);

      await loadRecords();
      setShowEditModal(false);
      setSelectedRecord(null);

      const name = formData.firstName || formData.surname || 'Record';
      showSuccessToast(`Successfully updated ${name}`);
    } catch (error) {
      console.error('❌ Dashboard: Error updating record:', error);
      showErrorToast('Failed to update record. Please try again.');
    }
  };

  const handleDeleteClick = (recordOrId: SoulRecord | string) => {
    console.log('🗑️ Dashboard: handleDeleteClick called with:', typeof recordOrId);

    // Handle both SoulRecord object and string ID
    let record: SoulRecord | null = null;

    if (typeof recordOrId === 'string') {
      // If it's a string ID, find the record
      console.log('🔍 Dashboard: Received record ID, finding record...');
      record = allRecords.find(r => r.id === recordOrId) || null;
      if (!record) {
        console.error('❌ Dashboard: Record not found with ID:', recordOrId);
        showErrorToast('Record not found');
        return;
      }
    } else {
      // If it's already a SoulRecord object
      console.log('✅ Dashboard: Received full record object');
      record = recordOrId;
    }

    console.log('🗑️ Dashboard: Setting selected record:', {
      id: record.id,
      firstName: record.firstName,
      surname: record.surname
    });

    setSelectedRecord(record);
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedRecord) {
      showErrorToast('Failed to delete: No record selected');
      return;
    }

    try {
      console.log('🗑️ Dashboard: handleDeleteConfirm called');
      console.log('🗑️ Dashboard: Selected record to delete:', {
        id: selectedRecord.id,
        firstName: selectedRecord.firstName,
        surname: selectedRecord.surname
      });
      console.log('📊 Dashboard: Current allRecords count before delete:', allRecords.length);
      console.log('📊 Dashboard: Current monthRecords count before delete:', monthRecords.length);

      const recordName = selectedRecord.firstName || selectedRecord.surname || 'Record';
      const recordIdToDelete = selectedRecord.id;

      console.log('🗑️ Dashboard: Calling soulRecordService.deleteRecord...');
      await soulRecordService.deleteRecord(recordIdToDelete);

      console.log('🔄 Dashboard: Calling loadRecords to refresh data...');
      await loadRecords();

      console.log('🔄 Dashboard: Closing modals and clearing selection...');
      setShowDeleteConfirm(false);
      setShowViewModal(false); // Close view modal if open
      setSelectedRecord(null);

      console.log('✅ Dashboard: Delete operation completed successfully');
      showSuccessToast(`Successfully deleted ${recordName}`);
    } catch (error) {
      console.error('❌ Dashboard: Error deleting record:', error);
      showErrorToast('Failed to delete record. Please try again.');
      setShowDeleteConfirm(false);
    }
  };

  const handleViewRecord = (record: SoulRecord) => {
    setSelectedRecord(record);
    setShowViewModal(true);
  };

  const handleEditClick = (record: SoulRecord) => {
    setSelectedRecord(record);
    setShowEditModal(true);
  };

  // Calculate stats from loaded records instead of calling service methods
  const totalSouls = allRecords.length;
  const month = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`;
  const monthSouls = monthRecords.length;
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const monthName = monthNames[currentMonth.getMonth()];

  return (
    <div className="dashboard">
      <Navigation />

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Soul Tracker Dashboard</h1>
          <Button onClick={() => setShowAddModal(true)}>
            + Add Soul Record
          </Button>
        </div>

        <MonthNavigator
          currentMonth={currentMonth}
          onMonthChange={handleMonthChange}
        />

        <StatsCards
          totalSouls={totalSouls}
          monthSouls={monthSouls}
          monthName={monthName}
        />

        <Card className="dashboard-table-card">
          <div className="dashboard-table-header">
            <h2 className="section-title">Soul Records - {monthName} {currentMonth.getFullYear()}</h2>
            <p className="section-subtitle">{monthRecords.length} record{monthRecords.length !== 1 ? 's' : ''} this month</p>
          </div>

          <SoulRecordTable
            records={monthRecords}
            onView={handleViewRecord}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        </Card>
      </div>

      {/* Add Record Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Soul Record"
        size="large"
      >
        <SoulRecordForm
          onSubmit={handleAddRecord}
          onCancel={() => setShowAddModal(false)}
        />
      </Modal>

      {/* View Record Modal */}
      <Modal
        isOpen={showViewModal}
        onClose={() => {
          setShowViewModal(false);
          setSelectedRecord(null);
        }}
        title="Soul Record Details"
        size="large"
      >
        {selectedRecord && (
          <SoulRecordDetailView
            record={selectedRecord}
            onEdit={() => {
              setShowViewModal(false);
              handleEditClick(selectedRecord);
            }}
            onDelete={() => {
              setShowViewModal(false);
              handleDeleteClick(selectedRecord);
            }}
          />
        )}
      </Modal>

      {/* Edit Record Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedRecord(null);
        }}
        title="Edit Soul Record"
        size="large"
      >
        {selectedRecord && (
          <SoulRecordForm
            onSubmit={handleEditRecord}
            onCancel={() => {
              setShowEditModal(false);
              setSelectedRecord(null);
            }}
            initialData={{
              dateWon: selectedRecord.dateWon,
              profilePicture: selectedRecord.profilePicture,
              firstName: selectedRecord.firstName,
              surname: selectedRecord.surname,
              contactNumber: selectedRecord.contactNumber,
              residence: selectedRecord.residence,
              roomNumber: selectedRecord.roomNumber,
              homeAddress: selectedRecord.homeAddress
            }}
            isEditing
          />
        )}
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false);
          setSelectedRecord(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete Soul Record"
        message={`Are you sure you want to delete ${selectedRecord?.firstName || 'this'} ${selectedRecord?.surname || 'record'}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        type={toastType}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        duration={3000}
      />
    </div>
  );
};

export default Dashboard;

