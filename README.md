# Shelby-Bin

Shelby-Bin is a decentralized, Web3-native alternative to Pastebin, built using Next.js and Tailwind CSS. It leverages the `@shelby-protocol/sdk` to securely upload and store text snippets on the decentralized Shelby Network!

## Why Shelby-Bin?

Traditional pastebins rely on centralized servers, which can be taken down or altered. Shelby-Bin ensures your data is stored immutably and decentrally on Shelby Network. Simply write your code or text, upload, and instantly receive a decentralized Blob ID. 

## Motivation (Early Access Application)

This project has been developed as a showcase for integrating the **@shelby-protocol/sdk** for decentralized storage and retrieval. It is submitted in application for the Early Access program, demonstrating a real-world use case of the Shelby decentralized network.

## Tech Stack
- **Frontend**: Next.js (App Router), React, Tailwind CSS
- **Backend**: Next.js Route Handlers
- **Network**: `@shelby-protocol/sdk`, `ethers`

## Getting Started

1. Initialize your local environment variables in `.env.local`:
```bash
NEXT_PUBLIC_RPC_URL=https://rpc.testnet.aptos.network
PRIVATE_KEY=your_testnet_private_key_here
```

2. Run the application locally:
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage

1. Paste your text or code in the main input area.
2. Click "Save to Shelby".
3. Wait for the transaction to be processed on the blockchain.
4. Copy the secure `Blob ID` returned for future access and sharing.
