// @/components/DeliveriesFilters.tsx

interface DeliveriesFiltersProps {
    filters: { status: string; search: string };
    onChange: (filters: { status: string; search: string }) => void;
}

export function DeliveriesFilters({ filters, onChange }: DeliveriesFiltersProps) {
    const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onChange({ ...filters, status: e.target.value });
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange({ ...filters, search: e.target.value });
    };

    return (
        <div className="flex space-x-4 mb-4 flex-wrap gap-3">
            <div>
                <label className="block text-sm font-medium mb-1 text-gray-300">Status</label>
                <select value={filters.status} onChange={handleStatusChange} className="p-2 bg-gray-700 border border-gray-600 rounded text-white">
                    <option value="">All</option>
                    <option value="Pending">Pending</option>
                    <option value="In Transit">In Transit</option>
                    <option value="Completed">Completed</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium mb-1 text-gray-300">Search</label>
                <input value={filters.search} onChange={handleSearchChange} placeholder="Search by item name" className="p-2 bg-gray-700 border border-gray-600 rounded text-white" />
            </div>
        </div>
    );
}