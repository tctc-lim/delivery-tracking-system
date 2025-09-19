'use client';
import { useState, useEffect, useCallback } from 'react';
import { DeliveryTable } from '@/components/DeliveryTable';
import { ApprovalModal } from '@/components/ApprovalModal';
import { Delivery, Item, Profile } from '@/types';
import { FileText, Users, FileBarChart, Activity, LogOut, ChevronDown } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';
import { mockDeliveries, mockProfiles, mockItems } from '@/data/mockData';
import { ItemsTable } from '@/components/ItemsTable';
import { ProfilesTable } from '@/components/ProfilesTable';
import { ItemsModal } from '@/components/ItemsModal';
import { ProfilesModal } from '@/components/ProfilesModal';
import { DeliveriesModal } from '@/components/DeliveriesModal';
import { DeliveriesFilters } from '@/components/DeliveriesFilters';
import { DeliveriesViewModal } from '@/components/DeliveriesViewModal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUserCircle } from '@fortawesome/free-regular-svg-icons'

export default function AdminDashboard() {
    const [deliveries, setDeliveries] = useState<Delivery[]>([]);
    const [profiles, setProfiles] = useState<Profile[]>([]);
    const [items, setItems] = useState<Item[]>([]);
    const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);
    const [selectedItem, setSelectedItem] = useState<Item | null>(null);
    const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
    const [selectedDeliveryForView, setSelectedDeliveryForView] = useState<Delivery | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [showItemsModal, setShowItemsModal] = useState(false);
    const [showProfilesModal, setShowProfilesModal] = useState(false);
    const [showDeliveriesModal, setShowDeliveriesModal] = useState(false);
    const [showDeliveriesViewModal, setShowDeliveriesViewModal] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [activeTab, setActiveTab] = useState(() => {
        // Load saved tab from localStorage or default to 'overview'
        return localStorage.getItem('activeTab') || 'overview';
    });
    const [deliveryFilters, setDeliveryFilters] = useState({ status: '', search: '' });
    const [profileStep, setProfileStep] = useState(1);

    const fetchDeliveries = useCallback(() => {
        setDeliveries(mockDeliveries);
    }, []);

    const fetchProfiles = useCallback(() => {
        setProfiles(mockProfiles);
    }, []);

    const fetchItems = useCallback(() => {
        setItems(mockItems);
    }, []);

    useEffect(() => {
        fetchDeliveries();
        fetchProfiles();
        fetchItems();
        // Save active tab to localStorage whenever it changes
        localStorage.setItem('activeTab', activeTab);
    }, [fetchDeliveries, fetchProfiles, fetchItems, activeTab]);

    const recentActivities = [
        { time: '3 minutes ago', text: 'Agent John Doe updated status to In Transit for Laptop delivery.' },
        { time: '5 minutes ago', text: 'Admin approved document for Package A.' },
        { time: '10 minutes ago', text: 'New delivery assigned: Documents to Jane Smith.' },
        { time: '15 minutes ago', text: 'Delivery rejected due to incomplete document.' },
    ];

    const pendingCount = deliveries.filter(d => d.status === 'Pending').length;
    const inTransitCount = deliveries.filter(d => d.status === 'In Transit').length;
    const completedCount = deliveries.filter(d => d.status === 'Completed').length;
    const rejectedCount = deliveries.filter(d => d.status === 'Rejected').length;
    const thisWeekChange = '+12';

    const handleItemSave = (item: Item) => {
        if (selectedItem) {
            setItems(items.map(i => i.id === item.id ? item : i));
            toast.success('Item updated successfully!');
        } else {
            setItems([...items, { ...item, id: `${Date.now()}` }]);
            toast.success('Item added successfully!');
        }
        setShowItemsModal(false);
        setSelectedItem(null);
    };

    const handleItemDelete = (id: string) => {
        setItems(items.filter(i => i.id !== id));
        toast.success('Item deleted successfully!');
    };

    const handleProfileSave = (profile: Profile) => {
        if (selectedProfile) {
            setProfiles(profiles.map(p => p.id === profile.id ? profile : p));
            toast.success('Profile updated successfully!');
        } else {
            setProfiles([...profiles, { ...profile, id: `${Date.now()}`, created_at: new Date() }]);
            toast.success('Profile added successfully!');
        }
        setShowProfilesModal(false);
        setSelectedProfile(null);
        setProfileStep(1);
    };

    const handleProfileDelete = (id: string) => {
        setProfiles(profiles.filter(p => p.id !== id));
        toast.success('Profile deleted successfully!');
    };

    const handleDeliverySave = (delivery: Omit<Delivery, 'id' | 'created_at' | 'status' | 'updates'>) => {
        setDeliveries([...deliveries, { ...delivery, id: `${Date.now()}`, created_at: new Date(), status: 'Pending', updates: [] }]);
        setShowDeliveriesModal(false);
        toast.success('Delivery added successfully!');
    };

    const handleDeliveryDelete = (id: string) => {
        setDeliveries(deliveries.filter(d => d.id !== id));
        toast.success('Delivery deleted successfully!');
    };

    const handleApprove = async (delivery: Delivery, approved: boolean, comment?: string) => {
        const updates: Delivery = {
            ...delivery,
            status: approved ? ('Completed' as const) : ('Rejected' as const),
            delivered: approved,
            comments: comment ?? delivery.comments,
        };
        setDeliveries(deliveries.map(d => (d.id === delivery.id ? updates : d)));
        setShowModal(false);
        toast.success(`Delivery ${approved ? 'approved' : 'rejected'} successfully!`);
    };

    const filteredDeliveries = deliveries.filter(d => {
        return (!deliveryFilters.status || d.status === deliveryFilters.status) &&
            (!deliveryFilters.search || d.item_name.toLowerCase().includes(deliveryFilters.search.toLowerCase()));
    });

    const tabs = [
        { id: 'overview', label: 'Overview', icon: Activity },
        { id: 'items', label: 'Items', icon: FileBarChart },
        { id: 'profile', label: 'Profile', icon: Users },
        { id: 'deliveries', label: 'Deliveries', icon: FileText },
    ];

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <Toaster position="top-right" />
            {/* Top Navigation Bar */}
            <nav className="bg-gray-800 border-b border-gray-700 px-4 py-3 sm:px-6 md:px-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <span className="text-lg sm:text-xl font-bold text-cyan-400">Delivery Tracking</span>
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
                            onClick={() => setShowDropdown(true)}
                        >
                            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                            </svg>
                        </button>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-300">Welcome, Victor!</span>
                        <div className="relative">
                            <button
                                onClick={() => setShowDropdown(!showDropdown)}
                                className="flex items-center text-gray-300 hover:text-cyan-400"
                            >
                                <FontAwesomeIcon icon={faUserCircle} className="h-5 w-5 mr-1" />
                                <ChevronDown className="h-4 w-4" />
                            </button>
                            {showDropdown && (
                                <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50">
                                    <button
                                        onClick={() => window.location.href = '/admin/profile'}
                                        className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors duration-200"
                                    >
                                        My Profile
                                    </button>
                                    <button
                                        onClick={() => window.location.href = '/admin/change-password'}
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
                </div>
            </nav>

            <header className="px-6 py-4 bg-gray-800 border-b border-gray-700">
                <h1 className="text-2xl font-bold text-white">Delivery Monitoring Dashboard</h1>
                <p className="text-gray-400">Tracking deliveries and agent activities</p>
            </header>

            <main className="p-6">
                {activeTab === 'overview' && (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-cyan-500 rounded-lg">
                                            <FileText className="h-5 w-5 text-black" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-400">PENDING DELIVERIES</p>
                                            <p className="text-3xl font-bold text-cyan-400">{pendingCount}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500">{thisWeekChange} this week</p>
                            </div>
                            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-yellow-500 rounded-lg">
                                            <FileText className="h-5 w-5 text-black" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-400">IN TRANSIT</p>
                                            <p className="text-3xl font-bold text-yellow-400">{inTransitCount}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500">{thisWeekChange} this week</p>
                            </div>
                            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-green-500 rounded-lg">
                                            <Users className="h-5 w-5 text-black" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-400">COMPLETED</p>
                                            <p className="text-3xl font-bold text-green-400">{completedCount}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500">{thisWeekChange} this week</p>
                            </div>
                            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-red-500 rounded-lg">
                                            <FileBarChart className="h-5 w-5 text-black" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-400">REJECTED</p>
                                            <p className="text-3xl font-bold text-red-400">{rejectedCount}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500">{thisWeekChange} this week</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2">
                                <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg mb-6">
                                    <h3 className="text-lg font-semibold mb-4">Recent Deliveries</h3>
                                    <DeliveryTable
                                        deliveries={deliveries.slice(0, 5)}
                                        role="admin"
                                        onView={(delivery: Delivery) => {
                                            setSelectedDeliveryForView(delivery);
                                            setShowDeliveriesViewModal(true);
                                        }}
                                        onDelete={handleDeliveryDelete}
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

                {activeTab === 'items' && (
                    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold flex items-center">
                                <FileBarChart className="h-5 w-5 mr-2 text-cyan-400" />
                                Items
                            </h2>
                            <button
                                onClick={() => {
                                    setSelectedItem(null);
                                    setShowItemsModal(true);
                                }}
                                className="bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium"
                            >
                                Add Item
                            </button>
                        </div>
                        <ItemsTable
                            items={items}
                            onEdit={(item) => {
                                setSelectedItem(item);
                                setShowItemsModal(true);
                            }}
                            onDelete={handleItemDelete}
                        />
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold flex items-center">
                                <Users className="h-5 w-5 mr-2 text-cyan-400" />
                                Profiles
                            </h2>
                            <button
                                onClick={() => {
                                    setSelectedProfile(null);
                                    setShowProfilesModal(true);
                                    setProfileStep(1);
                                }}
                                className="bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium"
                            >
                                Add Profile
                            </button>
                        </div>
                        <ProfilesTable
                            profiles={profiles}
                            onEdit={(profile) => {
                                setSelectedProfile(profile);
                                setShowProfilesModal(true);
                                setProfileStep(1);
                            }}
                            onDelete={handleProfileDelete}
                        />
                    </div>
                )}

                {activeTab === 'deliveries' && (
                    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold flex items-center">
                                <FileText className="h-5 w-5 mr-2 text-cyan-400" />
                                Deliveries
                            </h2>
                            <button
                                onClick={() => setShowDeliveriesModal(true)}
                                className="bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium"
                            >
                                Add Delivery
                            </button>
                        </div>
                        <DeliveriesFilters
                            filters={deliveryFilters}
                            onChange={setDeliveryFilters}
                        />
                        <DeliveryTable
                            deliveries={filteredDeliveries}
                            role="admin"
                            onView={(delivery: Delivery) => {
                                setSelectedDeliveryForView(delivery);
                                setShowDeliveriesViewModal(true);
                            }}
                            onDelete={handleDeliveryDelete}
                            onSelect={(delivery: Delivery) => setSelectedDelivery(delivery)}
                            onVerify={() => setShowModal(true)}
                        />
                    </div>
                )}
            </main>

            {showItemsModal && (
                <ItemsModal
                    item={selectedItem}
                    onSave={handleItemSave}
                    onClose={() => {
                        setShowItemsModal(false);
                        setSelectedItem(null);
                    }}
                />
            )}

            {showProfilesModal && (
                <ProfilesModal
                    profile={selectedProfile}
                    onSave={handleProfileSave}
                    onClose={() => {
                        setShowProfilesModal(false);
                        setSelectedProfile(null);
                        setProfileStep(1);
                    }}
                    step={profileStep}
                    setStep={setProfileStep}
                />
            )}

            {showDeliveriesModal && (
                <DeliveriesModal
                    onSave={handleDeliverySave}
                    onClose={() => setShowDeliveriesModal(false)}
                    agents={profiles.filter(p => p.role === 'agent')}
                    items={items}
                />
            )}

            {showDeliveriesViewModal && selectedDeliveryForView && (
                <DeliveriesViewModal
                    delivery={selectedDeliveryForView}
                    onClose={() => {
                        setShowDeliveriesViewModal(false);
                        setSelectedDeliveryForView(null);
                    }}
                />
            )}

            {selectedDelivery && (
                <ApprovalModal
                    delivery={selectedDelivery}
                    open={showModal}
                    onClose={() => setShowModal(false)}
                    onApprove={handleApprove}
                />
            )}
        </div>
    );
}
