"use client"

import { useState } from "react";
import toast from "react-hot-toast";

export default function ChangePasswordPage() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === confirmPassword) {
            toast.success('Password changed successfully!');
            // Add actual password change logic here
            window.location.href = '/';
        } else {
            toast.error('Passwords do not match!');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white p-6">
            <h1 className="text-3xl font-bold mb-6">Change Password</h1>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-300">New Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-300">Confirm Password</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium"
                    >
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
}