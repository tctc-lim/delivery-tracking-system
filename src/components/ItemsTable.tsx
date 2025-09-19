import { useState } from 'react';
import { Item } from '@/types';
import { Edit, Trash } from 'lucide-react';

interface ItemsTableProps {
    items: Item[];
    onEdit: (item: Item) => void;
    onDelete: (id: string) => void;
}

export function ItemsTable({ items, onEdit, onDelete }: ItemsTableProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const rowsPerPage = 10;

    const filteredItems = items.filter(item => {
        const lowerSearch = searchTerm.toLowerCase();
        return (
            item.name.toLowerCase().includes(lowerSearch) ||
            item.color.toLowerCase().includes(lowerSearch) ||
            item.description?.toLowerCase().includes(lowerSearch) || 'N/A'.toLowerCase().includes(lowerSearch)
        );
    });

    const pageCount = Math.ceil(filteredItems.length / rowsPerPage);
    const currentData = filteredItems.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center space-x-4">
                <input
                    type="text"
                    placeholder="Search items..."
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white focus:border-cyan-500"
                />
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-gray-800 border border-gray-700 rounded-lg">
                    <thead className="bg-gray-700">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Weight (kg)</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Color</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Size</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Description</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-gray-800 divide-y divide-gray-700">
                        {currentData.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-700">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{item.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{item.weight}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{item.color}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{item.size}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{item.description || 'N/A'}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                        item.status ? 'bg-green-900 text-green-100' : 'bg-red-900 text-red-100'
                                    }`}>
                                        {item.status ? 'Delivered' : 'Not Delivered'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex space-x-2">
                                    <button onClick={() => onEdit(item)} className="text-yellow-400 hover:text-yellow-300"><Edit className="h-4 w-4" /></button>
                                    <button onClick={() => onDelete(item.id)} className="text-red-400 hover:text-red-300"><Trash className="h-4 w-4" /></button>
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