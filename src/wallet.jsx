/* Sirf wallet connect + BNB Smart Chain switch. Koi transaction ya token approval nahi maangta. */
import { createContext, useContext, useEffect, useRef, useState } from 'react';

const BSC = {
  chainId: '0x38',
  chainName: 'BNB Smart Chain',
  nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 },
  rpcUrls: ['https://bsc-dataseed.binance.org/'],
  blockExplorerUrls: ['https://bscscan.com'],
};
const Ctx = createContext(null);
export const useWallet = () => useContext(Ctx);
const short = (a) => `${a.slice(0, 6)}…${a.slice(-4)}`;

export function WalletProvider({ children }) {
  const [address, setAddress] = useState('');
  const [chain, setChain] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    const eth = window.ethereum;
    if (!eth?.on) return;
    const accounts = (a) => setAddress(a[0] || '');
    eth.on('accountsChanged', accounts); eth.on('chainChanged', setChain);
    return () => { eth.removeListener?.('accountsChanged', accounts); eth.removeListener?.('chainChanged', setChain); };
  }, []);

  useEffect(() => { if (notice) dialog.current?.showModal(); }, [notice]);

  const switchToBSC = async () => {
    const eth = window.ethereum;
    try {
      await eth.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: BSC.chainId }] });
    } catch (e) {
      if (e.code !== 4902) throw e;
      await eth.request({ method: 'wallet_addEthereumChain', params: [BSC] });
    }
    setChain(await eth.request({ method: 'eth_chainId' }));
  };

  const connect = async () => {
    if (!window.ethereum) return setNotice({ type: 'none' });
    setBusy(true);
    try {
      const a = await window.ethereum.request({ method: 'eth_requestAccounts' });
      setAddress(a[0] || '');
      await switchToBSC();
    } catch (e) {
      setNotice({ type: 'error', text: e.code === 4001
        ? 'You declined the request in your wallet. Press Connect Wallet to try again.'
        : 'Your wallet could not complete the request. Unlock it and try again.' });
    } finally { setBusy(false); }
  };

  const url = typeof location !== 'undefined' ? location.href : '';
  const wrongChain = address && chain && chain !== BSC.chainId;
  const label = busy ? 'Connecting…' : wrongChain ? 'Switch to BNB Chain' : address ? short(address) : 'Connect Wallet';
  const onClick = () => (wrongChain ? switchToBSC().catch(() => {}) : !address && connect());

  return (
    <Ctx.Provider value={{ address, label, onClick }}>
      {children}
      <dialog ref={dialog} className="modal" onClose={() => setNotice(null)}>
        <h3>{notice?.type === 'none' ? 'No wallet found in this browser' : 'Wallet not connected'}</h3>
        <p>{notice?.type === 'none' ? 'Open this page inside your wallet app, or install a wallet extension and reload.' : notice?.text}</p>
        {notice?.type === 'none' && (
          <div className="modal-links">
            <a className="btn primary" href={`https://metamask.app.link/dapp/${url.replace(/^https?:\/\//, '')}`}>Open in MetaMask</a>
            <a className="btn ghost" href={`https://link.trustwallet.com/open_url?coin_id=20000714&url=${encodeURIComponent(url)}`}>Open in Trust Wallet</a>
          </div>
        )}
        <form method="dialog"><button className="btn ghost">Close</button></form>
      </dialog>
    </Ctx.Provider>
  );
}

export function WalletButton({ className = 'btn ghost' }) {
  const { label, onClick, address } = useWallet();
  return <button type="button" className={`${className}${address ? ' connected' : ''}`} onClick={onClick}>{label}</button>;
}
