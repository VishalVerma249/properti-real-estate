import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';

/**
 * Custom hook to standardise fetch calls.
 * Implements exponential backoff retries, robust error typing, and UX toast notifications.
 */
export const useApi = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const execute = useCallback(async (url, options = {}, retries = 3, backoff = 300) => {
        setIsLoading(true);
        setError(null);

        for (let i = 0; i < retries; i++) {
            try {
                // Incorporate an abort controller for native fetch timeouts (e.g., 10 seconds)
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 10000);

                const response = await fetch(url, {
                    ...options,
                    signal: controller.signal
                });

                clearTimeout(timeoutId);

                // If response is OK, we break out and return the data immediately
                if (response.ok) {
                    const data = await response.json();
                    setIsLoading(false);
                    return { data, error: null };
                }

                // If it's a 4xx error (client error), retrying probably won't help
                if (response.status >= 400 && response.status < 500) {
                    const errData = await response.json();
                    throw new Error(errData.detail || errData.error || 'Client-side request failed.');
                }

                // If it's a 500 server error, we will allow it to naturally fall through to the retry loop
                throw new Error(`Server returned status ${response.status}`);

            } catch (err) {
                const isAbort = err.name === 'AbortError';
                const message = isAbort ? 'Server request timed out.' : err.message;

                console.warn(`[useApi] Attempt ${i + 1} failed:`, message);

                // If this is our final attempt, we have to formally fail
                if (i === retries - 1) {
                    setError(message);
                    setIsLoading(false);

                    // Trigger a toast notification indicating failure
                    toast.error(`Error: ${message}`);
                    return { data: null, error: message };
                }

                // Otherwise, wait for the exponential backoff before the next loop
                await new Promise(resolve => setTimeout(resolve, backoff * (2 ** i)));
            }
        }
    }, []);

    return { execute, isLoading, error };
};
