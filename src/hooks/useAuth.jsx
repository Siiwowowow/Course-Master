// hooks/useAuth.js
'use client'

import { useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';

const useAuth = () => {
    const authInfo = useContext(AuthContext);
    
    if (authInfo === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    
    return authInfo;
};

export default useAuth;