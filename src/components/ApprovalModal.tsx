'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Delivery } from '@/types';

interface Props {
  delivery: Delivery;
  open: boolean;
  onClose: () => void;
  onApprove: (delivery: Delivery, approved: boolean, comment?: string) => void;
}

export function ApprovalModal({ delivery, open, onClose, onApprove }: Props) {
  const [comment, setComment] = useState('');
  const [approved, setApproved] = useState(true);

  const handleSubmit = () => {
    onApprove(delivery, approved, comment || undefined);
    setComment('');
    setApproved(true);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Verify Document for {delivery.item_name}</DialogTitle>
        </DialogHeader>
        <p className="mb-4">Document: <a href={delivery.document_url || '#'} className="text-blue-600 hover:underline">{delivery.document_url || 'N/A'}</a></p>
        <div className="space-y-2 mb-4">
          <label className="flex items-center">
            <input 
              type="radio" 
              checked={approved} 
              onChange={() => setApproved(true)} 
              className="mr-2"
            />
            Accept
          </label>
          <label className="flex items-center">
            <input 
              type="radio" 
              checked={!approved} 
              onChange={() => setApproved(false)} 
              className="mr-2"
            />
            Reject
          </label>
        </div>
        {!approved && (
          <textarea 
            value={comment} 
            onChange={(e) => setComment(e.target.value)} 
            placeholder="Reason for rejection"
            className="w-full p-2 border rounded mb-4"
            rows={3}
          />
        )}
        <div className="flex justify-end space-x-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit}>{approved ? 'Accept' : 'Reject'}</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}