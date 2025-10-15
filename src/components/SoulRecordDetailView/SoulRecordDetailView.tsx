import React from 'react';
import { SoulRecord } from '../../types';
import SoulRecordDetail from '../SoulRecordDetail/SoulRecordDetail';
import Button from '../Button/Button';
import './SoulRecordDetailView.scss';

interface SoulRecordDetailViewProps {
  record: SoulRecord;
  onEdit: () => void;
  onDelete: () => void;
}

const SoulRecordDetailView: React.FC<SoulRecordDetailViewProps> = ({ 
  record, 
  onEdit, 
  onDelete 
}) => {
  return (
    <div className="soul-record-detail-view">
      <div className="soul-record-detail-view__content">
        <SoulRecordDetail record={record} />
      </div>
      <div className="soul-record-detail-view__actions">
        <Button onClick={onEdit}>
          Edit Record
        </Button>
        <Button onClick={onDelete} variant="danger">
          Delete Record
        </Button>
      </div>
    </div>
  );
};

export default SoulRecordDetailView;

