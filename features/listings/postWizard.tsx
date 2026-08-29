import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';

export type ListingType =
  | 'condominium'
  | 'apartment'
  | 'ground_house'
  | 'full_compound'
  | 'ground_plus'
  | 'commercial'
  | 'warehouse'
  | 'empty_land';

export type WizardPhoto = {
  id: string;
  uri: string;
  name: string;
  type: string;
  uploadedPath?: string;
  publicUrl?: string;
  progress: number;
  isCover: boolean;
};

export type ListingDraft = {
  id: string;
  photos: WizardPhoto[];
  title: string;
  description: string;
  price: string;
  type: ListingType;
  rooms: string;
  bathroomType: string;
  hasWater: boolean;
  hasElectric: boolean;
  subcity: string;
  locationText: string;

  // Dynamic property fields
  floorLevel: string;
  hasElevator: boolean;
  hasWaterTank: boolean;
  hasParking: boolean;
  furnishedStatus: string;
  hasBalcony: boolean;
  compoundType: string;
  hasGarden: boolean;
  compoundAreaSqm: string;
  hasGuardHouse: boolean;
  hasServantQuarters: boolean;
  hasGatedCompound: boolean;
  parkingCapacity: string;
  buildingFloors: string;
  hasGenerator: boolean;
  spaceAreaSqm: string;
  streetVisibility: string;
  suitableFor: string;
  electricityType: string;
  ceilingHeightMeters: string;
  truckAccess: string;
  isFenced: boolean;
  landZoning: string;
  roadAccess: string;

  acceptedTerms: boolean;
};

type WizardContextValue = {
  draft: ListingDraft;
  resetDraft: () => void;
  updateDraft: (patch: Partial<ListingDraft>) => void;
};

const createId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const value = (Math.random() * 16) | 0;
    const result = char === 'x' ? value : (value & 0x3) | 0x8;
    return result.toString(16);
  });
};

const createEmptyDraft = (): ListingDraft => ({
  id: createId(),
  photos: [],
  title: '',
  description: '',
  price: '',
  type: 'condominium',
  rooms: '',
  bathroomType: '',
  hasWater: true,
  hasElectric: true,
  subcity: '',
  locationText: '',

  floorLevel: '',
  hasElevator: false,
  hasWaterTank: false,
  hasParking: false,
  furnishedStatus: 'unfurnished',
  hasBalcony: false,
  compoundType: 'private',
  hasGarden: false,
  compoundAreaSqm: '',
  hasGuardHouse: false,
  hasServantQuarters: false,
  hasGatedCompound: false,
  parkingCapacity: '',
  buildingFloors: 'G+1',
  hasGenerator: false,
  spaceAreaSqm: '',
  streetVisibility: 'main_road',
  suitableFor: '',
  electricityType: 'single_phase',
  ceilingHeightMeters: '',
  truckAccess: 'heavy_trailer',
  isFenced: false,
  landZoning: 'residential',
  roadAccess: 'asphalt',

  acceptedTerms: false,
});

const WizardContext = createContext<WizardContextValue | undefined>(undefined);

export function ListingPostWizardProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraft] = useState<ListingDraft>(() => createEmptyDraft());

  const resetDraft = useCallback(() => {
    setDraft(createEmptyDraft());
  }, []);

  const updateDraft = useCallback((patch: Partial<ListingDraft>) => {
    setDraft((current) => ({ ...createEmptyDraft(), ...current, ...patch }));
  }, []);

  const value = useMemo<WizardContextValue>(
    () => ({
      draft: { ...createEmptyDraft(), ...draft },
      resetDraft,
      updateDraft,
    }),
    [draft, resetDraft, updateDraft]
  );

  return <WizardContext.Provider value={value}>{children}</WizardContext.Provider>;
}

export function useListingPostWizard() {
  const context = useContext(WizardContext);
  if (!context) {
    throw new Error('useListingPostWizard must be used inside ListingPostWizardProvider');
  }
  return context;
}
