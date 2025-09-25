import { useState } from 'react';
import { Profile } from '@/types';
import { Edit, Trash, Eye } from 'lucide-react';

interface ProfilesTableProps {
    profiles: Profile[];
    onEdit: (profile: Profile) => void;
    onDelete: (id: string) => void;
}

export function ProfilesTable({ profiles, onEdit, onDelete }: ProfilesTableProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showViewModal, setShowViewModal] = useState(false);
    const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
    const rowsPerPage = 10;

    const filteredProfiles = profiles.filter(profile => {
        const lowerSearch = searchTerm.toLowerCase();
        return (
            profile.name?.toLowerCase().includes(lowerSearch) ||
            profile.email.toLowerCase().includes(lowerSearch) ||
            profile.role.toLowerCase().includes(lowerSearch) ||
            profile.phone_number.toLowerCase().includes(lowerSearch) ||
            profile.gender.toLowerCase().includes(lowerSearch) ||
            profile.signature_url?.toLowerCase().includes(lowerSearch) ||
            (profile.documents_urls?.some(u => u.toLowerCase().includes(lowerSearch)) ?? false) ||
            (profile.guarantors?.some(g =>
                g.name.toLowerCase().includes(lowerSearch) ||
                g.phone.toLowerCase().includes(lowerSearch) ||
                (g.signature_url ?? '').toLowerCase().includes(lowerSearch) ||
                (g.documents_urls?.some(u => u.toLowerCase().includes(lowerSearch)) ?? false)
            ) ?? false) ||
            profile.created_at.toLocaleString().toLowerCase().includes(lowerSearch)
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
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Created At</th>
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
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{profile.created_at.toLocaleDateString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <div className='flex space-x-2 h-full items-center'>
                                        <button onClick={() => { setSelectedProfile(profile); setShowViewModal(true); }} className="text-cyan-400 hover:text-cyan-300"><Eye className="h-4 w-4" /></button>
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

            {showViewModal && selectedProfile && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-gray-800 p-6 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
                        <h2 className="text-xl font-bold mb-4">Profile Details</h2>
                        <div className="space-y-4">
                            <div className="flex items-center space-x-4">
                                {selectedProfile.avatar_url ? (
                                    <img src={selectedProfile.avatar_url} alt="Avatar" className="w-16 h-16 rounded-full" />
                                ) : (
                                    <div className="w-16 h-16 bg-gray-600 rounded-full" />
                                )}
                                <div>
                                    <p><strong>Name:</strong> {selectedProfile.name || 'N/A'}</p>
                                    <p><strong>Email:</strong> {selectedProfile.email}</p>
                                    <p><strong>Role:</strong> {selectedProfile.role}</p>
                                </div>
                            </div>
                            <p><strong>Phone:</strong> {selectedProfile.phone_number}</p>
                            <p><strong>Gender:</strong> {selectedProfile.gender}</p>
                            <p><strong>DOB:</strong> {selectedProfile.date_of_birth.toLocaleDateString()}</p>
                            <p><strong>Age:</strong> {selectedProfile.age}</p>
                            <p><strong>Height:</strong> {selectedProfile.height} cm</p>
                            <p><strong>Created At:</strong> {selectedProfile.created_at.toLocaleDateString()}</p>
                            {selectedProfile.signature_url && (
                                <div>
                                    <strong>Signature:</strong>
                                    <img src={selectedProfile.signature_url} alt="Signature" className="max-w-xs" />
                                </div>
                            )}
                            <div>
                                <strong>Documents:</strong>
                                {(selectedProfile.documents_urls?.length ?? 0) > 0 ? (
                                    <ul>
                                        {(selectedProfile.documents_urls ?? []).map((url, idx) => (
                                            <li key={idx}>
                                                <a href={url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Document {idx + 1}</a>
                                            </li>
                                        ))}
                                    </ul>
                                ) : ' N/A'}
                            </div>
                            <div>
                                <strong>Guarantors:</strong>
                                {(selectedProfile.guarantors?.length ?? 0) > 0 ? (
                                    <ul>
                                        {(selectedProfile.guarantors ?? []).map((g, idx) => (
                                            <li key={idx} className="mb-4">
                                                <p><strong>Name:</strong> {g.name}</p>
                                                <p><strong>Phone:</strong> {g.phone}</p>
                                                {g.signature_url && (
                                                    <div>
                                                        <strong>Signature:</strong>
                                                        <img src={g.signature_url} alt={`Guarantor ${idx + 1} Signature`} className="max-w-xs" />
                                                    </div>
                                                )}
                                                <div>
                                                    <strong>Documents:</strong>
                                                    {(g.documents_urls?.length ?? 0) > 0 ? (
                                                        <ul>
                                                            {(g.documents_urls ?? []).map((url, i) => (
                                                                <li key={i}>
                                                                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Doc {i + 1}</a>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    ) : ' N/A'}
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                ) : ' N/A'}
                            </div>
                        </div>
                        <button
                            onClick={() => setShowViewModal(false)}
                            className="mt-4 bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}