import React from 'react';
import { SoulRecord } from '../../types';
import Avatar from '../Avatar/Avatar';
import './SoulRecordDetail.scss';

interface SoulRecordDetailProps {
  record: SoulRecord;
}

const SoulRecordDetail: React.FC<SoulRecordDetailProps> = ({ record }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDisplayName = () => {
    if (record.firstName && record.surname) {
      return `${record.firstName} ${record.surname}`;
    }
    if (record.firstName) return record.firstName;
    if (record.surname) return record.surname;
    return 'Unknown Person';
  };

  return (
    <div className="soul-record-detail">
      <div className="soul-record-detail__header">
        <Avatar 
          src={record.profilePicture} 
          alt={getDisplayName()}
          size="large"
        />
        <div className="soul-record-detail__title">
          <h3>{getDisplayName()}</h3>
          <p>Added on {formatDate(record.dateWon)}</p>
        </div>
      </div>

      <div className="soul-record-detail__content">
        <div className="soul-record-detail__section">
          <h4>Personal Information</h4>
          <div className="soul-record-detail__grid">
            <div className="soul-record-detail__field">
              <label>First Name</label>
              <p>{record.firstName || '-'}</p>
            </div>
            <div className="soul-record-detail__field">
              <label>Surname</label>
              <p>{record.surname || '-'}</p>
            </div>
            <div className="soul-record-detail__field">
              <label>Contact Number</label>
              <p>{record.contactNumber || '-'}</p>
            </div>
          </div>
        </div>

        <div className="soul-record-detail__section">
          <h4>Address Information</h4>
          <div className="soul-record-detail__grid">
            <div className="soul-record-detail__field">
              <label>Residence/Building</label>
              <p>{record.residence || '-'}</p>
            </div>
            <div className="soul-record-detail__field">
              <label>Room Number</label>
              <p>{record.roomNumber || '-'}</p>
            </div>
            <div className="soul-record-detail__field soul-record-detail__field--full">
              <label>Home Address</label>
              <p>{record.homeAddress || '-'}</p>
            </div>
          </div>
        </div>

        <div className="soul-record-detail__section">
          <h4>Record Information</h4>
          <div className="soul-record-detail__grid">
            <div className="soul-record-detail__field">
              <label>Date Won</label>
              <p>{formatDate(record.dateWon)}</p>
            </div>
            <div className="soul-record-detail__field">
              <label>Month</label>
              <p>{record.monthName} {record.year}</p>
            </div>
            <div className="soul-record-detail__field">
              <label>Last Updated</label>
              <p>{formatDate(record.updatedAt)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SoulRecordDetail;

