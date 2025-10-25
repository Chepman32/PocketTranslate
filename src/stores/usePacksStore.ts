import { create } from 'zustand';
import { Pack } from '@types/index';

interface PacksState {
  packs: Pack[];
  downloadingPacks: Set<string>;
  installedPacks: Set<string>;

  downloadPack: (packId: string) => Promise<void>;
  installPack: (packId: string) => Promise<void>;
  removePack: (packId: string) => Promise<void>;
  getInstalledPacks: () => Pack[];
  getAvailablePacks: () => Pack[];
}

const defaultPacks: Pack[] = [
  {
    id: 'en-es-basic',
    name: 'English-Spanish Basic',
    sourceLang: 'en',
    targetLang: 'es',
    size: 15_000_000,
    isDownloaded: true,
    isInstalled: true,
    isPro: false,
    version: '1.0.0',
  },
  {
    id: 'en-fr-basic',
    name: 'English-French Basic',
    sourceLang: 'en',
    targetLang: 'fr',
    size: 18_000_000,
    isDownloaded: false,
    isInstalled: false,
    isPro: false,
    version: '1.0.0',
  },
  {
    id: 'en-de-pro',
    name: 'English-German Pro',
    sourceLang: 'en',
    targetLang: 'de',
    size: 25_000_000,
    isDownloaded: false,
    isInstalled: false,
    isPro: true,
    version: '1.0.0',
  },
];

export const usePacksStore = create<PacksState>((set, get) => ({
  packs: defaultPacks,
  downloadingPacks: new Set(),
  installedPacks: new Set(['en-es-basic']),

  downloadPack: async packId => {
    set(state => ({
      downloadingPacks: new Set(state.downloadingPacks).add(packId),
    }));

    // Simulate download
    await new Promise(resolve => setTimeout(resolve, 2000));

    set(state => {
      const newDownloading = new Set(state.downloadingPacks);
      newDownloading.delete(packId);
      return {
        downloadingPacks: newDownloading,
        packs: state.packs.map(p => (p.id === packId ? { ...p, isDownloaded: true } : p)),
      };
    });
  },

  installPack: async packId => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    set(state => ({
      installedPacks: new Set(state.installedPacks).add(packId),
      packs: state.packs.map(p => (p.id === packId ? { ...p, isInstalled: true } : p)),
    }));
  },

  removePack: async packId => {
    set(state => {
      const newInstalled = new Set(state.installedPacks);
      newInstalled.delete(packId);
      return {
        installedPacks: newInstalled,
        packs: state.packs.map(p =>
          p.id === packId ? { ...p, isDownloaded: false, isInstalled: false } : p
        ),
      };
    });
  },

  getInstalledPacks: () => {
    return get().packs.filter(p => p.isInstalled);
  },

  getAvailablePacks: () => {
    return get().packs.filter(p => !p.isInstalled);
  },
}));
