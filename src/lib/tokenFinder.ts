// Comprehensive token finder across all your wallets and chains
const WALLET_ADDRESSES = {
  ethereum: '0x862f26238d773Fde4E29156f3Bb7CF58eA4cD1af', // EVM chains
  solana: 'DKGQ3gqfq2DpwkKZyazjMY1c1vKjzoX1A9jFrhVnzA3k',
  sui: '0x811c7733b0e283051b3639c529eeb17784f9b19d275a7c368a3979f509ea519a'
};

// API Keys from environment
const HELIUS_API_KEY = process.env.HELIUS_API_KEY || '896408f8-a360-46a6-a875-d3e9430e30da';
const ALCHEMY_API_KEY = process.env.ALCHEMY_API_KEY || 'alcht_k6UnZidWatMhDse6fZXXsKmIsy58h3';
const MORALIS_API_KEY = process.env.MORALIS_API_KEY;

interface TokenBalance {
  address: string;
  symbol: string;
  name: string;
  balance: string;
  decimals: number;
  balanceFormatted: string;
  balanceUSD: number;
  chain: string;
  logoURI?: string;
}

interface WalletTokens {
  wallet: string;
  chain: string;
  totalValueUSD: number;
  tokens: TokenBalance[];
}

// Get tokens from Ethereum mainnet using Alchemy
async function getEthereumTokens(): Promise<WalletTokens> {
  try {
    console.log('Fetching Ethereum tokens for:', WALLET_ADDRESSES.ethereum);
    
    // Use Alchemy JSON-RPC method
    const response = await fetch(`https://eth-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: 1,
        jsonrpc: '2.0',
        method: 'alchemy_getTokenBalances',
        params: [WALLET_ADDRESSES.ethereum]
      })
    });
    
    if (!response.ok) {
      console.error('Ethereum API response not OK:', response.status, response.statusText);
      return { wallet: WALLET_ADDRESSES.ethereum, chain: 'ethereum', totalValueUSD: 0, tokens: [] };
    }
    
    const data = await response.json();
    console.log(`Ethereum: Processing ${data.result?.tokenBalances?.length || 0} token balances...`);
    
    const tokens: TokenBalance[] = [];
    let totalValueUSD = 0;
    
    // Get token metadata for each non-zero balance token
    for (const tokenBalance of data.result?.tokenBalances || []) {
      // Skip zero balances
      if (tokenBalance.tokenBalance === '0x0000000000000000000000000000000000000000000000000000000000000000') continue;
      
      try {
        const metadataResponse = await fetch(`https://eth-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: 1,
            jsonrpc: '2.0',
            method: 'alchemy_getTokenMetadata',
            params: [tokenBalance.contractAddress]
          })
        });
        
        const metadataData = await metadataResponse.json();
        const metadata = metadataData.result;
        
        const balance = parseInt(tokenBalance.tokenBalance, 16);
        const decimals = metadata.decimals || 18;
        const balanceFormatted = (balance / Math.pow(10, decimals)).toFixed(6);
        
        if (parseFloat(balanceFormatted) > 0) {
          tokens.push({
            address: tokenBalance.contractAddress,
            symbol: metadata.symbol || 'UNKNOWN',
            name: metadata.name || 'Unknown Token',
            balance: tokenBalance.tokenBalance,
            decimals,
            balanceFormatted,
            balanceUSD: 0, // Would need price API
            chain: 'ethereum',
            logoURI: metadata.logo
          });
        }
      } catch (error) {
        console.error('Error fetching token metadata for', tokenBalance.contractAddress, ':', error);
      }
    }
    
    console.log(`Ethereum: Found ${tokens.length} tokens with non-zero balances`);
    
    return {
      wallet: WALLET_ADDRESSES.ethereum,
      chain: 'ethereum',
      totalValueUSD,
      tokens
    };
  } catch (error) {
    console.error('Error fetching Ethereum tokens:', error);
    return { wallet: WALLET_ADDRESSES.ethereum, chain: 'ethereum', totalValueUSD: 0, tokens: [] };
  }
}

