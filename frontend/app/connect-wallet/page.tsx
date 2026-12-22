"use client"; // Marks this as a Client Component (needed for wallet interactions and browser APIs)

import React from "react";
import Link from "next/link"; // Next.js component for client-side navigation
import WalletConnectButton from "@/components/WalletConnectButton"; // Handles Freighter / WalletConnect connection logic

/**
 * ConnectWalletPage
 *
 * Landing page where users connect their wallet before interacting with
 * the app. A connected wallet is required to submit puzzle answers and
 * claim on-chain NFT rewards.
 *
 * Supports two connection methods:
 *  - Freighter browser extension (desktop)
 *  - WalletConnect via QR code (mobile wallets)
 */
export default function ConnectWalletPage() {
  return (
    // Full-height page container; centers content both vertically and horizontally
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Content card: constrained width, centered text, vertical spacing between children */}
      <div className="max-w-md w-full text-center space-y-6">
        {/* Page heading */}
        <h1 className="text-3xl font-bold tracking-tight">Connect Wallet</h1>

        {/* Explains why a wallet is needed and the available connection options */}
        <p className="text-gray-600">
          Connect your Freighter wallet to submit puzzle answers and claim
          on-chain NFT rewards. No extension? Use the WalletConnect option to
          pair a mobile wallet via QR code.
        </p>

        {/* Wallet connection button; all connection logic lives inside this component */}
        <div className="flex justify-center">
          <WalletConnectButton />
        </div>

        {/* Navigation link so users can return to the puzzles list without connecting */}
        <Link
          href="/puzzles"
          className="inline-block text-sm text-blue-600 hover:underline"
        >
          Back to puzzles
        </Link>
      </div>
    </div>
  );
}
