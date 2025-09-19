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

export default function AgentDashboard() {
    const [deliveries, setDeliveries] = useState<Delivery[]>([]);
    const [currentAgent, setCurrentAgent] = useState<Profile | null>(null);
    const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);
    const [showViewModal, setShowViewModal] = useState(false);
    const [showLocationModal, setShowLocationModal] = useState(false);
    const [showStatusModal, setShowStatusModal] = useState(false);
    const [deliveryFilters, setDeliveryFilters] = useState({ status: '', search: '' });
    const [activeTab, setActiveTab] = useState('overview');
    const [showAvatarDropdown, setShowAvatarDropdown] = useState(false);
    const [locationComment, setLocationComment] = useState('');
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
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const newLocation = `${position.coords.latitude}, ${position.coords.longitude}`;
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
                },
                (error) => {
                    toast.error(`Error getting location: ${error.message}`);
                }
            );
        } else {
            toast.error('Geolocation is not supported by this browser.');
        }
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
                                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center ${activeTab === tab.id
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
                            className="md:hidden text-gray-300 hover:text-cyan-400 focus:outline-none"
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
                            className="flex items-center text-gray-300 hover:text-cyan-400 focus:outline-none"
                        >
                            <span className="mr-2">Welcome, {currentAgent?.name}!</span>
                            <ChevronDown className="h-4 w-4" />
                        </button>
                        {showAvatarDropdown && (
                            <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50">
                                <button
                                    onClick={() => window.location.href = '/change-password'}
                                    className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors duration-200"
                                >
                                    Change Password
                                </button>
                                <button
                                    onClick={() => window.location.href = '/logout'}
                                    className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-700 transition-colors duration-200"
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
                                className={`w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors ${activeTab === tab.id ? 'bg-cyan-500 text-black' : ''}`}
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
                        <div className="space-y-4">
                            <p className="text-sm text-gray-300"><strong>Name:</strong> {currentAgent?.name || 'N/A'}</p>
                            <p className="text-sm text-gray-300"><strong>Email:</strong> {currentAgent?.email || 'N/A'}</p>
                            <p className="text-sm text-gray-300"><strong>Phone:</strong> {currentAgent?.phone_number || 'N/A'}</p>
                            <p className="text-sm text-gray-300"><strong>Role:</strong> Agent</p>
                        </div>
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
                                className="w-full bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium"
                            >
                                Update Location
                            </button>
                            <button
                                onClick={() => {
                                    setShowLocationModal(false);
                                    setLocationComment('');
                                }}
                                className="w-full mt-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded"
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