// Get tokens from Base using Alchemy
async function getBaseTokens(): Promise<WalletTokens> {
  try {
    console.log('Fetching Base tokens for:', WALLET_ADDRESSES.ethereum);
    
    const response = await fetch(`https://base-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: 1,
        jsonrpc: '2.0',
        method: 'alchemy_getTokenBalances',
        params: [WALLET_ADDRESSES.ethereum]
      })
    });
    
    if (!response.ok) {
      console.error('Base API response not OK:', response.status, response.statusText);
      return { wallet: WALLET_ADDRESSES.ethereum, chain: 'base', totalValueUSD: 0, tokens: [] };
    }
    
    const data = await response.json();
    console.log(`Base: Processing ${data.result?.tokenBalances?.length || 0} token balances...`);
    
    const tokens: TokenBalance[] = [];
    let totalValueUSD = 0;
    
    for (const tokenBalance of data.result?.tokenBalances || []) {
      if (tokenBalance.tokenBalance === '0x0000000000000000000000000000000000000000000000000000000000000000') continue;
      
      try {
        const metadataResponse = await fetch(`https://base-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: 1,
            jsonrpc: '2.0',
            method: 'alchemy_getTokenMetadata',
            params: [tokenBalance.contractAddress]
          })
        });
        
        const metadataData = await metadataResponse.json();
        const metadata = metadataData.result;
        
        const balance = parseInt(tokenBalance.tokenBalance, 16);
        const decimals = metadata.decimals || 18;
        const balanceFormatted = (balance / Math.pow(10, decimals)).toFixed(6);
        
        if (parseFloat(balanceFormatted) > 0) {
          tokens.push({
            address: tokenBalance.contractAddress,
            symbol: metadata.symbol || 'UNKNOWN',
            name: metadata.name || 'Unknown Token',
            balance: tokenBalance.tokenBalance,
            decimals,
            balanceFormatted,
            balanceUSD: 0,
            chain: 'base',
            logoURI: metadata.logo
          });
        }
      } catch (error) {
        console.error('Error fetching Base token metadata for', tokenBalance.contractAddress, ':', error);
      }
    }
    
    console.log(`Base: Found ${tokens.length} tokens with non-zero balances`);
    
    return {
      wallet: WALLET_ADDRESSES.ethereum,
      chain: 'base',
      totalValueUSD,
      tokens
    };
  } catch (error) {
    console.error('Error fetching Base tokens:', error);
    return { wallet: WALLET_ADDRESSES.ethereum, chain: 'base', totalValueUSD: 0, tokens: [] };
  }
}

// Get tokens from Arbitrum using Alchemy
async function getArbitrumTokens(): Promise<WalletTokens> {
  try {
    console.log('Fetching Arbitrum tokens for:', WALLET_ADDRESSES.ethereum);
    
    const response = await fetch(`https://arb-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: 1,
        jsonrpc: '2.0',
        method: 'alchemy_getTokenBalances',
        params: [WALLET_ADDRESSES.ethereum]
      })
    });
    
    if (!response.ok) {
      console.error('Arbitrum API response not OK:', response.status, response.statusText);
      return { wallet: WALLET_ADDRESSES.ethereum, chain: 'arbitrum', totalValueUSD: 0, tokens: [] };
    }
    
    const data = await response.json();
    console.log(`Arbitrum: Processing ${data.result?.tokenBalances?.length || 0} token balances...`);
    
    const tokens: TokenBalance[] = [];
    
    for (const tokenBalance of data.result?.tokenBalances || []) {
      if (tokenBalance.tokenBalance === '0x0000000000000000000000000000000000000000000000000000000000000000') continue;
      
      try {
        const metadataResponse = await fetch(`https://arb-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: 1,
            jsonrpc: '2.0',
            method: 'alchemy_getTokenMetadata',
            params: [tokenBalance.contractAddress]
          })
        });
        
        const metadataData = await metadataResponse.json();
        const metadata = metadataData.result;
        
        const balance = parseInt(tokenBalance.tokenBalance, 16);
        const decimals = metadata.decimals || 18;
        const balanceFormatted = (balance / Math.pow(10, decimals)).toFixed(6);
        
        if (parseFloat(balanceFormatted) > 0) {
          tokens.push({
            address: tokenBalance.contractAddress,
            symbol: metadata.symbol || 'UNKNOWN',
            name: metadata.name || 'Unknown Token',
            balance: tokenBalance.tokenBalance,
            decimals,
            balanceFormatted,
            balanceUSD: 0,
            chain: 'arbitrum',
            logoURI: metadata.logo
          });
        }
      } catch (error) {
        console.error('Error fetching Arbitrum token metadata for', tokenBalance.contractAddress, ':', error);
      }
    }
    
    console.log(`Arbitrum: Found ${tokens.length} tokens with non-zero balances`);
    
    return {
      wallet: WALLET_ADDRESSES.ethereum,
      chain: 'arbitrum',
      totalValueUSD: 0,
      tokens
    };
  } catch (error) {
    console.error('Error fetching Arbitrum tokens:', error);
    return { wallet: WALLET_ADDRESSES.ethereum, chain: 'arbitrum', totalValueUSD: 0, tokens: [] };
  }
}

