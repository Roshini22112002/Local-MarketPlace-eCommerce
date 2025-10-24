import React from 'react';

// --- SVG Icons (as React Components) ---
const HomeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
);
const ShopIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
);
const SellIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
);
const MessagesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
);
const ProfileIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
);


// --- Main Profile Page Component ---
const ProfilePage = () => {
    return (
        <div className="min-h-screen bg-gray-50 font-sans flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-6 flex items-center space-x-3 border-b">
                    <img src="https://i.pravatar.cc/40?img=1" alt="Sophia Clark" className="w-10 h-10 rounded-full" />
                    <div>
                        <p className="font-semibold text-gray-800">Sophia Clark</p>
                        <p className="text-sm text-gray-500">@sophia.clark</p>
                    </div>
                </div>
                <nav className="flex-grow p-4 space-y-2">
                    <NavItem icon={<HomeIcon />} label="Home" />
                    <NavItem icon={<ShopIcon />} label="Shop" />
                    <NavItem icon={<SellIcon />} label="Sell" />
                    <NavItem icon={<MessagesIcon />} label="Messages" />
                    <NavItem icon={<ProfileIcon />} label="Profile" isActive={true} />
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Profile</h1>

                {/* Profile Header */}
                <div className="flex flex-col items-center">
                    <img src="https://i.pravatar.cc/120?img=1" alt="Sophia Clark" className="w-32 h-32 rounded-full mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900">Sophia Clark</h2>
                    <p className="text-gray-500">@sophia.clark</p>
                    <p className="text-sm text-gray-400 mt-1">Joined in 2021</p>
                </div>

                {/* Tabs */}
                <div className="mt-8 border-b border-gray-200">
                    <nav className="flex justify-center space-x-8">
                        <a href="#" className="py-4 px-1 text-green-600 border-b-2 border-green-500 font-semibold">About</a>
                        <a href="#" className="py-4 px-1 text-gray-500 hover:text-gray-700">Reviews</a>
                        <a href="#" className="py-4 px-1 text-gray-500 hover:text-gray-700">Listings</a>
                    </nav>
                </div>

                {/* About Form */}
                <div className="mt-8 max-w-2xl mx-auto">
                    <h3 className="text-xl font-semibold text-gray-800 mb-6">About</h3>
                    <form className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Name</label>
                            <input type="text" defaultValue="Sophia Clark" className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
                            <input type="email" defaultValue="sophia.clark@example.com" className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Location</label>
                            <input type="text" defaultValue="San Francisco, CA" className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Bio</label>
                            <textarea
                                rows="4"
                                defaultValue="Vintage clothing enthusiast and avid collector of mid-century modern furniture. Always on the lookout for unique finds to share with the community!"
                                className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                            ></textarea>
                        </div>
                        <div className="flex justify-end pt-4">
                            <button type="submit" className="px-6 py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors duration-300">
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>

            </main>
        </div>
    );
};

export default ProfilePage;