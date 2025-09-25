import { useState } from 'react';
import { Item } from '@/types';

interface ItemsModalProps {
    item?: Item | null;
    onSave: (item: Item) => void;
    onClose: () => void;
    isView?: boolean;
}

export function ItemsModal({ item, onSave, onClose }: ItemsModalProps) {
    const [formData, setFormData] = useState<Item>({
        id: item?.id || '',
        name: item?.name || '',
        weight: item?.weight || 0,
        color: item?.color || '',
        size: item?.size || '',
        description: item?.description || '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'weight' ? parseFloat(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    // Preview content
    const previewContent = (
        <div className="mb-4 p-4 bg-gray-700 rounded-lg">
            <h3 className="text-lg font-semibold mb-2 text-gray-200">Preview</h3>
            <div>
                <p className="text-sm font-medium text-gray-300">Name: {formData.name || 'N/A'}</p>
                <p className="text-sm text-gray-400">Weight: {formData.weight} kg</p>
                <p className="text-sm text-gray-400">Color: {formData.color || 'N/A'}</p>
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 bg-[#000000aa] bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <h2 className="text-xl font-semibold mb-6">{item ? 'Edit Item' : 'Add Item'}</h2>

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
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Name</label>
                                    <input name="name" value={formData.name} onChange={handleChange} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Weight (kg)</label>
                                    <input name="weight" type="number" step="0.01" value={formData.weight} onChange={handleChange} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Color</label>
                                    <input name="color" value={formData.color} onChange={handleChange} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-300">Size</label>
                                    <input name="size" value={formData.size} onChange={handleChange} required className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-300">Description</label>
                                <textarea name="description" value={formData.description} onChange={handleChange} className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white" />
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