// Get tokens from Solana using Helius
async function getSolanaTokens(): Promise<WalletTokens> {
  try {
    console.log('Fetching Solana tokens...');
    const response = await fetch(
      `https://mainnet.helius-rpc.com/?api-key=${HELIUS_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          method: 'getTokenAccountsByOwner',
          params: [
            WALLET_ADDRESSES.solana,
            { programId: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA' },
            { encoding: 'jsonParsed' }
          ]
        })
      }
    );
    
    const data = await response.json();
    const tokens: TokenBalance[] = [];
    
    for (const tokenAccount of data.result?.value || []) {
      const accountData = tokenAccount.account.data.parsed.info;
      const balance = parseFloat(accountData.tokenAmount.uiAmountString || '0');
      
      if (balance > 0) {
        tokens.push({
          address: accountData.mint,
          symbol: 'SPL', // Would need token metadata
          name: 'Solana Token',
          balance: accountData.tokenAmount.amount,
          decimals: accountData.tokenAmount.decimals,
          balanceFormatted: balance.toString(),
          balanceUSD: 0,
          chain: 'solana'
        });
      }
    }
    
    return {
      wallet: WALLET_ADDRESSES.solana,
      chain: 'solana',
      totalValueUSD: 0,
      tokens
    };
  } catch (error) {
    console.error('Error fetching Solana tokens:', error);
    return { wallet: WALLET_ADDRESSES.solana, chain: 'solana', totalValueUSD: 0, tokens: [] };
  }
}

// Get tokens from SUI blockchain
async function getSuiTokens(): Promise<WalletTokens> {
  try {
    console.log('Fetching SUI tokens...');
    const response = await fetch('https://fullnode.mainnet.sui.io:443', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'suix_getAllCoins',
        params: [WALLET_ADDRESSES.sui, null, null]
      })
    });
    
    const data = await response.json();
    const tokens: TokenBalance[] = [];
    
    for (const coin of data.result?.data || []) {
      const balance = parseFloat(coin.balance) / 1000000000; // SUI has 9 decimals
      
      if (balance > 0) {
        tokens.push({
          address: coin.coinType,
          symbol: coin.coinType.includes('::sui::') ? 'SUI' : 'SUI Token',
          name: coin.coinType,
          balance: coin.balance,
          decimals: 9,
          balanceFormatted: balance.toFixed(6),
          balanceUSD: 0,
          chain: 'sui'
        });
      }
    }
    
    return {
      wallet: WALLET_ADDRESSES.sui,
      chain: 'sui',
      totalValueUSD: 0,
      tokens
    };
  } catch (error) {
    console.error('Error fetching SUI tokens:', error);
    return { wallet: WALLET_ADDRESSES.sui, chain: 'sui', totalValueUSD: 0, tokens: [] };
  }
}

// Get token prices from CoinGecko
async function getTokenPrices(tokenAddresses: string[]): Promise<Record<string, number>> {
  try {
    if (tokenAddresses.length === 0) return {};
    
    // Simple price mapping for major tokens (in a real app, use CoinGecko API)
    const priceMap: Record<string, number> = {
      // Ethereum
      '0x2260fac5e5542a773aa44fbcfedf7c193bc2c599': 96000, // WBTC
      '0x4e3fbd56cd56c3e72c1403e103b45db9da5b9d2b': 3.2, // CVX
      '0x58b6a8a3302369daec383334672404ee733ab239': 17.5, // LPT
      '0x89ab32156e46f46d02ade3fecbe5fc4243b9aaed': 0.12, // PNT
      '0x152649ea73beab28c5b49b26eb48f7ead6d4c898': 4.8, // CAKE
      '0x94e9eb8b5ab9fd6b9ea3169d55ffade62a01702e': 0.02, // BREED
      
      // Base
      '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913': 1.0, // USDC
      '0xcbb7c0000ab88b473b1f5afd9ef808440eed33bf': 96000, // cbBTC
      
      // Arbitrum (same addresses may have different prices)
      '0x306fd3e7b169aa4ee19412323e1a5995b8c1a1f4': 0.001, // FTW (Base/Arbitrum)
      
      // Solana
      'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v': 1.0, // USDC
      '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R': 0.5, // Other SPL token
      'C7EwzBzTwoRrkorimxjgkWiSnkaaZuNavVAgn3hqt9Pd': 0.02, // Other SPL
      
      // SUI
      '0x2::sui::SUI': 3.32, // SUI native token
      '0xf383fa9cbcf9c6ec3163f3ae40976b8da7a9cb0d5172e1b8db5f3f1d03cec1d2::asui::ASUI': 3.2, // ASUI
      '0xce7ff77a83ea0cb6fd39bd8748e2ec89a3f41e8efdc3f4eb123e0ca37b184db2::buck::BUCK': 1.0 // BUCK
    };
    
    return priceMap;
  } catch (error) {
    console.error('Error fetching token prices:', error);
    return {};
  }
}

// Main function to get all tokens across all wallets
export async function getAllTokens(): Promise<{
  wallets: WalletTokens[];
  allTokensSorted: TokenBalance[];
  totalTokensFound: number;
  totalValueUSD: number;
  chainsScanned: string[];
  source: string;
}> {
  try {
    console.log('🔍 Scanning all wallets for token balances...');
    
    // Scan all chains in parallel
    const walletPromises = [
      getEthereumTokens(),
      getBaseTokens(),
      getArbitrumTokens(),
      getSolanaTokens(),
      getSuiTokens()
    ];
    
    const wallets = await Promise.all(walletPromises);
    
    // Collect all tokens across all wallets
    const allTokens: TokenBalance[] = [];
    wallets.forEach(wallet => {
      allTokens.push(...wallet.tokens);
    });
    
    // Get prices for all tokens
    const tokenAddresses = allTokens.map(token => token.address);
    const prices = await getTokenPrices(tokenAddresses);
    
    // Update token USD values
    let totalValueUSD = 0;
    allTokens.forEach(token => {
      const price = prices[token.address] || 0;
      const balance = parseFloat(token.balanceFormatted);
      token.balanceUSD = price * balance;
      totalValueUSD += token.balanceUSD;
    });
    
    // Sort tokens by USD value (descending) and filter out small amounts
    const allTokensSorted = allTokens
      .filter(token => token.balanceUSD >= 50) // Only show tokens >= $50
      .sort((a, b) => b.balanceUSD - a.balanceUSD);
    
    const totalTokensFound = allTokens.length;
    const chainsScanned = wallets.map(w => w.chain);
    
    console.log(`✅ Found ${totalTokensFound} tokens across ${chainsScanned.length} chains`);
    console.log(`💰 Total portfolio value: $${totalValueUSD.toFixed(2)}`);
    console.log(`📊 ${allTokensSorted.length} tokens >= $50`);
    
    return {
      wallets,
      allTokensSorted,
      totalTokensFound,
      totalValueUSD,
      chainsScanned,
      source: 'comprehensive-multi-chain-scan'
    };
    
  } catch (error) {
    console.error('Error scanning tokens:', error);
    return {
      wallets: [],
      allTokensSorted: [],
      totalTokensFound: 0,
      totalValueUSD: 0,
      chainsScanned: [],
      source: 'error'
    };
  }
}