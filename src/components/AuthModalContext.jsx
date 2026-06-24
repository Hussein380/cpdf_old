import React, { createContext, useContext, useState } from 'react';

const AuthModalContext = createContext();

export const AuthModalProvider = ({ children }) => {
    const [isLoginModalVisible, setIsLoginModalVisible] = useState(false);

    const showLoginModal = () => setIsLoginModalVisible(true);
    const hideLoginModal = () => setIsLoginModalVisible(false);

    return (
        <AuthModalContext.Provider value={{ isLoginModalVisible, showLoginModal, hideLoginModal }}>
            {children}
        </AuthModalContext.Provider>
    );
};

export const useAuthModal = () => useContext(AuthModalContext);
