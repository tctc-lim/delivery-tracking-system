'use client';
import { useMemo, useState } from 'react';
import { format } from 'date-fns';
import { Delivery } from '@/types';
import { Eye, Trash, MapPin, Edit2 } from 'lucide-react';

interface Props {
    deliveries: Delivery[];
    role: 'admin' | 'agent';
    onSelect?: (delivery: Delivery) => void;
    onVerify?: () => void;
    onEdit?: (delivery: Delivery) => void;
    onView?: (delivery: Delivery) => void;
    onDelete?: (id: string) => void;
    onUpdateStatus?: (deliveryId: string, newStatus: 'In Transit' | 'Completed', comment?: string) => void;
    onPostComment?: (deliveryId: string, comment: string) => void;
    onUpdateLocation?: (deliveryId: string) => void;
}

export function DeliveryTable({ deliveries, role, onEdit, onView, onDelete, onUpdateLocation }: Props) {
    const columns = useMemo(() => [
        { key: 'item', label: 'Item' },
        { key: 'agentName', label: 'Agent' },
        { key: 'startDate', label: 'Start Date' },
        { key: 'expectedDeliveryDate', label: 'Expected Date' },
        { key: 'status', label: 'Status' },
        { key: 'location', label: 'Location' },
        ...(role === 'admin' ? [{ key: 'actions', label: 'Actions' }] : [{ key: 'actions', label: 'Actions' }]),
    ], [role]);

    const [currentPage, setCurrentPage] = useState(1);
    const rowsPerPage = 10;

    const pageCount = Math.ceil(deliveries.length / rowsPerPage);
    const currentData = deliveries.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    return (
        <div className="space-y-4">
            <div className="overflow-x-auto">
                <table className="min-w-full bg-gray-800 border border-gray-700 rounded-lg">
                    <thead className="bg-gray-700">
                        <tr>
                            {columns.map(col => <th key={col.key} className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">{col.label}</th>)}
                        </tr>
                    </thead>
                    <tbody className="bg-gray-800 divide-y divide-gray-700">
                        {currentData.map(delivery => (
                            <tr key={delivery.id} className="hover:bg-gray-700">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{delivery.item_name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{delivery.agent_name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{format(delivery.start_date, 'MMM dd, yyyy')}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{format(delivery.expected_delivery_date, 'MMM dd, yyyy')}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                        delivery.status === 'Completed' ? 'bg-green-900 text-green-100' :
                                        delivery.status === 'In Transit' ? 'bg-blue-900 text-blue-100' :
                                        delivery.status === 'Rejected' ? 'bg-red-900 text-red-100' :
                                        'bg-yellow-900 text-yellow-100'
                                    }`}>
                                        {delivery.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{delivery.delivery_location || 'N/A'}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <div className="flex items-center space-x-3">
                                        {onView && (
                                            <button onClick={() => onView(delivery)} className="text-cyan-400 hover:text-cyan-300">
                                                <Eye className="h-4 w-4" />
                                            </button>
                                        )}
                                        {onEdit && (
                                            <button onClick={() => onEdit(delivery)} className="text-yellow-400 hover:text-yellow-300">
                                                <Edit2 className="h-4 w-4" />
                                            </button>
                                        )}
                                        {onUpdateLocation && delivery.status === 'In Transit' && (
                                            <button onClick={() => onUpdateLocation(delivery.id)} className="text-green-400 hover:text-green-300">
                                                <MapPin className="h-4 w-4" />
                                            </button>
                                        )}
                                        {onDelete && (
                                            <button onClick={() => onDelete(delivery.id)} className="text-red-400 hover:text-red-300">
                                                <Trash className="h-4 w-4" />
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="flex justify-center items-center space-x-2">
                {Array.from({ length: pageCount }, (_, i) => i + 1).map(page => (
                    <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`px-3 py-1 rounded ${currentPage === page ? 'bg-cyan-500 text-black' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
                    >
                        {page}
                    </button>
                ))}
            </div>
        </div>
    );
}