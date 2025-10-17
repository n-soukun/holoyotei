import { createContext, PropsWithChildren, useContext, useState } from "react";

const NonceContext = createContext<string | null>(null);

interface NoceProviderProps {
    value: string | null;
    children: React.ReactNode;
}

export const NonceProvider: React.FC<NoceProviderProps> = ({ value, children }) => {
    const [nonce] = useState(value);
    return <NonceContext.Provider value={nonce}>{children}</NonceContext.Provider>;
};

export const useNonce = () => {
    const nonce = useContext(NonceContext);
    if (!nonce) {
        return undefined;
    }
    return nonce;
};
