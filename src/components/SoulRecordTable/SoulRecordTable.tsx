import React, { useState } from 'react';
import { SoulRecord } from '../../types';
import Avatar from '../Avatar/Avatar';
import Button from '../Button/Button';
import Pagination from '../Pagination/Pagination';
import './SoulRecordTable.scss';

interface SoulRecordTableProps {
  records: SoulRecord[];
  onView: (record: SoulRecord) => void;
  onEdit: (record: SoulRecord) => void;
  onDelete: (recordId: string) => void;
}

const SoulRecordTable: React.FC<SoulRecordTableProps> = ({
  records,
  onView,
  onEdit,
  onDelete
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  // Calculate pagination
  const totalPages = Math.ceil(records.length / recordsPerPage);
  const startIndex = (currentPage - 1) * recordsPerPage;
  const endIndex = startIndex + recordsPerPage;
  const currentRecords = records.slice(startIndex, endIndex);

  // Debug logging
  console.log('📊 SoulRecordTable: Rendering with records:', records.length);
  if (records.length > 0) {
    console.log('📊 SoulRecordTable: First record:', {
      id: records[0].id,
      firstName: records[0].firstName,
      surname: records[0].surname,
      hasProfilePicture: !!records[0].profilePicture,
      profilePictureLength: records[0].profilePicture?.length || 0
    });
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getDisplayName = (record: SoulRecord) => {
    if (record.firstName && record.surname) {
      return `${record.firstName} ${record.surname}`;
    }
    if (record.firstName) return record.firstName;
    if (record.surname) return record.surname;
    return 'Unknown';
  };

  if (records.length === 0) {
    return (
      <div className="soul-record-table__empty">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M32 20V32L40 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <h3>No records found</h3>
        <p>No soul records for this month yet. Add your first record to get started!</p>
      </div>
    );
  }

  return (
    <div className="soul-record-table">
      {/* Desktop Table View */}
      <div className="soul-record-table__desktop">
        <table className="soul-record-table__table">
          <thead>
            <tr>
              <th>#</th>
              <th>Picture</th>
              <th>Name</th>
              <th>Surname</th>
              <th>Contact</th>
              <th>Residence</th>
              <th>Room</th>
              <th>Date Added</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentRecords.map((record, index) => (
              <tr key={record.id}>
                <td className="soul-record-table__number">{startIndex + index + 1}</td>
                <td>
                  <Avatar 
                    src={record.profilePicture} 
                    alt={getDisplayName(record)}
                    size="small"
                  />
                </td>
                <td>
                  <button 
                    className="soul-record-table__name-link"
                    onClick={() => onView(record)}
                  >
                    {record.firstName || '-'}
                  </button>
                </td>
                <td>{record.surname || '-'}</td>
                <td>{record.contactNumber || '-'}</td>
                <td>{record.residence || '-'}</td>
                <td>{record.roomNumber || '-'}</td>
                <td>{formatDate(record.dateWon)}</td>
                <td>
                  <div className="soul-record-table__actions">
                    <button
                      className="soul-record-table__action-btn soul-record-table__action-btn--view"
                      onClick={() => onView(record)}
                      title="View details"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M1 8C1 8 3.5 3 8 3C12.5 3 15 8 15 8C15 8 12.5 13 8 13C3.5 13 1 8 1 8Z" stroke="currentColor" strokeWidth="1.5"/>
                        <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5"/>
                      </svg>
                    </button>
                    <button
                      className="soul-record-table__action-btn soul-record-table__action-btn--edit"
                      onClick={() => onEdit(record)}
                      title="Edit record"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M11.5 1.5L14.5 4.5L5 14H2V11L11.5 1.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    <button
                      className="soul-record-table__action-btn soul-record-table__action-btn--delete"
                      onClick={() => onDelete(record.id)}
                      title="Delete record"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M2 4H14M6 4V2H10V4M3 4L4 14H12L13 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="soul-record-table__mobile">
        {currentRecords.map((record, index) => (
          <div key={record.id} className="soul-record-table__card">
            <div className="soul-record-table__card-header">
              <div className="soul-record-table__card-number">#{startIndex + index + 1}</div>
              <Avatar 
                src={record.profilePicture} 
                alt={getDisplayName(record)}
                size="medium"
              />
              <div className="soul-record-table__card-info">
                <h4>{getDisplayName(record)}</h4>
                <p>{formatDate(record.dateWon)}</p>
              </div>
            </div>
            <div className="soul-record-table__card-details">
              {record.contactNumber && <p><strong>Contact:</strong> {record.contactNumber}</p>}
              {record.residence && <p><strong>Residence:</strong> {record.residence}</p>}
              {record.roomNumber && <p><strong>Room:</strong> {record.roomNumber}</p>}
            </div>
            <div className="soul-record-table__card-actions">
              <Button onClick={() => onView(record)} variant="secondary">View</Button>
              <Button onClick={() => onEdit(record)} variant="secondary">Edit</Button>
              <Button onClick={() => onDelete(record.id)} variant="danger">Delete</Button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default SoulRecordTable;

