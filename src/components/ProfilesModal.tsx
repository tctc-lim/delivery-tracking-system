import { useState, useEffect } from 'react';
import { Profile } from '@/types';

interface ProfilesModalProps {
    profile?: Profile | null;
    onSave: (profile: Profile) => void;
    onClose: () => void;
    step: number;
    setStep: (step: number) => void;
    isView?: boolean;
}

export function ProfilesModal({ profile, onSave, onClose, step, setStep, isView = false }: ProfilesModalProps) {
    const [formData, setFormData] = useState<Profile>({
        id: profile?.id || '',
        name: profile?.name || '',
        avatar_url: profile?.avatar_url || '', // Ensure initial value is defined
        email: profile?.email || '',
        role: profile?.role || 'agent',
        phone_number: profile?.phone_number || '',
        gender: profile?.gender || 'male',
        date_of_birth: profile?.date_of_birth || new Date(),
        age: profile?.age || 0,
        height: profile?.height || 0,
        guarantor_name: profile?.guarantor_name || '',
        guarantor_phone: profile?.guarantor_phone || '',
        created_at: profile?.created_at || new Date(),
    });

    const [avatarFile, setAvatarFile] = useState<File | null>(null); // Store the selected file

    useEffect(() => {
        const calculateAge = () => {
            const diff = Date.now() - formData.date_of_birth.getTime();
            const ageDate = new Date(diff);
            return Math.abs(ageDate.getUTCFullYear() - 1970);
        };
        setFormData(prev => ({ ...prev, age: calculateAge() }));
    }, [formData.date_of_birth]);

    // Handle file input change
    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            setAvatarFile(file);

            // Simulate generating a URL (replace with actual upload logic)
            const simulatedUrl = URL.createObjectURL(file); // Temporary URL for preview
            setFormData(prev => ({ ...prev, avatar_url: simulatedUrl }));

            // In a real app, upload the file and update with the server URL
            // Example: uploadFile(file).then(url => setFormData(prev => ({ ...prev, avatar_url: url })));
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'height' ? parseInt(value) : name === 'date_of_birth' ? new Date(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData); // Save the formData with the avatar_url
    };

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Name</label>
                            <input name="name" value={formData.name} onChange={handleChange} disabled={isView} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Avatar</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleAvatarChange}
                                disabled={isView}
                                className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:bg-gray-600 file:text-gray-300 hover:file:bg-gray-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Email</label>
                            <input name="email" type="email" value={formData.email} onChange={handleChange} disabled={isView} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Role</label>
                            <select name="role" value={formData.role} onChange={handleChange} disabled={isView} className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white">
                                <option value="admin">Admin</option>
                                <option value="agent">Agent</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Phone Number</label>
                            <input name="phone_number" value={formData.phone_number} onChange={handleChange} disabled={isView} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Gender</label>
                            <select name="gender" value={formData.gender} onChange={handleChange} disabled={isView} className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white">
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Date of Birth</label>
                            <input name="date_of_birth" type="date" value={formData.date_of_birth.toISOString().split('T')[0]} onChange={handleChange} disabled={isView} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Height (cm)</label>
                            <input name="height" type="number" value={formData.height} onChange={handleChange} disabled={isView} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Guarantor Name</label>
                            <input name="guarantor_name" value={formData.guarantor_name} onChange={handleChange} disabled={isView} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Guarantor Phone</label>
                            <input name="guarantor_phone" value={formData.guarantor_phone} onChange={handleChange} disabled={isView} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    // Preview section with dynamic avatar
    const previewContent = (
        <div className="mb-4 p-4 bg-gray-700 rounded-lg">
            <h3 className="text-lg font-semibold mb-2 text-gray-200">Preview</h3>
            <div className="flex items-center space-x-4">
                <div
                    className="w-16 h-16 bg-gray-600 rounded-full"
                    style={{
                        backgroundImage: formData.avatar_url ? `url(${formData.avatar_url})` : 'none',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />
                <div>
                    <p className="text-sm font-medium text-gray-300">{formData.name || 'N/A'}</p>
                </div>
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 bg-[#000000aa] bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                {/* Header with Progressive Steps */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold">{isView ? 'View Profile' : profile ? 'Edit Profile' : 'Add Profile'}</h2>
                    <div className="flex space-x-2">
                        {[1, 2, 3].map((s) => (
                            <span
                                key={s}
                                className={`w-2 h-2 rounded-full ${step === s ? 'bg-cyan-500' : 'bg-gray-600'}`}
                            />
                        ))}
                        <span className="ml-2 text-sm text-gray-400">Step {step}/3</span>
                    </div>
                </div>

                {/* Preview and Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Preview Column */}
                    <div className="col-span-1">
                        {previewContent}
                    </div>

                    {/* Form Column (2-in-1 grid) */}
                    <div className="col-span-2">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {renderStep()}
                            <div className="flex space-x-2 pt-4">
                                {step > 1 && !isView && (
                                    <button
                                        type="button"
                                        onClick={prevStep}
                                        className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded"
                                    >
                                        Back
                                    </button>
                                )}
                                {step < 3 && !isView && (
                                    <button
                                        type="button"
                                        onClick={nextStep}
                                        className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium"
                                    >
                                        Next
                                    </button>
                                )}
                                {step === 3 && !isView && (
                                    <button
                                        type="submit"
                                        className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium"
                                    >
                                        Save
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded"
                                >
                                    {isView ? 'Close' : 'Cancel'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}