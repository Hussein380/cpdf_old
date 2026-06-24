// components/TeamMemberCard.js
import React from 'react';

const TeamMemberCard = ({ name, role, image, description }) => {
    return (
        <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <img src={image} alt={name} className="w-40 h-auto rounded-md mx-auto mb-4" />
            <h3 className="text-xl font-bold text-primary mb-2 dark:text-primary">{name}</h3>
            <p className="text-gray-700 mb-4 dark:text-gray-300">{role}</p>
            <p className="text-gray-600 dark:text-gray-400">{description}</p>
        </div>
    );
};

export default TeamMemberCard;
