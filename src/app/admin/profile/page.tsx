"use client"

export default function ProfilePage() {
    return (
        <div className="min-h-screen bg-gray-900 text-white p-6">
            <h1 className="text-3xl font-bold mb-6">My Profile</h1>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
                <p className="text-lg text-gray-300">Name: Victor</p>
                <p className="text-lg text-gray-300">Email: victor@example.com</p>
                <p className="text-lg text-gray-300">Role: Admin</p>
                <button
                    onClick={() => window.location.href = '/admin/change-password'}
                    className="mt-6 bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded font-medium"
                >
                    Change Password
                </button>
            </div>
        </div>
    );
}

