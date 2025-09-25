import { useState } from 'react';
import { Delivery, Item, Profile } from '@/types';

interface DeliveriesModalProps {
    onSave: (delivery: Omit<Delivery, 'id' | 'created_at' | 'status' | 'updates'>) => void;
    onClose: () => void;
    agents: Profile[];
    items: Item[];
}

export function DeliveriesModal({ onSave, onClose, agents, items }: DeliveriesModalProps) {
    const [formData, setFormData] = useState({
        item_id: '',
        item_name: '',
        weight: 0,
        agent_id: '',
        agent_name: '',
        start_date: '',
        expected_delivery_date: '',
        delivery_location: '',
        comments: '',
        delivered: false,
    });
    const [agentSearch, setAgentSearch] = useState('');
    const [itemSearch, setItemSearch] = useState('');
    const [showAgentDropdown, setShowAgentDropdown] = useState(false);
    const [showItemDropdown, setShowItemDropdown] = useState(false);

    const filteredAgents = agents.filter(a => a.name?.toLowerCase().includes(agentSearch.toLowerCase()));
    const filteredItems = items.filter(i => i.name.toLowerCase().includes(itemSearch.toLowerCase()));

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'weight' ? parseFloat(value) : name === 'delivered' ? value === 'true' : value }));
    };

    const selectAgent = (agent: Profile) => {
        setFormData(prev => ({ ...prev, agent_id: agent.id, agent_name: agent.name || '' }));
        setAgentSearch(agent.name || '');
        setShowAgentDropdown(false);
    };

    const selectItem = (item: Item) => {
        setFormData(prev => ({ ...prev, item_id: item.id, item_name: item.name, weight: item.weight }));
        setItemSearch(item.name);
        setShowItemDropdown(false);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const payload: Omit<Delivery, 'id' | 'created_at' | 'status' | 'updates'> = {
            item_id: formData.item_id,
            item_name: formData.item_name,
            weight: formData.weight,
            agent_id: formData.agent_id,
            agent_name: formData.agent_name,
            start_date: new Date(formData.start_date),
            expected_delivery_date: new Date(formData.expected_delivery_date),
            delivery_location: formData.delivery_location,
            comments: formData.comments || undefined,
            delivered: formData.delivered,
        };
        onSave(payload);
    };

    // Preview content
    const previewContent = (
        <div className="mb-4 p-4 bg-gray-700 rounded-lg">
            <h3 className="text-lg font-semibold mb-2 text-gray-200">Preview</h3>
            <div>
                <p className="text-sm font-medium text-gray-300">Item: {formData.item_name || 'N/A'}</p>
                <p className="text-sm text-gray-400">Agent: {formData.agent_name || 'N/A'}</p>
                <p className="text-sm text-gray-400">Location: {formData.delivery_location || 'N/A'}</p>
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <h2 className="text-xl font-semibold mb-6">Add Delivery</h2>

                {/* Preview and Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Preview Column */}
                    <div className="col-span-1">
                        {previewContent}
                    </div>

                    {/* Form Column (2-in-1 grid) */}
                    <div className="col-span-2">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="relative">
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Item</label>
                                    <input
                                        type="text"
                                        value={itemSearch}
                                        onChange={(e) => {
                                            setItemSearch(e.target.value);
                                            setShowItemDropdown(true);
                                        }}
                                        onFocus={() => setShowItemDropdown(true)}
                                        placeholder="Search items..."
                                        className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                                    />
                                    {showItemDropdown && (
                                        <ul className="absolute z-10 w-full bg-gray-700 border border-gray-600 rounded mt-1 max-h-40 overflow-y-auto">
                                            {filteredItems.map(item => (
                                                <li key={item.id} onClick={() => selectItem(item)} className="px-4 py-2 hover:bg-gray-600 cursor-pointer">
                                                    {item.name}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Weight (kg)</label>
                                    <input name="weight" type="number" step="0.01" value={formData.weight} readOnly className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                                </div>
                                <div className="relative">
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Agent</label>
                                    <input
                                        type="text"
                                        value={agentSearch}
                                        onChange={(e) => {
                                            setAgentSearch(e.target.value);
                                            setShowAgentDropdown(true);
                                        }}
                                        onFocus={() => setShowAgentDropdown(true)}
                                        placeholder="Search agents..."
                                        className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                                    />
                                    {showAgentDropdown && (
                                        <ul className="absolute z-10 w-full bg-gray-700 border border-gray-600 rounded mt-1 max-h-40 overflow-y-auto">
                                            {filteredAgents.map(agent => (
                                                <li key={agent.id} onClick={() => selectAgent(agent)} className="px-4 py-2 hover:bg-gray-600 cursor-pointer">
                                                    {agent.name}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Start Date</label>
                                    <input name="start_date" type="date" onChange={handleChange} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Expected Delivery Date</label>
                                    <input name="expected_delivery_date" type="date" onChange={handleChange} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Delivery Location</label>
                                    <input name="delivery_location" onChange={handleChange} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-300">Comments</label>
                                <textarea name="comments" onChange={handleChange} className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                            </div>
                            <div className="flex space-x-2 pt-4">
                                <button type="submit" className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium">
                                    Save
                                </button>
                                <button type="button" onClick={onClose} className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded">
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