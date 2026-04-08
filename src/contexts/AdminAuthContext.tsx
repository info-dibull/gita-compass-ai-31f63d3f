import { createContext, useContext, useEffect, useState, useRef, useCallback } from "react";
import { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { getAdminCache, setAdminCache, clearAdminCache } from "@/lib/adminAuth";
import { useNavigate } from "react-router-dom";

interface AdminAuthContextType {
    user: User | null;
    isAdmin: boolean;
    isLoading: boolean;
    isReady: boolean;
    error: string | null;
    retry: () => void;
    signOut: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

async function verifyAdminRole(userId: string, accessToken: string): Promise<boolean> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    
    try {
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
        const apiKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

        const resp = await fetch(
            `${supabaseUrl}/rest/v1/user_roles?select=role&user_id=eq.${userId}&role=eq.admin`,
            {
                headers: {
                    'apikey': apiKey,
                    'Authorization': `Bearer ${accessToken}`,
                },
                signal: controller.signal,
            }
        );
        clearTimeout(timeout);
        const data = await resp.json();
        return Array.isArray(data) && data.length > 0;
    } catch (err) {
        clearTimeout(timeout);
        console.error('AdminAuth: role verification failed', err);
        return false;
    }
}

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isReady, setIsReady] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const mountedRef = useRef(true);
    const initializedRef = useRef(false);

    // On mount: use cache for instant UI if available
    useEffect(() => {
        const cache = getAdminCache();
        if (cache && cache.verified) {
            setIsAdmin(true);
            setIsReady(true);
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        mountedRef.current = true;
        initializedRef.current = false;

        const handleSession = async (session: any) => {
            if (!mountedRef.current) return;

            if (!session?.user) {
                setUser(null);
                setIsAdmin(false);
                setIsReady(false);
                setIsLoading(false);
                setError(null);
                clearAdminCache();
                return;
            }

            // Check cache first for instant response
            const cachedAdmin = getAdminCache();
            const isCached = cachedAdmin && cachedAdmin.userId === session.user.id && cachedAdmin.verified;

            if (isCached) {
                setUser(session.user);
                setIsAdmin(true);
                setIsReady(true);
                setIsLoading(false);
                setError(null);
            }

            // Always verify in background
            try {
                const verified = await verifyAdminRole(session.user.id, session.access_token);
                if (!mountedRef.current) return;

                setUser(session.user);
                setIsAdmin(verified);
                setIsReady(true);
                setIsLoading(false);

                if (verified) {
                    setAdminCache(session.user.id);
                    setError(null);
                } else {
                    clearAdminCache();
                    setError("You don't have admin privileges.");
                }
            } catch (err) {
                if (!mountedRef.current) return;
                console.error('AdminAuth: verification error', err);
                // If cached, keep trusting cache; otherwise show error
                if (!isCached) {
                    setError("Failed to verify admin role. Please retry.");
                }
                setIsLoading(false);
            }
        };

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (!mountedRef.current) return;
            initializedRef.current = true;

            if (_event === 'SIGNED_OUT') {
                setUser(null);
                setIsAdmin(false);
                setIsReady(false);
                setIsLoading(false);
                setError(null);
                clearAdminCache();
                return;
            }

            // Fire-and-forget: do NOT await inside onAuthStateChange
            handleSession(session);
        });

        // Safety timeout: if no auth event received within 4s, stop loading
        const safetyTimer = setTimeout(() => {
            if (!mountedRef.current || initializedRef.current) return;
            console.warn('AdminAuth: No auth event received within 4s, stopping loader');
            const cache = getAdminCache();
            if (cache && cache.verified) {
                setIsAdmin(true);
                setIsReady(true);
            }
            setIsLoading(false);
        }, 4000);

        return () => {
            mountedRef.current = false;
            clearTimeout(safetyTimer);
            subscription.unsubscribe();
        };
    }, []);

    const retry = useCallback(() => {
        setIsLoading(true);
        setError(null);
        initializedRef.current = false;
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (!mountedRef.current) return;
            if (session?.user) {
                initializedRef.current = true;
                verifyAdminRole(session.user.id, session.access_token).then(verified => {
                    if (!mountedRef.current) return;
                    setUser(session.user);
                    setIsAdmin(verified);
                    setIsReady(true);
                    setIsLoading(false);
                    if (verified) {
                        setAdminCache(session.user.id);
                        setError(null);
                    } else {
                        clearAdminCache();
                        setError("You don't have admin privileges.");
                    }
                }).catch(() => {
                    if (!mountedRef.current) return;
                    setIsLoading(false);
                    setError("Verification failed. Please try again.");
                });
            } else {
                setIsLoading(false);
                setUser(null);
                setIsAdmin(false);
            }
        }).catch(() => {
            if (!mountedRef.current) return;
            setIsLoading(false);
            setError("Failed to get session. Please try again.");
        });
    }, []);

    const signOut = useCallback(async () => {
        clearAdminCache();
        setUser(null);
        setIsAdmin(false);
        setIsReady(false);
        setIsLoading(false);
        try {
            await supabase.auth.signOut();
        } catch (e) {
            console.error("AdminAuth: signOut error", e);
        }
        navigate("/admin/login");
    }, [navigate]);

    return (
        <AdminAuthContext.Provider value={{ user, isAdmin, isLoading, isReady, error, retry, signOut }}>
            {children}
        </AdminAuthContext.Provider>
    );
}

export const useAdminAuthContext = () => {
    const context = useContext(AdminAuthContext);
    if (context === undefined) {
        throw new Error("useAdminAuthContext must be used within an AdminAuthProvider");
    }
    return context;
};
