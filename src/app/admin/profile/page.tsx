"use client"

import React, { useState, ChangeEvent, FormEvent } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faSave, faTimes, faLock, faSignOutAlt, faFileUpload, faTrash } from '@fortawesome/free-solid-svg-icons';
import toast from "react-hot-toast";
import Image from "next/image";

interface Guarantor {
    name: string;
    phone: string;
    signature_url: string;
    documents_urls: string[];
}

interface Profile {
    id: string;
    name: string;
    avatar_url: string;
    email: string;
    role: string;
    phone_number: string;
    gender: string;
    date_of_birth: string;
    age: number;
    height: number;
    created_at: string;
    signature_url: string;
    documents_urls: string[];
    guarantors: Guarantor[];
}

interface PasswordData {
    current: string;
    newPass: string;
    confirm: string;
}

const ProfilePage: React.FC = () => {
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [isChangingPassword, setIsChangingPassword] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [userData, setUserData] = useState<Profile>({
        id: '1',
        name: 'John Doe',
        avatar_url: 'https://example.com/avatar1.jpg',
        email: 'john@example.com',
        role: 'agent',
        phone_number: '123-456-7890',
        gender: 'male',
        date_of_birth: new Date('1990-01-01').toISOString().split('T')[0],
        age: 34,
        height: 180,
        created_at: new Date().toISOString().split('T')[0],
        signature_url: 'https://example.com/agent_signature_1.jpg',
        documents_urls: ['https://example.com/agent_doc_1_1.pdf', 'https://example.com/agent_doc_1_2.pdf'],
        guarantors: [
            {
                name: 'Jane Doe',
                phone: '098-765-4321',
                signature_url: 'https://example.com/guarantor_signature_1_1.jpg',
                documents_urls: ['https://example.com/guarantor_doc_1_1_1.pdf', 'https://example.com/guarantor_doc_1_1_2.pdf'],
            },
            {
                name: 'Bob Smith',
                phone: '111-222-3333',
                signature_url: 'https://example.com/guarantor_signature_1_2.jpg',
                documents_urls: ['https://example.com/guarantor_doc_1_2_1.pdf', 'https://example.com/guarantor_doc_1_2_2.pdf'],
            },
            {
                name: 'Alice Johnson',
                phone: '444-555-6666',
                signature_url: 'https://example.com/guarantor_signature_1_3.jpg',
                documents_urls: ['https://example.com/guarantor_doc_1_3_1.pdf', 'https://example.com/guarantor_doc_1_3_2.pdf'],
            },
        ],
    });
    const [passwordData, setPasswordData] = useState<PasswordData>({
        current: '',
        newPass: '',
        confirm: '',
    });

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setUserData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>, type: string, guarantorIndex: number | null = null) => {
        const file = e.target.files?.[0];
        if (file) {
            const fileUrl = URL.createObjectURL(file);
            if (type === 'avatar') {
                setUserData(prev => ({ ...prev, avatar_url: fileUrl }));
            } else if (type === 'signature') {
                setUserData(prev => ({ ...prev, signature_url: fileUrl }));
            } else if (type === 'document') {
                setUserData(prev => ({
                    ...prev,
                    documents_urls: [...prev.documents_urls, fileUrl],
                }));
            } else if (type === 'guarantor_signature') {
                setUserData(prev => ({
                    ...prev,
                    guarantors: prev.guarantors.map((g, i) =>
                        i === guarantorIndex ? { ...g, signature_url: fileUrl } : g
                    ),
                }));
            } else if (type === 'guarantor_document') {
                setUserData(prev => ({
                    ...prev,
                    guarantors: prev.guarantors.map((g, i) =>
                        i === guarantorIndex ? { ...g, documents_urls: [...g.documents_urls, fileUrl] } : g
                    ),
                }));
            }
            toast.success(`Upload successful! `);
        }
    };

    const handleRemoveDocument = (index: number, type: string, guarantorIndex: number | null = null) => {
        if (type === 'document') {
            setUserData(prev => ({
                ...prev,
                documents_urls: prev.documents_urls.filter((_, i) => i !== index),
            }));
        } else if (type === 'guarantor_document') {
            setUserData(prev => ({
                ...prev,
                guarantors: prev.guarantors.map((g, i) =>
                    i === guarantorIndex ? { ...g, documents_urls: g.documents_urls.filter((_, j) => j !== index) } : g
                ),
            }));
        }
        toast.success('Document removed successfully!');
    };

    const handleSave = async () => {
        setIsLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(userData.email)) {
                throw new Error('Invalid email format');
            }
            const phoneRegex = /^\+?\d{10,}$/;
            if (!phoneRegex.test(userData.phone_number)) {
                throw new Error('Invalid phone number format');
            }
            console.log('Saving user data:', userData);
            toast.success('Profile updated successfully!');
            setIsEditing(false);
        } catch (error) {
            toast.error('Failed to update profile');
            console.error(error)
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
    };

    const handlePasswordSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            if (passwordData.newPass !== passwordData.confirm) {
                throw new Error('New passwords do not match!');
            }
            console.log('Changing password:', passwordData);
            toast.success('Password updated successfully!');
            setPasswordData({ current: '', newPass: '', confirm: '' });
            setIsChangingPassword(false);
        } catch (error) {
            toast.error('Failed to update password');
            console.error(error)
        } finally {
            setIsLoading(false);
        }
    };

    const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPasswordData(prev => ({ ...prev, [name]: value }));
    };

    const handleLogout = () => {
        console.log('Logging out');
        toast.success('Logged out successfully!');
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white p-6">
            <h1 className="text-3xl font-bold mb-6">My Profile</h1>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg mb-6">
                <div className="flex items-center mb-6">
                    <div className="relative">
                        <Image
                            width={100}
                            height={100}
                            src={userData.avatar_url}
                            alt="Profile Avatar"
                            className="w-24 h-24 rounded-full mr-4 border-2 border-gray-600"
                            onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/100')}
                        />
                        {isEditing && (
                            <label className="absolute bottom-0 right-0 bg-blue-600 p-2 rounded-full cursor-pointer">
                                <FontAwesomeIcon icon={faFileUpload} />
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => handleFileChange(e, 'avatar')}
                                    disabled={isLoading}
                                />
                            </label>
                        )}
                    </div>
                    <div>
                        <h2 className="text-2xl font-semibold">{userData.name}</h2>
                        <p className="text-gray-400">{userData.role}</p>
                    </div>
                </div>
                {!isEditing ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <p className="text-lg text-gray-300">ID: {userData.id}</p>
                        <p className="text-lg text-gray-300">Email: {userData.email}</p>
                        <p className="text-lg text-gray-300">Phone: {userData.phone_number}</p>
                        <p className="text-lg text-gray-300">Gender: {userData.gender}</p>
                        <p className="text-lg text-gray-300">Date of Birth: {userData.date_of_birth}</p>
                        <p className="text-lg text-gray-300">Age: {userData.age}</p>
                        <p className="text-lg text-gray-300">Height: {userData.height} cm</p>
                        <p className="text-lg text-gray-300">Created At: {userData.created_at}</p>
                        <div>
                            <p className="text-lg text-gray-300">Signature:</p>
                            <Image
                                width={100}
                                height={100}
                                src={userData.signature_url}
                                alt="Signature"
                                className="w-32 h-16 mt-2 border border-gray-600"
                                onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/100x50')}
                            />
                        </div>
                        <div>
                            <p className="text-lg text-gray-300">Documents:</p>
                            {userData.documents_urls.map((url, index) => (
                                <div key={index} className="flex items-center gap-2 mt-1">
                                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                                        Document {index + 1}
                                    </a>
                                </div>
                            ))}
                        </div>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md flex items-center"
                            disabled={isLoading}
                        >
                            <FontAwesomeIcon icon={faEdit} className="mr-2" />
                            Edit Profile
                        </button>
                    </div>
                ) : (
                    <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="mb-4">
                            <label className="block text-gray-400 mb-1">Name</label>
                            <input
                                type="text"
                                name="name"
                                value={userData.name}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={isLoading}
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-400 mb-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={userData.email}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={isLoading}
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-400 mb-1">Phone</label>
                            <input
                                type="tel"
                                name="phone_number"
                                value={userData.phone_number}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={isLoading}
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-400 mb-1">Gender</label>
                            <select
                                name="gender"
                                value={userData.gender}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={isLoading}
                            >
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-400 mb-1">Date of Birth</label>
                            <input
                                type="date"
                                name="date_of_birth"
                                value={userData.date_of_birth}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={isLoading}
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-400 mb-1">Height (cm)</label>
                            <input
                                type="number"
                                name="height"
                                value={userData.height}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={isLoading}
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-400 mb-1">Signature</label>
                            <div className="flex items-center gap-2">
                                <Image
                                    width={100}
                                    height={100}
                                    src={userData.signature_url}
                                    alt="Signature"
                                    className="w-32 h-16 border border-gray-600"
                                    onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/100x50')}
                                />
                                <label className="bg-blue-600 p-2 rounded-md cursor-pointer">
                                    <FontAwesomeIcon icon={faFileUpload} />
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) => handleFileChange(e, 'signature')}
                                        disabled={isLoading}
                                    />
                                </label>
                            </div>
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-400 mb-1">Documents</label>
                            {userData.documents_urls.map((url, index) => (
                                <div key={index} className="flex items-center gap-2 mt-1">
                                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                                        Document {index + 1}
                                    </a>
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveDocument(index, 'document')}
                                        className="text-red-500 hover:text-red-600"
                                        disabled={isLoading}
                                    >
                                        <FontAwesomeIcon icon={faTrash} />
                                    </button>
                                </div>
                            ))}
                            <label className="mt-2 inline-block bg-blue-600 p-2 rounded-md cursor-pointer">
                                <FontAwesomeIcon icon={faFileUpload} />
                                <input
                                    type="file"
                                    accept=".pdf,.jpg,.png"
                                    className="hidden"
                                    onChange={(e) => handleFileChange(e, 'document')}
                                    disabled={isLoading}
                                />
                            </label>
                        </div>
                        <div className="col-span-1 md:col-span-2 flex gap-2">
                            <button
                                type="button"
                                onClick={handleSave}
                                className={`px-4 py-2 bg-green-600 hover:bg-green-700 rounded-md flex items-center ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                disabled={isLoading}
                            >
                                <FontAwesomeIcon icon={faSave} className="mr-2" />
                                {isLoading ? 'Saving...' : 'Save'}
                            </button>
                            <button
                                type="button"
                                onClick={handleCancel}
                                className={`px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md flex items-center ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                disabled={isLoading}
                            >
                                <FontAwesomeIcon icon={faTimes} className="mr-2" />
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>

            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg mb-6">
                <h2 className="text-2xl font-semibold mb-4">Guarantors</h2>
                {userData.guarantors.map((guarantor, index) => (
                    <div key={index} className="mb-4 p-4 bg-gray-700 rounded-md">
                        <h3 className="text-lg font-semibold">Guarantor {index + 1}</h3>
                        {!isEditing ? (
                            <div>
                                <p className="text-gray-300">Name: {guarantor.name}</p>
                                <p className="text-gray-300">Phone: {guarantor.phone}</p>
                                <div className="mt-2">
                                    <p className="text-gray-300">Signature:</p>
                                    <Image
                                        width={100}
                                        height={100}
                                        src={guarantor.signature_url}
                                        alt={`Guarantor ${index + 1} Signature`}
                                        className="w-32 h-16 border border-gray-600"
                                        onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/100x50')}
                                    />
                                </div>
                                <div className="mt-2">
                                    <p className="text-gray-300">Documents:</p>
                                    {guarantor.documents_urls.map((url, docIndex) => (
                                        <div key={docIndex} className="flex items-center gap-2 mt-1">
                                            <a href={url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                                                Document {docIndex + 1}
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div>
                                <div className="mb-4">
                                    <label className="block text-gray-400 mb-1">Name</label>
                                    <input
                                        type="text"
                                        value={guarantor.name}
                                        onChange={(e) => {
                                            setUserData(prev => ({
                                                ...prev,
                                                guarantors: prev.guarantors.map((g, i) =>
                                                    i === index ? { ...g, name: e.target.value } : g
                                                ),
                                            }));
                                        }}
                                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        disabled={isLoading}
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-400 mb-1">Phone</label>
                                    <input
                                        type="tel"
                                        value={guarantor.phone}
                                        onChange={(e) => {
                                            setUserData(prev => ({
                                                ...prev,
                                                guarantors: prev.guarantors.map((g, i) =>
                                                    i === index ? { ...g, phone: e.target.value } : g
                                                ),
                                            }));
                                        }}
                                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        disabled={isLoading}
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-400 mb-1">Signature</label>
                                    <div className="flex items-center gap-2">
                                        <Image
                                            width={100}
                                            height={100}
                                            src={guarantor.signature_url}
                                            alt={`Guarantor ${index + 1} Signature`}
                                            className="w-32 h-16 border border-gray-600"
                                            onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/100x50')}
                                        />
                                        <label className="bg-blue-600 p-2 rounded-md cursor-pointer">
                                            <FontAwesomeIcon icon={faFileUpload} />
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => handleFileChange(e, 'guarantor_signature', index)}
                                                disabled={isLoading}
                                            />
                                        </label>
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-400 mb-1">Documents</label>
                                    {guarantor.documents_urls.map((url, docIndex) => (
                                        <div key={docIndex} className="flex items-center gap-2 mt-1">
                                            <a href={url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                                                Document {docIndex + 1}
                                            </a>
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveDocument(docIndex, 'guarantor_document', index)}
                                                className="text-red-500 hover:text-red-600"
                                                disabled={isLoading}
                                            >
                                                <FontAwesomeIcon icon={faTrash} />
                                            </button>
                                        </div>
                                    ))}
                                    <label className="mt-2 inline-block bg-blue-600 p-2 rounded-md cursor-pointer">
                                        <FontAwesomeIcon icon={faFileUpload} />
                                        <input
                                            type="file"
                                            accept=".pdf,.jpg,.png"
                                            className="hidden"
                                            onChange={(e) => handleFileChange(e, 'guarantor_document', index)}
                                            disabled={isLoading}
                                        />
                                    </label>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg mb-6">
                <h2 className="text-2xl font-semibold mb-4">Security</h2>
                {!isChangingPassword ? (
                    <button
                        onClick={() => setIsChangingPassword(true)}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md flex items-center"
                        disabled={isLoading}
                    >
                        <FontAwesomeIcon icon={faLock} className="mr-2" />
                        Change Password
                    </button>
                ) : (
                    <form onSubmit={handlePasswordSubmit}>
                        <div className="mb-4">
                            <label className="block text-gray-400 mb-1">Current Password</label>
                            <input
                                type="password"
                                name="current"
                                value={passwordData.current}
                                onChange={handlePasswordChange}
                                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                                disabled={isLoading}
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-400 mb-1">New Password</label>
                            <input
                                type="password"
                                name="newPass"
                                value={passwordData.newPass}
                                onChange={handlePasswordChange}
                                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                                disabled={isLoading}
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-400 mb-1">Confirm New Password</label>
                            <input
                                type="password"
                                name="confirm"
                                value={passwordData.confirm}
                                onChange={handlePasswordChange}
                                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                                disabled={isLoading}
                            />
                        </div>
                        <div className="flex gap-2">
                            <button
                                type="submit"
                                className={`px-4 py-2 bg-green-600 hover:bg-green-700 rounded-md flex items-center ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                disabled={isLoading}
                            >
                                <FontAwesomeIcon icon={faSave} className="mr-2" />
                                {isLoading ? 'Updating...' : 'Update Password'}
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsChangingPassword(false)}
                                className={`px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md flex items-center ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                disabled={isLoading}
                            >
                                <FontAwesomeIcon icon={faTimes} className="mr-2" />
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>

            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                <h2 className="text-2xl font-semibold mb-4">Account Actions</h2>
                <button
                    onClick={handleLogout}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md flex items-center"
                    disabled={isLoading}
                >
                    <FontAwesomeIcon icon={faSignOutAlt} className="mr-2" />
                    Logout
                </button>
            </div>
        </div>
    );
};

export default ProfilePage;