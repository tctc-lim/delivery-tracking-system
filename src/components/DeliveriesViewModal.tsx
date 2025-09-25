import { Delivery } from '@/types';

interface DeliveriesViewModalProps {
    delivery: Delivery;
    onClose: () => void;
}

export function DeliveriesViewModal({ delivery, onClose }: DeliveriesViewModalProps) {
    return (
        <div className="fixed inset-0 bg-[#000000aa] bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-xl p-6 w-full max-w-lg max-h-[85vh] overflow-y-auto shadow-lg">
                <h2 className="text-2xl font-bold mb-6 text-white border-b border-gray-700 pb-2">Delivery Details</h2>
                <div className="space-y-4">
                    <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                        <p className="text-sm text-gray-300"><span className="font-medium text-gray-200">Item:</span> {delivery.item_name}</p>
                        <p className="text-sm text-gray-300"><span className="font-medium text-gray-200">Weight:</span> {delivery.weight} kg</p>
                        <p className="text-sm text-gray-300"><span className="font-medium text-gray-200">Agent:</span> {delivery.agent_name}</p>
                        <p className="text-sm text-gray-300"><span className="font-medium text-gray-200">Start Date:</span> {delivery.start_date.toLocaleDateString()}</p>
                        <p className="text-sm text-gray-300"><span className="font-medium text-gray-200">Expected Delivery:</span> {delivery.expected_delivery_date.toLocaleDateString()}</p>
                        <p className="text-sm text-gray-300"><span className="font-medium text-gray-200">Location:</span> {delivery.delivery_location}</p>
                        <p className="text-sm text-gray-300"><span className="font-medium text-gray-200">Status:</span> <span className="capitalize">{delivery.status}</span></p>
                        <p className="text-sm text-gray-300"><span className="font-medium text-gray-200">Comments:</span> {delivery.comments || 'N/A'}</p>
                    </div>
                    {delivery.status === 'In Transit' && delivery.updates && delivery.updates.length > 0 && (
                        <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                            <h3 className="text-xl font-semibold mb-4 text-gray-100 border-b border-gray-700 pb-2">Updates</h3>
                            <ul className="space-y-3">
                                {delivery.updates.map((update, index) => (
                                    <li key={index} className="bg-gray-800 p-3 rounded-lg border border-gray-600">
                                        <p className="text-sm text-gray-300"><span className="font-medium text-gray-200">Time:</span> {update.timestamp.toLocaleString()}</p>
                                        <p className="text-sm text-gray-300"><span className="font-medium text-gray-200">Location:</span> {update.location}</p>
                                        <p className="text-sm text-gray-300"><span className="font-medium text-gray-200">Comment:</span> {update.comment || 'N/A'}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
                <div className="flex justify-end mt-6">
                    <button
                        onClick={onClose}
                        className="bg-gray-600 hover:bg-gray-500 text-white font-medium px-5 py-2 rounded-lg transition duration-200 ease-in-out"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}