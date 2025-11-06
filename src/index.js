import React, { createContext, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { fetchUsers } from './api';
import App from './App';
import './App.css';

const container = document.getElementById('root');
const root = createRoot(container);

//Context setup for global daata fetch and prop transfer for user details
export const UserContext = createContext();

//Add a useCallback handler for fetching users and passing as a value prop in provider to be used by App.js
const userFetchHandler = async () => {
    try {
        const data = await fetchUsers();
        console.log(data);
        return data;
    } catch (error) {
        console.error('Error fetching users:', error);
        return error;
    }
};


//Centralized state management for the app
export function UserProvider({ children, userFetchHandler }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    useEffect(() => {
        setLoading(true);
        setError(null);
        userFetchHandler()
            .then((users) => {
                setUsers(users);
                setFilteredUsers(users);
                setLoading(false);
            })
            .catch((error) => {
                setError(error);
                setLoading(false);
            });
    }, [userFetchHandler]);
    return (
        <UserContext.Provider value={{ users, loading, error,  userFetchHandler, filteredUsers, setFilteredUsers, selectedUser, setSelectedUser }}>{children}</UserContext.Provider>
    );
}





root.render(<UserProvider userFetchHandler={userFetchHandler}><App /></UserProvider>);
