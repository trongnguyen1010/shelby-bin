import { NextResponse } from "next/server";
import { ShelbyClient } from "@shelby-protocol/sdk/node";
import { Account, Ed25519PrivateKey, Network } from "@aptos-labs/ts-sdk";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { text } = body;

    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "Invalid text provided" }, { status: 400 });
    }

    const privateKeyHex = process.env.PRIVATE_KEY;

    if (!privateKeyHex) {
      return NextResponse.json(
        { error: "Server configuration error: Missing environment variables." },
        { status: 500 }
      );
    }

    // Convert string to binary array
    const blobData = new TextEncoder().encode(text);

    // Setup Aptos Signer
    const privateKey = new Ed25519PrivateKey(privateKeyHex);
    const signer = Account.fromPrivateKey({ privateKey });

    // Initialize Shelby Client
    const client = new ShelbyClient({
      network: Network.TESTNET,
    });

    // Generate blob name and expiration (e.g., ~1000 hours, or adjust as needed)
    const expirationMicros = Date.now() * 1000 + 3600_000_000;
    const blobName = "note-" + Date.now();

    // Upload using ShelbyClient
    await client.upload({
      blobData,
      signer,
      blobName,
      expirationMicros,
    });

    // Extract blobId or string representation
    // upload() returns void, the blobName is used as the identifier.
    return NextResponse.json({ blobId: blobName }, { status: 200 });
  } catch (error: any) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload to Shelby Network" },
      { status: 500 }
    );
  }
}
