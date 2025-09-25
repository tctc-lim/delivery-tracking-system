'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Delivery, Profile } from '@/types';
import { Activity, Users, CheckCircle, Truck, AlertCircle, LogOut, ChevronDown } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';
import { mockDeliveries, mockProfiles } from '@/data/mockData';
import { DeliveryTable } from '@/components/agent/DeliveryTable';
import { DeliveriesViewModal } from '@/components/DeliveriesViewModal';
import { DeliveriesFilters } from '@/components/DeliveriesFilters';
import { DeliveryStatusUpdateModal } from '@/components/agent/DeliveryStatusUpdateModal';
import Image from 'next/image';

export default function AgentDashboard() {
    const [deliveries, setDeliveries] = useState<Delivery[]>([]);
    const [currentAgent, setCurrentAgent] = useState<Profile | null>(null);
    const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);
    const [showViewModal, setShowViewModal] = useState(false);
    const [showLocationModal, setShowLocationModal] = useState(false);
    const [showStatusModal, setShowStatusModal] = useState(false);
    const [deliveryFilters, setDeliveryFilters] = useState({ status: '', search: '' });
    const [activeTab, setActiveTab] = useState('overview');
    const [profileSubTab, setProfileSubTab] = useState('personal');
    const [showAvatarDropdown, setShowAvatarDropdown] = useState(false);
    const [locationComment, setLocationComment] = useState('');
    const [isUpdatingLocation, setIsUpdatingLocation] = useState(false);
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const avatarRef = useRef<HTMLDivElement>(null);

    const fetchDeliveries = useCallback(() => {
        const agentDeliveries = mockDeliveries.filter(d => d.agent_id === '1');
        setDeliveries(agentDeliveries);
    }, []);

    const fetchCurrentAgent = useCallback(() => {
        const agent = mockProfiles.find(p => p.id === '1' && p.role === 'agent');
        setCurrentAgent(agent || null);
    }, []);

    useEffect(() => {
        fetchDeliveries();
        fetchCurrentAgent();
        const handleClickOutside = (event: MouseEvent) => {
            if (avatarRef.current && !avatarRef.current.contains(event.target as Node)) {
                setShowAvatarDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [fetchDeliveries, fetchCurrentAgent]);

    const recentActivities = [
        { time: '2 minutes ago', text: 'Updated location for Laptop delivery to New York.' },
        { time: '10 minutes ago', text: 'Marked Documents delivery as Completed.' },
        { time: '1 hour ago', text: 'Picked up Package A from warehouse.' },
    ];

    const pendingCount = deliveries.filter(d => d.status === 'Pending').length;
    const inTransitCount = deliveries.filter(d => d.status === 'In Transit').length;
    const completedCount = deliveries.filter(d => d.status === 'Completed').length;
    const thisWeekChange = '+5';

    const handleUpdateStatus = (deliveryId: string, newStatus: 'In Transit' | 'Completed', comment?: string) => {
        setDeliveries(deliveries.map(d => {
            if (d.id === deliveryId) {
                const updates = [...(d.updates || [])];
                if (comment) {
                    updates.push({
                        timestamp: new Date(),
                        location: d.delivery_location || 'Current Location',
                        comment,
                    });
                }
                return { ...d, status: newStatus, updates };
            }
            return d;
        }));
        toast.success(`Status updated to ${newStatus}!`);
    };

    const handlePostComment = (deliveryId: string, comment: string) => {
        setDeliveries(deliveries.map(d => {
            if (d.id === deliveryId) {
                const updates = [...(d.updates || [])];
                updates.push({
                    timestamp: new Date(),
                    location: d.delivery_location || 'Current Location',
                    comment,
                });
                return { ...d, updates };
            }
            return d;
        }));
        toast.success('Comment posted successfully!');
    };

    const handleUpdateLocation = (deliveryId: string, comment: string) => {
        setIsUpdatingLocation(true);
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;
                    try {
                        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`);
                        const data = await response.json();
                        const newLocation = data.display_name || `${lat}, ${lon}`;
                        setDeliveries(deliveries.map(d => {
                            if (d.id === deliveryId) {
                                const updates = [...(d.updates || [])];
                                updates.push({
                                    timestamp: new Date(),
                                    location: newLocation,
                                    comment: comment || 'Location updated',
                                });
                                return { ...d, delivery_location: newLocation, updates };
                            }
                            return d;
                        }));
                        setShowLocationModal(false);
                        setLocationComment('');
                        toast.success('Location updated successfully!');
                    } catch (error) {
                        toast.error('Error fetching location address.');
                        console.log(error)
                    } finally {
                        setIsUpdatingLocation(false);
                    }
                },
                (error) => {
                    toast.error(`Error getting location: ${error.message}`);
                    setIsUpdatingLocation(false);
                }
            );
        } else {
            toast.error('Geolocation is not supported by this browser.');
            setIsUpdatingLocation(false);
        }
    };

    const handleChangePassword = (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            toast.error('New passwords do not match');
            return;
        }
        // Mock password change logic
        toast.success('Password changed successfully!');
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    const filteredDeliveries = deliveries.filter(d => {
        return (!deliveryFilters.status || d.status === deliveryFilters.status) &&
            (!deliveryFilters.search || d.item_name.toLowerCase().includes(deliveryFilters.search.toLowerCase()));
    });

    const tabs = [
        { id: 'overview', label: 'Overview', icon: Activity },
        { id: 'deliveries', label: 'My Deliveries', icon: Truck },
        { id: 'profile', label: 'Profile', icon: Users },
    ];

    const profileSubTabs = [
        { id: 'personal', label: 'Personal Info' },
        { id: 'documents', label: 'Documents' },
        { id: 'guarantors', label: 'Guarantors' },
        { id: 'change-password', label: 'Change Password' },
    ];

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <Toaster position="top-right" />
            <nav className="bg-gray-800 border-b border-gray-700 px-4 py-3 sm:px-6 md:px-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <span className="text-lg sm:text-xl font-bold text-cyan-400">Agent Dashboard</span>
                        <div className="hidden md:flex items-center space-x-2 bg-gray-700 rounded-full p-1">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center cursor-pointer ${activeTab === tab.id
                                        ? 'bg-cyan-500 text-black shadow-md'
                                        : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-600'
                                        }`}
                                >
                                    <tab.icon className="h-4 w-4 mr-1" />
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                        <button
                            className="md:hidden text-gray-300 hover:text-cyan-400 focus:outline-none cursor-pointer"
                            onClick={() => setActiveTab(activeTab === 'mobile-menu' ? 'overview' : 'mobile-menu')}
                        >
                            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                            </svg>
                        </button>
                    </div>
                    <div className="relative" ref={avatarRef}>
                        <button
                            onClick={() => setShowAvatarDropdown(!showAvatarDropdown)}
                            className="flex items-center text-gray-300 hover:text-cyan-400 focus:outline-none cursor-pointer"
                        >
                            {currentAgent?.avatar_url && (
                                <Image
                                    width={100}
                                    height={100}
                                    src={currentAgent.avatar_url}
                                    alt="Avatar"
                                    className="h-8 w-8 rounded-full mr-2"
                                />
                            )}
                            <span className="mr-2">Welcome, {currentAgent?.name}!</span>
                            <ChevronDown className="h-4 w-4" />
                        </button>
                        {showAvatarDropdown && (
                            <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50">
                                <button
                                    onClick={() => window.location.href = '/logout'}
                                    className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-700 transition-colors duration-200 cursor-pointer"
                                >
                                    <LogOut className="h-4 w-4 inline mr-2" />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                {activeTab === 'mobile-menu' && (
                    <div className="md:hidden bg-gray-800 border-t border-gray-700">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors cursor-pointer ${activeTab === tab.id ? 'bg-cyan-500 text-black' : ''}`}
                            >
                                <tab.icon className="h-4 w-4 inline mr-2" />
                                {tab.label}
                            </button>
                        ))}
                    </div>
                )}
            </nav>

            <header className="px-6 py-4 bg-gray-800 border-b border-gray-700">
                <h1 className="text-2xl font-bold text-white">Agent Dashboard</h1>
                <p className="text-gray-400">Manage your deliveries and updates</p>
            </header>

            <main className="p-6">
                {activeTab === 'overview' && (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-yellow-500 rounded-lg">
                                            <AlertCircle className="h-5 w-5 text-black" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-400">PENDING</p>
                                            <p className="text-3xl font-bold text-yellow-400">{pendingCount}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500">{thisWeekChange} this week</p>
                            </div>

                            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-blue-500 rounded-lg">
                                            <Truck className="h-5 w-5 text-black" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-400">IN TRANSIT</p>
                                            <p className="text-3xl font-bold text-blue-400">{inTransitCount}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500">{thisWeekChange} this week</p>
                            </div>

                            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-green-500 rounded-lg">
                                            <CheckCircle className="h-5 w-5 text-black" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-400">COMPLETED</p>
                                            <p className="text-3xl font-bold text-green-400">{completedCount}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500">{thisWeekChange} this week</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2">
                                <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg mb-6">
                                    <h3 className="text-lg font-semibold mb-4">My Deliveries</h3>
                                    <DeliveryTable
                                        deliveries={deliveries.slice(0, 5)}
                                        role="agent"
                                        onView={(delivery: Delivery) => {
                                            setSelectedDelivery(delivery);
                                            setShowViewModal(true);
                                        }}
                                        onEdit={(delivery: Delivery) => {
                                            setSelectedDelivery(delivery);
                                            setShowStatusModal(true);
                                        }}
                                        onUpdateLocation={(deliveryId: string) => {
                                            if (deliveries.find(d => d.id === deliveryId)?.status === 'In Transit') {
                                                setSelectedDelivery(deliveries.find(d => d.id === deliveryId) || null);
                                                setShowLocationModal(true);
                                            } else {
                                                toast.error('Location update is only available for In Transit deliveries.');
                                            }
                                        }}
                                    />
                                </div>
                            </div>

                            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                                <h2 className="text-xl font-semibold mb-4 flex items-center">Recent Activity</h2>
                                <ul className="space-y-4">
                                    {recentActivities.map((activity, index) => (
                                        <li key={index} className="flex items-start space-x-3">
                                            <div className="flex-shrink-0 w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                                            <div>
                                                <p className="text-sm text-gray-300">{activity.text}</p>
                                                <p className="text-xs text-gray-500">{activity.time}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'deliveries' && (
                    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold flex items-center">
                                <Truck className="h-5 w-5 mr-2 text-cyan-400" />
                                My Deliveries
                            </h2>
                        </div>
                        <DeliveriesFilters
                            filters={deliveryFilters}
                            onChange={setDeliveryFilters}
                        />
                        <DeliveryTable
                            deliveries={filteredDeliveries}
                            role="agent"
                            onView={(delivery: Delivery) => {
                                setSelectedDelivery(delivery);
                                setShowViewModal(true);
                            }}
                            onEdit={(delivery: Delivery) => {
                                setSelectedDelivery(delivery);
                                setShowStatusModal(true);
                            }}
                            onUpdateLocation={(deliveryId: string) => {
                                if (deliveries.find(d => d.id === deliveryId)?.status === 'In Transit') {
                                    setSelectedDelivery(deliveries.find(d => d.id === deliveryId) || null);
                                    setShowLocationModal(true);
                                } else {
                                    toast.error('Location update is only available for In Transit deliveries.');
                                }
                            }}
                            onUpdateStatus={handleUpdateStatus}
                            onPostComment={handlePostComment}
                        />
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                        <h2 className="text-xl font-semibold flex items-center mb-4">
                            <Users className="h-5 w-5 mr-2 text-cyan-400" />
                            My Profile
                        </h2>
                        <div className="flex space-x-4 mb-6">
                            {profileSubTabs.map(subTab => (
                                <button
                                    key={subTab.id}
                                    onClick={() => setProfileSubTab(subTab.id)}
                                    className={`px-4 py-2 rounded-md text-sm font-medium ${profileSubTab === subTab.id ? 'bg-cyan-500 text-black' : 'text-gray-300 hover:bg-gray-700'}`}
                                >
                                    {subTab.label}
                                </button>
                            ))}
                        </div>
                        {profileSubTab === 'personal' && (
                            <div className="space-y-4">
                                <p className="text-sm text-gray-300"><strong>Name:</strong> {currentAgent?.name || 'N/A'}</p>
                                <p className="text-sm text-gray-300"><strong>Email:</strong> {currentAgent?.email || 'N/A'}</p>
                                <p className="text-sm text-gray-300"><strong>Phone:</strong> {currentAgent?.phone_number || 'N/A'}</p>
                                <p className="text-sm text-gray-300"><strong>Role:</strong> {currentAgent?.role || 'N/A'}</p>
                                <p className="text-sm text-gray-300"><strong>Gender:</strong> {currentAgent?.gender || 'N/A'}</p>
                                <p className="text-sm text-gray-300"><strong>Date of Birth:</strong> {currentAgent?.date_of_birth?.toLocaleDateString() || 'N/A'}</p>
                                <p className="text-sm text-gray-300"><strong>Age:</strong> {currentAgent?.age || 'N/A'}</p>
                                <p className="text-sm text-gray-300"><strong>Height:</strong> {currentAgent?.height || 'N/A'} cm</p>
                                <p className="text-sm text-gray-300"><strong>Created At:</strong> {currentAgent?.created_at?.toLocaleDateString() || 'N/A'}</p>
                            </div>
                        )}
                        {profileSubTab === 'documents' && (
                            <div className="space-y-4">
                                <div>
                                    <p className="text-sm font-medium text-gray-400 mb-2">Signature</p>
                                    {currentAgent?.signature_url ? (
                                        <Image
                                            width={100}
                                            height={100}
                                            src={currentAgent.signature_url}
                                            alt="Signature"
                                            className="max-w-xs" />
                                    ) : (
                                        <p className="text-sm text-gray-300">No signature available</p>
                                    )}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-400 mb-2">Documents</p>
                                    {currentAgent?.documents_urls && currentAgent.documents_urls.length > 0 ? (
                                        <ul className="space-y-2">
                                            {currentAgent.documents_urls.map((url, index) => (
                                                <li key={index}>
                                                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                                                        Document {index + 1}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-sm text-gray-300">No documents available</p>
                                    )}
                                </div>
                            </div>
                        )}
                        {profileSubTab === 'guarantors' && (
                            <div className="space-y-6">
                                {currentAgent?.guarantors && currentAgent.guarantors.length > 0 ? (
                                    currentAgent.guarantors.map((guarantor, index) => (
                                        <div key={index} className="border-b border-gray-700 pb-4">
                                            <p className="text-sm font-medium text-gray-400 mb-2">Guarantor {index + 1}</p>
                                            <p className="text-sm text-gray-300"><strong>Name:</strong> {guarantor.name}</p>
                                            <p className="text-sm text-gray-300"><strong>Phone:</strong> {guarantor.phone}</p>
                                            <div className="mt-2">
                                                <p className="text-sm font-medium text-gray-400 mb-1">Signature</p>
                                                {guarantor.signature_url ? (
                                                    <Image
                                                        width={100}
                                                        height={100} 
                                                        src={guarantor.signature_url} 
                                                        alt={`Guarantor ${index + 1} Signature`} 
                                                        className="max-w-xs" />
                                                ) : (
                                                    <p className="text-sm text-gray-300">No signature available</p>
                                                )}
                                            </div>
                                            <div className="mt-2">
                                                <p className="text-sm font-medium text-gray-400 mb-1">Documents</p>
                                                {guarantor.documents_urls && guarantor.documents_urls.length > 0 ? (
                                                    <ul className="space-y-1">
                                                        {guarantor.documents_urls.map((url, docIndex) => (
                                                            <li key={docIndex}>
                                                                <a href={url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                                                                    Document {docIndex + 1}
                                                                </a>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                ) : (
                                                    <p className="text-sm text-gray-300">No documents available</p>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-300">No guarantors available</p>
                                )}
                            </div>
                        )}
                        {profileSubTab === 'change-password' && (
                            <form onSubmit={handleChangePassword} className="space-y-4">
                                <div>
                                    <label htmlFor="oldPassword" className="block text-sm font-medium text-gray-400">Old Password</label>
                                    <input
                                        type="password"
                                        id="oldPassword"
                                        value={oldPassword}
                                        onChange={(e) => setOldPassword(e.target.value)}
                                        className="mt-1 w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="newPassword" className="block text-sm font-medium text-gray-400">New Password</label>
                                    <input
                                        type="password"
                                        id="newPassword"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="mt-1 w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-400">Confirm New Password</label>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="mt-1 w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium cursor-pointer"
                                >
                                    Change Password
                                </button>
                            </form>
                        )}
                    </div>
                )}
            </main>

            {showViewModal && selectedDelivery && (
                <DeliveriesViewModal
                    delivery={selectedDelivery}
                    onClose={() => {
                        setShowViewModal(false);
                        setSelectedDelivery(null);
                    }}
                />
            )}

            {showLocationModal && selectedDelivery && (
                <div className="fixed inset-0 bg-[#000000aa] bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
                        <h2 className="text-xl font-semibold mb-4">Update Location</h2>
                        <div className="space-y-4">
                            <p className="text-sm text-gray-300">Current Location: {selectedDelivery.delivery_location || 'Not set'}</p>
                            <textarea
                                value={locationComment}
                                onChange={(e) => setLocationComment(e.target.value)}
                                placeholder="Add a comment (optional)"
                                className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                            />
                            <button
                                onClick={() => handleUpdateLocation(selectedDelivery.id, locationComment)}
                                disabled={isUpdatingLocation}
                                className={`w-full bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium cursor-pointer ${isUpdatingLocation ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {isUpdatingLocation ? 'Updating...' : 'Update Location'}
                            </button>
                            <button
                                onClick={() => {
                                    setShowLocationModal(false);
                                    setLocationComment('');
                                }}
                                className="w-full mt-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded cursor-pointer"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showStatusModal && selectedDelivery && (
                <DeliveryStatusUpdateModal
                    delivery={selectedDelivery}
                    open={showStatusModal}
                    onClose={() => {
                        setShowStatusModal(false);
                        setSelectedDelivery(null);
                    }}
                    onUpdateStatus={handleUpdateStatus}
                />
            )}
        </div>
    );
}