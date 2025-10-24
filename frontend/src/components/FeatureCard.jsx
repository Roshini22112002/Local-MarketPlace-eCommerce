import React from 'react';

const FeatureCard = ({ icon, title, children }) => {
    return (
        <div className="flex flex-col items-center text-center p-6">
            <div className="bg-green-100 text-green-600 p-4 rounded-full mb-4">
                {icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
            <p className="text-gray-600">{children}</p>
        </div>
    );
};

export default FeatureCard;