import React, { useContext, useReducer } from 'react';
import { initialState, reducer } from './reducer';

const AuthStateContext = React.createContext();
const AuthDisptcherContext = React.createContext();

export function useAuthState() {
    const context = useContext(AuthStateContext);
    if (!context) {
        throw Error("useAuthState must be used with a AuthProvider");
    };

    return context;
};

export function useAuthDispatch() {
    const context = useContext(AuthDisptcherContext);
    if (!context) {
        throw Error('useAuthDispatch must be used with a AuthProvider');
    };

    return context;
};

export function AuthProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <AuthStateContext.Provider value={state}>
            <AuthDisptcherContext.Provider value={dispatch}>
                {children}
            </AuthDisptcherContext.Provider>
        </AuthStateContext.Provider>
    );
};
