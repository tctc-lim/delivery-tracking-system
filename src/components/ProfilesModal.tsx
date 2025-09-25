import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Profile } from '@/types';

type Guarantor = NonNullable<Profile['guarantors']>[number];

interface ProfilesModalProps {
    profile?: Profile | null;
    onSave: (profile: Profile) => void;
    onClose: () => void;
    step: number;
    setStep: (step: number) => void;
}

export function ProfilesModal({ profile, onSave, onClose, step, setStep }: ProfilesModalProps) {
    const [formData, setFormData] = useState<Profile>({
        id: profile?.id || '',
        name: profile?.name || '',
        avatar_url: profile?.avatar_url || '',
        email: profile?.email || '',
        role: profile?.role || 'agent',
        phone_number: profile?.phone_number || '',
        gender: profile?.gender || 'male',
        date_of_birth: profile?.date_of_birth || new Date(),
        age: profile?.age || 0,
        height: profile?.height || 0,
        created_at: profile?.created_at || new Date(),
        signature_url: profile?.signature_url || '',
        documents_urls: profile?.documents_urls || [],
        guarantors: profile?.guarantors || [],
    });

    

    useEffect(() => {
        const calculateAge = () => {
            const diff = Date.now() - formData.date_of_birth.getTime();
            const ageDate = new Date(diff);
            return Math.abs(ageDate.getUTCFullYear() - 1970);
        };
        setFormData(prev => ({ ...prev, age: calculateAge() }));
    }, [formData.date_of_birth]);

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const simulatedUrl = URL.createObjectURL(file);
            setFormData(prev => ({ ...prev, avatar_url: simulatedUrl }));
        }
    };

    const handleSignatureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const simulatedUrl = URL.createObjectURL(file);
            setFormData(prev => ({ ...prev, signature_url: simulatedUrl }));
        }
    };

    const handleDocumentsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            const urls = files.map(file => URL.createObjectURL(file));
            setFormData(prev => ({ ...prev, documents_urls: urls }));
        }
    };

    const addGuarantor = () => {
        setFormData(prev => ({
            ...prev,
            guarantors: [...(prev.guarantors ?? []), { name: '', phone: '', signature_url: '', documents_urls: [] }]
        }));
    };

    const removeGuarantor = (index: number) => {
        setFormData(prev => ({
            ...prev,
            guarantors: (prev.guarantors ?? []).filter((_, i) => i !== index)
        }));
    };

    const updateGuarantor = (index: number, field: keyof Guarantor, value: string) => {
        setFormData(prev => {
            const guarantors = [...(prev.guarantors ?? [])];
            guarantors[index] = { ...guarantors[index], [field]: value };
            return { ...prev, guarantors };
        });
    };

    const handleGuarantorSignatureChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const simulatedUrl = URL.createObjectURL(file);
            setFormData(prev => {
                const guarantors = [...(prev.guarantors ?? [])];
                guarantors[index] = { ...guarantors[index], signature_url: simulatedUrl };
                return { ...prev, guarantors };
            });
        }
    };

    const handleGuarantorDocumentsChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            const urls = files.map(file => URL.createObjectURL(file));
            setFormData(prev => {
                const guarantors = [...(prev.guarantors ?? [])];
                guarantors[index] = { ...guarantors[index], documents_urls: urls };
                return { ...prev, guarantors };
            });
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'height' ? parseInt(value) || 0 : name === 'date_of_birth' ? new Date(value) : value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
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
                            <input name="name" value={formData.name} onChange={handleChange} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Avatar</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleAvatarChange}
                                className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:bg-gray-600 file:text-gray-300 hover:file:bg-gray-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Email</label>
                            <input name="email" type="email" value={formData.email} onChange={handleChange} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Role</label>
                            <select name="role" value={formData.role} onChange={handleChange} className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white">
                                <option value="admin">Admin</option>
                                <option value="agent">Agent</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Phone Number</label>
                            <input name="phone_number" value={formData.phone_number} onChange={handleChange} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Gender</label>
                            <select name="gender" value={formData.gender} onChange={handleChange} className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white">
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
                            <input name="date_of_birth" type="date" value={formData.date_of_birth.toISOString().split('T')[0]} onChange={handleChange} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Height (cm)</label>
                            <input name="height" type="number" value={formData.height} onChange={handleChange} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Signature</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleSignatureChange}
                                className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:bg-gray-600 file:text-gray-300 hover:file:bg-gray-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Documents</label>
                            <input
                                type="file"
                                multiple
                                accept=".pdf"
                                onChange={handleDocumentsChange}
                                className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:bg-gray-600 file:text-gray-300 hover:file:bg-gray-500"
                            />
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-200">Guarantors</h3>
                        {(formData.guarantors ?? []).map((guarantor, index) => (
                            <div key={index} className="border border-gray-600 p-4 rounded-lg space-y-2">
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Name</label>
                                    <input
                                        value={guarantor.name}
                                        onChange={(e) => updateGuarantor(index, 'name', e.target.value)}
                                        required
                                        className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Phone</label>
                                    <input
                                        value={guarantor.phone}
                                        onChange={(e) => updateGuarantor(index, 'phone', e.target.value)}
                                        required
                                        className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Signature</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => handleGuarantorSignatureChange(index, e)}
                                        className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:bg-gray-600 file:text-gray-300 hover:file:bg-gray-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Documents</label>
                                    <input
                                        type="file"
                                        multiple
                                        accept=".pdf"
                                        onChange={(e) => handleGuarantorDocumentsChange(index, e)}
                                        className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:bg-gray-600 file:text-gray-300 hover:file:bg-gray-500"
                                    />
                                </div>
                                <button
                                    type="button"
                                    onClick={() => removeGuarantor(index)}
                                    className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded"
                                >
                                    Remove Guarantor
                                </button>
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={addGuarantor}
                            className="bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium"
                        >
                            Add Guarantor
                        </button>
                    </div>
                );
            default:
                return null;
        }
    };

    const previewContent = (
        <div className="mb-4 p-4 bg-gray-700 rounded-lg overflow-y-auto max-h-[60vh]">
            <h3 className="text-lg font-semibold mb-2 text-gray-200">Preview</h3>
            <div className="space-y-4">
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
                        <p className="text-sm text-gray-400">Age: {formData.age || 'N/A'}</p>
                        <p className="text-sm text-gray-400">Height: {formData.height ? `${formData.height} cm` : 'N/A'}</p>
                    </div>
                </div>
                {formData.signature_url && (
                    <div>
                        <strong className="text-gray-300">Signature:</strong>
                        <Image src={formData.signature_url} alt="Signature" width={320} height={160} className="h-auto w-auto max-w-xs mt-2" />
                    </div>
                )}
                {formData.documents_urls && formData.documents_urls.length > 0 && (
                    <div>
                        <strong className="text-gray-300">Documents:</strong>
                        <ul className="list-disc pl-5">
                            {formData.documents_urls.map((url, i) => (
                                <li key={i}>
                                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                                        Document {i + 1}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                {(formData.guarantors ?? []).length > 0 && (
                    <div>
                        <strong className="text-gray-300">Guarantors:</strong>
                        {(formData.guarantors ?? []).map((g, index) => (
                            <div key={index} className="mt-2 border-t border-gray-600 pt-2">
                                <p className="text-sm text-gray-300">Name: {g.name || 'N/A'}</p>
                                <p className="text-sm text-gray-300">Phone: {g.phone || 'N/A'}</p>
                                {g.signature_url && (
                                    <div>
                                        <strong className="text-gray-400">Signature:</strong>
                                        <Image src={g.signature_url} alt={`Guarantor ${index + 1} Signature`} width={320} height={160} className="h-auto w-auto max-w-xs mt-2" />
                                    </div>
                                )}
                                {g.documents_urls && g.documents_urls.length > 0 && (
                                    <div>
                                        <strong className="text-gray-400">Documents:</strong>
                                        <ul className="list-disc pl-5">
                                            {g.documents_urls.map((url, i) => (
                                                <li key={i}>
                                                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                                                        Doc {i + 1}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 bg-[#000000aa] bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold">{profile ? 'Edit Profile' : 'Add Profile'}</h2>
                    <div className="flex space-x-2">
                        {[1, 2, 3, 4].map((s) => (
                            <span
                                key={s}
                                className={`w-2 h-2 rounded-full ${step === s ? 'bg-cyan-500' : 'bg-gray-600'}`}
                            />
                        ))}
                        <span className="ml-2 text-sm text-gray-400">Step {step}/4</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="col-span-1">
                        {previewContent}
                    </div>

                    <div className="col-span-2">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {renderStep()}
                            <div className="flex space-x-2 pt-4">
                                {step > 1 && (
                                    <button
                                        type="button"
                                        onClick={prevStep}
                                        className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded"
                                    >
                                        Back
                                    </button>
                                )}
                                {step < 4 && (
                                    <button
                                        type="button"
                                        onClick={nextStep}
                                        className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium"
                                    >
                                        Next
                                    </button>
                                )}
                                {step === 4 && (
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
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}