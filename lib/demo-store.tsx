"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

export interface DigitalAsset {
  id: string
  name: string
  type: "hot_wallet" | "exchange" | "cold_storage" | "nft_collection"
  chain?: "BTC" | "ETH" | "SOL" | "BSC" | "POLYGON" | "ARBITRUM" | "OPTIMISM" | "AVAX" | "OTHER"
  address?: string
  exchangeName?: string
  apiKey?: string
  currentValue: number
  currency: string
  charityAllocation: number
  createdAt: Date
  icon?: string
  metadata?: Record<string, any>
}

export interface DemoVault {
  seedPhrase: string
  shards: string[]
  charityShardIndex: number | null
  lastCheckIn: Date | null
  emergencyTriggered: boolean
  heirs: Array<{
    id: string
    name: string
    email: string
    relationship: string
    sharePercentage: number
    shardsReceived: string[]
  }>
  assets: DigitalAsset[]
}

interface DemoContextType {
  vault: DemoVault
  setSeedPhrase: (phrase: string) => void
  generateShards: (seedPhrase: string) => string[]
  recordCheckIn: () => void
  triggerEmergency: () => void
  addHeir: (heir: DemoVault["heirs"][0]) => void
  removeHeir: (heirId: string) => void
  updateHeir: (heirId: string, updates: Partial<DemoVault["heirs"][0]>) => void
  sendShardToHeir: (heirId: string, shardIndex: number) => void
  sendShardToCharity: (shardIndex: number) => void
  addAsset: (asset: DigitalAsset) => void
  updateAsset: (assetId: string, updates: Partial<DigitalAsset>) => void
  removeAsset: (assetId: string) => void
  resetVault: () => void
}

const DemoContext = createContext<DemoContextType | undefined>(undefined)

const initialVault: DemoVault = {
  seedPhrase: "",
  shards: [],
  charityShardIndex: null,
  lastCheckIn: null,
  emergencyTriggered: false,
  heirs: [],
  assets: [],
}

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [vault, setVault] = useState<DemoVault>(initialVault)

  const setSeedPhrase = (phrase: string) => {
    setVault((prev) => ({ ...prev, seedPhrase: phrase }))
  }

  const generateShards = (seedPhrase: string): string[] => {
    if (!seedPhrase) return []
    // Demo: Create 5 encrypted-looking shards
    const shards = Array.from(
      { length: 5 },
      (_, i) => `shard_${i + 1}_${seedPhrase.slice(0, 5).toUpperCase()}_${Math.random().toString(36).substring(2, 15)}`,
    )
    setVault((prev) => ({ ...prev, shards, seedPhrase }))
    return shards
  }

  const recordCheckIn = () => {
    setVault((prev) => ({ ...prev, lastCheckIn: new Date(), emergencyTriggered: false }))
  }

  const triggerEmergency = () => {
    setVault((prev) => ({ ...prev, emergencyTriggered: true }))
  }

  const addHeir = (heir: DemoVault["heirs"][0]) => {
    setVault((prev) => ({
      ...prev,
      heirs: [...prev.heirs, heir],
    }))
  }

  const removeHeir = (heirId: string) => {
    setVault((prev) => ({
      ...prev,
      heirs: prev.heirs.filter((h) => h.id !== heirId),
    }))
  }

  const updateHeir = (heirId: string, updates: Partial<DemoVault["heirs"][0]>) => {
    setVault((prev) => ({
      ...prev,
      heirs: prev.heirs.map((h) => (h.id === heirId ? { ...h, ...updates } : h)),
    }))
  }

  const sendShardToHeir = (heirId: string, shardIndex: number) => {
    setVault((prev) => ({
      ...prev,
      heirs: prev.heirs.map((h) =>
        h.id === heirId ? { ...h, shardsReceived: [...h.shardsReceived, vault.shards[shardIndex]] } : h,
      ),
    }))
  }

  const sendShardToCharity = (shardIndex: number) => {
    setVault((prev) => ({ ...prev, charityShardIndex: shardIndex }))
  }

  const addAsset = (asset: DigitalAsset) => {
    setVault((prev) => ({
      ...prev,
      assets: [...prev.assets, asset],
    }))
  }

  const updateAsset = (assetId: string, updates: Partial<DigitalAsset>) => {
    setVault((prev) => ({
      ...prev,
      assets: prev.assets.map((asset) => (asset.id === assetId ? { ...asset, ...updates } : asset)),
    }))
  }

  const removeAsset = (assetId: string) => {
    setVault((prev) => ({
      ...prev,
      assets: prev.assets.filter((asset) => asset.id !== assetId),
    }))
  }

  const resetVault = () => {
    setVault(initialVault)
  }

  // Restore vault from localStorage on mount
  React.useEffect(() => {
    const stored = localStorage.getItem("legacylock_vault")
    if (stored) {
      try {
        const vaultData = JSON.parse(stored)
        // Convert date strings back to Date objects
        const restoredVault: DemoVault = {
          ...vaultData,
          assets: (vaultData.assets || []).map((asset: any) => ({
            ...asset,
            createdAt: asset.createdAt ? new Date(asset.createdAt) : new Date(),
          })),
          heirs: vaultData.heirs || [],
          shards: vaultData.shards || [],
          lastCheckIn: vaultData.lastCheckIn ? new Date(vaultData.lastCheckIn) : null,
          seedPhrase: vaultData.seedPhrase || "",
          charityShardIndex: vaultData.charityShardIndex ?? null,
          emergencyTriggered: vaultData.emergencyTriggered || false,
        }
        setVault(restoredVault)
      } catch (e) {
        // Ignore errors
      }
    }
  }, [])

  // Persist vault changes to localStorage (throttled to avoid excessive writes)
  React.useEffect(() => {
    const timeoutId = setTimeout(() => {
      try {
        localStorage.setItem("legacylock_vault", JSON.stringify(vault))
      } catch (e) {
        // Ignore quota errors
      }
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [vault])

  return (
    <DemoContext.Provider
      value={{
        vault,
        setSeedPhrase,
        generateShards,
        recordCheckIn,
        triggerEmergency,
        addHeir,
        removeHeir,
        updateHeir,
        sendShardToHeir,
        sendShardToCharity,
        addAsset,
        updateAsset,
        removeAsset,
        resetVault,
      }}
    >
      {children}
    </DemoContext.Provider>
  )
}

export function useDemo() {
  const context = useContext(DemoContext)
  if (!context) {
    throw new Error("useDemo must be used within DemoProvider")
  }
  return context
}
