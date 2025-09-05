import { NextResponse } from 'next/server';

export async function GET() {
  // In production, this would fetch from your backend or database
  // For now, returning mock data based on your actual portfolio
  const portfolioData = {
    timestamp: new Date().toISOString(),
    totalValue: 102447.48,
    source: 'multi-chain-api',
    chains: {
      solana: {
        wallet: 'DKGQ3gqfq2DpwkKZyazjMY1c1vKjzoX1A9jFrhVnzA3k',
        positions: [
          {
            symbol: 'BONK',
            mint: 'C7EwzBzTwoRrkorimxjgkWiSnkaaZuNavVAgn3hqt9Pd',
            amount: 77000000000,
            decimals: 9,
            formattedAmount: '77.00 BONK',
            valueUSD: null
          },
          {
            symbol: 'USDC',
            mint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
            amount: 35187513,
            decimals: 6,
            formattedAmount: '35.19 USDC',
            valueUSD: 35.19
          },
          {
            symbol: 'RAY',
            mint: '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R',
            amount: 956693,
            decimals: 6,
            formattedAmount: '0.9567 RAY',
            valueUSD: null
          },
          {
            symbol: 'WETH',
            mint: '7vfCXTUXx5WJV5JADk17DUJ4ksgau7utNKj4b963voxs',
            amount: 58853,
            decimals: 8,
            formattedAmount: '<0.001 WETH',
            valueUSD: null
          },
          {
            symbol: 'cbBTC',
            mint: 'cbbtcf3aa214zXHbiAZQwf4122FBYbraNdFqgw4iMij',
            amount: 2026,
            decimals: 8,
            formattedAmount: '<0.001 cbBTC',
            valueUSD: null
          }
        ],
        source: 'helius-balances'
      },
      ethereum: {
        wallet: '0x862f26238d773Fde4E29156f3Bb7CF58eA4cD1af',
        positions: [
          {
            symbol: 'WBTC',
            name: 'Wrapped BTC',
            balance: '177350427',
            decimals: 8,
            contractAddress: '0x2260fac5e5542a773aa44fbcfedf7c193bc2c599'
          },
          {
            symbol: 'CVX',
            name: 'Convex Token',
            balance: '14949068373704682103',
            decimals: 18,
            contractAddress: '0x4e3fbd56cd56c3e72c1403e103b45db9da5b9d2b'
          },
          {
            symbol: 'USDC',
            name: 'USD Coin',
            balance: '320',
            decimals: 6,
            contractAddress: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'
          },
          {
            symbol: 'stETH',
            name: 'Liquid staked Ether 2.0',
            balance: '1',
            decimals: 18,
            contractAddress: '0xae7ab96520de3a18e5e111b5eaab095312d7fe84'
          },
          {
            symbol: 'aEthWETH',
            name: 'Aave Ethereum WETH',
            balance: '4630511672647478',
            decimals: 18,
            contractAddress: '0x4d5f47fa6a74757f35c14fd3a6ef8e3c9bc514e8'
          }
        ],
        source: 'moralis-erc20'
      }
    }
  };
  
  return NextResponse.json(portfolioData);
}

export const revalidate = 30; // Revalidate every 30 seconds