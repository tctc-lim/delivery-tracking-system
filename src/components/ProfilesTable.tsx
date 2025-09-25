import { useState, useEffect } from 'react';
import Image from 'next/image';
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
    const [isImageLoading, setIsImageLoading] = useState(true);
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

    useEffect(() => {
        if (selectedProfile?.avatar_url) {
            setIsImageLoading(true);
            const img = new window.Image();
            img.src = selectedProfile.avatar_url;
            img.onload = () => setIsImageLoading(false);
            img.onerror = () => setIsImageLoading(false);
        } else {
            setIsImageLoading(false);
        }
    }, [selectedProfile?.avatar_url]);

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
                                        <Image src={profile.avatar_url} alt="Avatar" width={48} height={48} className="rounded-full" />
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
                <div className="fixed inset-0 bg-[#000000aa] bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-gray-900 text-white p-8 rounded-xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl transform transition-all duration-300">
                        <h2 className="text-2xl font-bold mb-6 text-cyan-300 border-b border-gray-700 pb-2">Profile Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Profile Info Section */}
                            <div className="space-y-4">
                                <div className="flex items-center space-x-4">
                                    {selectedProfile.avatar_url ? (
                                        <div className="relative w-20 h-20">
                                            {isImageLoading ? (
                                                <div className="w-20 h-20 bg-gray-700 rounded-full animate-pulse" />
                                            ) : (
                                                <Image
                                                    src={selectedProfile.avatar_url}
                                                    alt="Avatar"
                                                    width={80}
                                                    height={80}
                                                    className="rounded-full object-cover"
                                                />
                                            )}
                                        </div>
                                    ) : (
                                        <div className="w-20 h-20 bg-gray-700 rounded-full animate-pulse flex items-center justify-center">
                                            <span className="text-gray-500 text-sm">No Image</span>
                                        </div>
                                    )}
                                    <div>
                                        <p className="text-lg"><strong>Name:</strong> {selectedProfile.name || 'N/A'}</p>
                                        <p><strong>Email:</strong> {selectedProfile.email}</p>
                                        <p><strong>Role:</strong> {selectedProfile.role}</p>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <p><strong>Phone:</strong> {selectedProfile.phone_number || 'N/A'}</p>
                                    <p><strong>Gender:</strong> {selectedProfile.gender || 'N/A'}</p>
                                    <p><strong>DOB:</strong> {selectedProfile.date_of_birth?.toLocaleDateString() || 'N/A'}</p>
                                    <p><strong>Age:</strong> {selectedProfile.age || 'N/A'}</p>
                                    <p><strong>Height:</strong> {selectedProfile.height ? `${selectedProfile.height} cm` : 'N/A'}</p>
                                    <p><strong>Created At:</strong> {selectedProfile.created_at?.toLocaleDateString() || 'N/A'}</p>
                                </div>
                            </div>

                            {/* Signature and Documents Section */}
                            <div className="space-y-4">
                                {selectedProfile.signature_url && (
                                    <div>
                                        <strong className="block mb-2">Signature:</strong>
                                        <Image
                                            src={selectedProfile.signature_url}
                                            alt="Signature"
                                            width={320}
                                            height={160}
                                            className="h-auto w-auto max-w-full rounded-md shadow-md"
                                        />
                                    </div>
                                )}
                                <div>
                                    <strong className="block mb-2">Documents:</strong>
                                    {(selectedProfile.documents_urls?.length ?? 0) > 0 ? (
                                        <ul className="space-y-2">
                                            {(selectedProfile.documents_urls ?? []).map((url, idx) => (
                                                <li key={idx}>
                                                    <a
                                                        href={url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-cyan-400 hover:underline hover:text-cyan-300 transition-colors"
                                                    >
                                                        Document {idx + 1}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <span className="text-gray-500">N/A</span>
                                    )}
                                </div>
                            </div>

                            {/* Guarantors Section */}
                            <div className="col-span-1 md:col-span-2 space-y-4">
                                <strong className="block text-lg">Guarantors:</strong>
                                {(selectedProfile.guarantors?.length ?? 0) > 0 ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {(selectedProfile.guarantors ?? []).map((g, idx) => (
                                            <div key={idx} className="bg-gray-800 p-4 rounded-lg shadow-md">
                                                <p><strong>Name:</strong> {g.name || 'N/A'}</p>
                                                <p><strong>Phone:</strong> {g.phone || 'N/A'}</p>
                                                {g.signature_url && (
                                                    <div className="mt-2">
                                                        <strong>Signature:</strong>
                                                        <Image
                                                            src={g.signature_url}
                                                            alt={`Guarantor ${idx + 1} Signature`}
                                                            width={320}
                                                            height={160}
                                                            className="h-auto w-auto max-w-full rounded-md shadow-md"
                                                        />
                                                    </div>
                                                )}
                                                <div className="mt-2">
                                                    <strong>Documents:</strong>
                                                    {(g.documents_urls?.length ?? 0) > 0 ? (
                                                        <ul className="space-y-1">
                                                            {(g.documents_urls ?? []).map((url, i) => (
                                                                <li key={i}>
                                                                    <a
                                                                        href={url}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="text-cyan-400 hover:underline hover:text-cyan-300 transition-colors"
                                                                    >
                                                                        Doc {i + 1}
                                                                    </a>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    ) : (
                                                        <span className="text-gray-500">N/A</span>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <span className="text-gray-500">N/A</span>
                                )}
                            </div>
                        </div>
                        <button
                            onClick={() => setShowViewModal(false)}
                            className="mt-6 bg-cyan-500 hover:bg-cyan-600 float-right text-black px-4 py-2 rounded font-medium w-full md:w-auto"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}