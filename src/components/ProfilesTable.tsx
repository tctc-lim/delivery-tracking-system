import { useState } from 'react';
import { Profile } from '@/types';
import { Edit, Trash } from 'lucide-react';

interface ProfilesTableProps {
    profiles: Profile[];
    onEdit: (profile: Profile) => void;
    onDelete: (id: string) => void;
}

export function ProfilesTable({ profiles, onEdit, onDelete }: ProfilesTableProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const rowsPerPage = 10;

    const filteredProfiles = profiles.filter(profile => {
        const lowerSearch = searchTerm.toLowerCase();
        return (
            profile.name?.toLowerCase().includes(lowerSearch) ||
            profile.email.toLowerCase().includes(lowerSearch) ||
            profile.role.toLowerCase().includes(lowerSearch) ||
            profile.phone_number.toLowerCase().includes(lowerSearch) ||
            profile.gender.toLowerCase().includes(lowerSearch) ||
            profile.guarantor_name.toLowerCase().includes(lowerSearch) ||
            profile.guarantor_phone.toLowerCase().includes(lowerSearch)
        );
    });

    const pageCount = Math.ceil(filteredProfiles.length / rowsPerPage);
    const currentData = filteredProfiles.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    return (
        <div className="space-y-4">
            <input
                type="text"
                placeholder="Search profiles..."
                value={searchTerm}
                onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                }}
                className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white focus:border-cyan-500"
            />
            <div className="overflow-x-auto">
                <table className="min-w-full bg-gray-800 border border-gray-700 rounded-lg">
                    <thead className="bg-gray-700">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Avatar</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Role</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Phone</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Gender</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">DOB</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Age</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Height (cm)</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Guarantor Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Guarantor Phone</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-gray-800 divide-y divide-gray-700">
                        {currentData.map((profile) => (
                            <tr key={profile.id} className="hover:bg-gray-700">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {profile.avatar_url ? (
                                        <div className="w-12 h-12 bg-gray-600 rounded-full" />
                                        // <Image src={profile.avatar_url} alt="Avatar" width={32} height={32} className="rounded-full" />
                                    ) : (
                                        <div className="w-12 h-12 bg-gray-600 rounded-full" />
                                    )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{profile.name || 'N/A'}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{profile.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{profile.role}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{profile.phone_number}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{profile.gender}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{profile.date_of_birth.toLocaleDateString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{profile.age}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{profile.height}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{profile.guarantor_name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{profile.guarantor_phone}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <div className='flex space-x-2 h-full items-center'>
                                        <button onClick={() => onEdit(profile)} className="text-yellow-400 hover:text-yellow-300"><Edit className="h-4 w-4" /></button>
                                        <button onClick={() => onDelete(profile.id)} className="text-red-400 hover:text-red-300"><Trash className="h-4 w-4" /></button>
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