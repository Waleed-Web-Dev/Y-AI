import {create} from "zustand";

const API_URL = "http://localhost:3000/api/auth";

export const useAuthStore = create((set) => ({
    user: null,
    isLoading: false,
    error: null,
    isAuthenticated: false,
    isCheckingAuth: true,
    message: null,

    signup: async (name, email, password) => {
        set({isLoading: true, error: null});
        try{
            const response = await fetch(`${API_URL}/signup`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({name, email, password})
            })

            const data = await response.json();

            set({
                isLoading: false,
                isAuthenticated: true,
                user: data.user,
            })


        }catch (e) {
            set({
                isLoading: false,
                error: e.message,
            });
            console.log(e);
            throw e;
        }
    },
    verifyEmail: async (code) => {
        set({
            isLoading: true,
            error: null
        })

        try{
            const response = await fetch(`${API_URL}/verifyEmail`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({code})
            })

            const data = await response.json();

            set({
                isLoading: false,
                isAuthenticated: false,
                user: data.user,
            })
        }catch (e) {
            set({
                isLoading: false,
                error: e.message
            })
            console.log(e);
        }
    },
    login: async (email, password) => {
        set({
            isLoading: true,
            error: null,
        })

        try{
            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({email, password}),
            });
            const data = await response.json();

            set({
                isLoading: false,
                isAuthenticated: true,
                user: data.user,
            })

        }catch (e) {
            set({
                isLoading: false,
                error: e.message
            })
            throw e;
        }

    },
    checkAuth: async() => {
        set({
            isCheckingAuth: true,
            error: null,
        })

        try {
            const response = await fetch(`${API_URL}/check-auth`, {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include'
            })

            const data = await response.json();
            if(data.user){
                set({
                    isCheckingAuth: false,
                    isAuthenticated: true,
                    user: data.user
                })
            }else{
                set({
                    isAuthenticated: false,
                    user: null,
                    isCheckingAuth: false,
                })
            }
        }catch (e) {
            set({
                isCheckingAuth: false,
                isAuthenticated: false,
                user: null
            })
            console.log(e);
        }

    },
    logout: async () => {
        set({
            isLoading: true,
            error: null,
        })

        try{
            const response = await fetch(`${API_URL}/logout`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
            });
            set({
                isLoading: false,
                isAuthenticated: false,
                user: null,
            })
        }catch (e) {
            set({
                isLoading: false,
                error: e.message
            })
            throw e;
        }
    },
    forgotPassword: async (email) => {
        set({
            isLoading: true,
            error: null
        })

        try{
            const response = await fetch(`${API_URL}/forgot-password`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({email}),
            });

            const data = await response.json();
            console.log(data)
            set({
                isLoading: false,
                message: data.message
            })

        }catch (e) {
                set({
                    isLoading: false,
                    error: e.message
                })
            console.log(e);
        }
    },
    resetPassword: async (token, password) => {
        set({
            isLoading: true,
            error: null,
        })

        try{
            const response = await fetch(`${API_URL}/reset-password/${token}`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({password})
            });

            const data = await response.json();
            console.log(data)
            set({
                isLoading: false,
                message: data.message
            })

        }catch (e) {
            set({
                isLoading: false,
                error: e.message
            })
            console.log(e);
            throw e;
        }
    }
}))