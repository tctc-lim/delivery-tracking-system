'use client';
import { useState } from 'react';
import { Delivery } from '@/types';
import { toast } from 'react-hot-toast';

interface DeliveryStatusUpdateModalProps {
    delivery: Delivery;
    open: boolean;
    onClose: () => void;
    onUpdateStatus: (deliveryId: string, newStatus: 'In Transit' | 'Completed', comment?: string) => void;
}

export function DeliveryStatusUpdateModal({ delivery, open, onClose, onUpdateStatus }: DeliveryStatusUpdateModalProps) {
    const [comment, setComment] = useState('');
    const [newStatus, setNewStatus] = useState<'In Transit' | 'Completed' | ''>('');

    if (!open) return null;

    const handleSubmit = () => {
        if (newStatus && (newStatus === 'In Transit' || newStatus === 'Completed')) {
            onUpdateStatus(delivery.id, newStatus, comment || undefined);
            setComment('');
            setNewStatus('');
            onClose();
        } else {
            toast.error('Please select a valid status.');
        }
    };

    return (
        <div className="fixed inset-0 bg-[#000000aa] bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
                <h2 className="text-xl font-semibold mb-4">Update Delivery Status</h2>
                <div className="space-y-4">
                    <p className="text-sm text-gray-300">Item: {delivery.item_name}</p>
                    <select
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value as 'In Transit' | 'Completed' | '')}
                        className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                    >
                        <option value="">Select Status</option>
                        <option value="In Transit">In Transit</option>
                        <option value="Completed">Completed</option>
                    </select>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Add a comment (optional)"
                        className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                    />
                    <button
                        onClick={handleSubmit}
                        className="w-full bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium"
                        disabled={!newStatus}
                    >
                        Update Status
                    </button>
                    <button
                        onClick={onClose}
                        className="w-full mt-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}