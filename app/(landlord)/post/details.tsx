import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import HeaderBar from '@/components/ui/HeaderBar';
import { useListingPostWizard, ListingType } from '@/features/listings/postWizard';
import { Ionicons } from '@expo/vector-icons';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const PROPERTY_TYPES: { label: string; value: ListingType; icon: IconName }[] = [
  { label: 'Condominium', value: 'condominium', icon: 'business-outline' },
  { label: 'Apartment', value: 'apartment', icon: 'business' },
  { label: 'Ground House', value: 'ground_house', icon: 'home-outline' },
  { label: 'Full Compound', value: 'full_compound', icon: 'home' },
  { label: 'Ground Plus (G+)', value: 'ground_plus', icon: 'stats-chart-outline' },
  { label: 'Commercial / Shop', value: 'commercial', icon: 'storefront-outline' },
  { label: 'Warehouse', value: 'warehouse', icon: 'cube-outline' },
  { label: 'Empty Land', value: 'empty_land', icon: 'map-outline' },
];

const SUBCITIES = [
  'Tabor',
  'Piassa',
  'Menagesha',
  'Haile Resort Area',
  'Aroge Arada',
  'Hawassa Center',
  'Industrial Park Area',
  'Bole Hawassa',
];

export default function PostListingStep1Details() {
  const router = useRouter();
  const { draft, updateDraft } = useListingPostWizard();

  const currentType = draft?.type || 'condominium';

  const handleSelectType = (type: ListingType) => {
    updateDraft({ type });
  };

  const titleText = draft?.title || '';
  const priceText = draft?.price || '';
  const subcityText = draft?.subcity || '';
  const locationText = draft?.locationText || '';
  const descriptionText = draft?.description || '';

  const isValid =
    titleText.trim().length > 2 &&
    Number(priceText) > 0 &&
    subcityText.trim().length > 0 &&
    locationText.trim().length > 1;

  const currentLabel = PROPERTY_TYPES.find((p) => p.value === currentType)?.label || 'Property';

  return (
    <View className="flex-1 bg-white pt-8 justify-between">
      <View className="flex-1">
        <HeaderBar
          title="Post Property - Step 1/4"
          subtitle="Select type & fill specs"
          showBack
          onBackPress={() => router.push('/(landlord)/home')}
        />

        <ScrollView className="p-4 flex-1" showsVerticalScrollIndicator={false}>
          {/* Property Type Grid Selector */}
          <View className="mb-5">
            <Text className="text-sm font-bold text-gray-800 mb-2.5">Select Property Type</Text>
            <View className="flex-row flex-wrap -mx-1">
              {PROPERTY_TYPES.map((item) => {
                const selected = currentType === item.value;
                return (
                  <View key={item.value} className="w-1/2 px-1 mb-2">
                    <TouchableOpacity
                      onPress={() => handleSelectType(item.value)}
                      activeOpacity={0.8}
                      className={`p-3 rounded-2xl border flex-row items-center gap-2.5 ${
                        selected
                          ? 'bg-emerald-50 border-emerald-600 shadow-sm'
                          : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <View className={`w-8 h-8 rounded-full items-center justify-center ${selected ? 'bg-emerald-700' : 'bg-gray-200'}`}>
                        <Ionicons name={item.icon} size={16} color={selected ? '#FFFFFF' : '#4B5563'} />
                      </View>
                      <Text className={`text-xs font-bold flex-1 ${selected ? 'text-emerald-900' : 'text-gray-700'}`}>
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          </View>

          {/* Title & Rent Price */}
          <View className="mb-4">
            <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Property Title</Text>
            <TextInput
              className="border border-gray-300 rounded-xl px-4 py-3 bg-gray-50 text-sm text-gray-900"
              placeholder="e.g. Modern 2BR Condominium near Tabor"
              placeholderTextColor="#9CA3AF"
              value={titleText}
              onChangeText={(title) => updateDraft({ title })}
            />
          </View>

          <View className="mb-5">
            <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Monthly Rent (ETB)</Text>
            <TextInput
              className="border border-gray-300 rounded-xl px-4 py-3 bg-gray-50 text-base font-extrabold text-emerald-800"
              placeholder="e.g. 25000"
              placeholderTextColor="#9CA3AF"
              keyboardType="numeric"
              value={priceText}
              onChangeText={(price) => updateDraft({ price })}
            />
          </View>

          {/* Dynamic Form Section Header */}
          <View className="bg-gray-100 p-3.5 rounded-2xl mb-4 border border-gray-200/60">
            <View className="flex-row items-center gap-2 mb-3">
              <Ionicons name="options-outline" size={18} color="#047857" />
              <Text className="text-xs font-bold text-emerald-900 uppercase tracking-wide">
                Specific Specs for {currentLabel}
              </Text>
            </View>

            {/* Condominium Form */}
            {currentType === 'condominium' && (
              <View className="gap-4">
                <View>
                  <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Bedrooms / Rooms</Text>
                  <View className="flex-row gap-2">
                    {['Studio', '1', '2', '3', '4+'].map((val) => (
                      <TouchableOpacity
                        key={val}
                        onPress={() => updateDraft({ rooms: val })}
                        className={`flex-1 py-2.5 rounded-xl items-center border ${
                          draft?.rooms === val ? 'bg-emerald-700 border-emerald-700' : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <Text className={`text-xs font-bold ${draft?.rooms === val ? 'text-white' : 'text-gray-700'}`}>
                          {val}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View className="flex-row gap-3">
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Floor Level</Text>
                    <TextInput
                      className="border border-gray-300 rounded-xl px-3.5 py-2.5 bg-gray-50 text-sm text-gray-900"
                      placeholder="e.g. 2nd Floor"
                      placeholderTextColor="#9CA3AF"
                      value={draft?.floorLevel || ''}
                      onChangeText={(floorLevel) => updateDraft({ floorLevel })}
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Bathrooms</Text>
                    <TextInput
                      className="border border-gray-300 rounded-xl px-3.5 py-2.5 bg-gray-50 text-sm text-gray-900"
                      placeholder="e.g. 1"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      value={draft?.bathroomType || ''}
                      onChangeText={(bathroomType) => updateDraft({ bathroomType })}
                    />
                  </View>
                </View>

                <View className="flex-row gap-2 pt-1">
                  <TouchableOpacity
                    onPress={() => updateDraft({ hasElevator: !draft?.hasElevator })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasElevator ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasElevator ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasElevator ? '✓ ' : ''}Elevator
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasWaterTank: !draft?.hasWaterTank })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasWaterTank ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasWaterTank ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasWaterTank ? '✓ ' : ''}Water Tank
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasParking: !draft?.hasParking })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasParking ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasParking ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasParking ? '✓ ' : ''}Parking
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Apartment Form */}
            {currentType === 'apartment' && (
              <View className="gap-4">
                <View>
                  <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Bedrooms</Text>
                  <View className="flex-row gap-2">
                    {['Studio', '1', '2', '3', '4+'].map((val) => (
                      <TouchableOpacity
                        key={val}
                        onPress={() => updateDraft({ rooms: val })}
                        className={`flex-1 py-2.5 rounded-xl items-center border ${
                          draft?.rooms === val ? 'bg-emerald-700 border-emerald-700' : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <Text className={`text-xs font-bold ${draft?.rooms === val ? 'text-white' : 'text-gray-700'}`}>
                          {val}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View>
                  <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Furnished Status</Text>
                  <View className="flex-row gap-2">
                    {[
                      ['unfurnished', 'Unfurnished'],
                      ['semi', 'Semi-Furnished'],
                      ['fully', 'Fully Furnished'],
                    ].map(([val, label]) => (
                      <TouchableOpacity
                        key={val}
                        onPress={() => updateDraft({ furnishedStatus: val })}
                        className={`flex-1 py-2.5 rounded-xl items-center border ${
                          draft?.furnishedStatus === val ? 'bg-emerald-700 border-emerald-700' : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <Text className={`text-[11px] font-bold ${draft?.furnishedStatus === val ? 'text-white' : 'text-gray-700'}`}>
                          {label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View className="flex-row gap-2 pt-1">
                  <TouchableOpacity
                    onPress={() => updateDraft({ hasBalcony: !draft?.hasBalcony })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasBalcony ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasBalcony ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasBalcony ? '✓ ' : ''}Balcony
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasElevator: !draft?.hasElevator })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasElevator ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasElevator ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasElevator ? '✓ ' : ''}Elevator
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasParking: !draft?.hasParking })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasParking ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasParking ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasParking ? '✓ ' : ''}Parking
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Ground House Form */}
            {currentType === 'ground_house' && (
              <View className="gap-4">
                <View className="flex-row gap-3">
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Bedrooms</Text>
                    <TextInput
                      className="border border-gray-300 rounded-xl px-3.5 py-2.5 bg-gray-50 text-sm text-gray-900"
                      placeholder="e.g. 3"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      value={draft?.rooms || ''}
                      onChangeText={(rooms) => updateDraft({ rooms })}
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Bathrooms</Text>
                    <TextInput
                      className="border border-gray-300 rounded-xl px-3.5 py-2.5 bg-gray-50 text-sm text-gray-900"
                      placeholder="e.g. 2"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      value={draft?.bathroomType || ''}
                      onChangeText={(bathroomType) => updateDraft({ bathroomType })}
                    />
                  </View>
                </View>

                <View>
                  <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Compound Type</Text>
                  <View className="flex-row gap-2">
                    {[
                      ['private', 'Private Compound'],
                      ['shared', 'Shared Yard'],
                    ].map(([val, label]) => (
                      <TouchableOpacity
                        key={val}
                        onPress={() => updateDraft({ compoundType: val })}
                        className={`flex-1 py-2.5 rounded-xl items-center border ${
                          draft?.compoundType === val ? 'bg-emerald-700 border-emerald-700' : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <Text className={`text-xs font-bold ${draft?.compoundType === val ? 'text-white' : 'text-gray-700'}`}>
                          {label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View className="flex-row gap-2 pt-1">
                  <TouchableOpacity
                    onPress={() => updateDraft({ hasGarden: !draft?.hasGarden })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasGarden ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasGarden ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasGarden ? '✓ ' : ''}Garden Area
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasWaterTank: !draft?.hasWaterTank })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasWaterTank ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasWaterTank ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasWaterTank ? '✓ ' : ''}Water Tank
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasParking: !draft?.hasParking })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasParking ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasParking ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasParking ? '✓ ' : ''}Car Parking
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Full Compound Form */}
            {currentType === 'full_compound' && (
              <View className="gap-4">
                <View className="flex-row gap-3">
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Total Rooms</Text>
                    <TextInput
                      className="border border-gray-300 rounded-xl px-3.5 py-2.5 bg-gray-50 text-sm text-gray-900"
                      placeholder="e.g. 6"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      value={draft?.rooms || ''}
                      onChangeText={(rooms) => updateDraft({ rooms })}
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Compound Area (sqm)</Text>
                    <TextInput
                      className="border border-gray-300 rounded-xl px-3.5 py-2.5 bg-gray-50 text-sm text-gray-900"
                      placeholder="e.g. 500"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      value={draft?.compoundAreaSqm || ''}
                      onChangeText={(compoundAreaSqm) => updateDraft({ compoundAreaSqm })}
                    />
                  </View>
                </View>

                <View className="flex-row gap-2 pt-1">
                  <TouchableOpacity
                    onPress={() => updateDraft({ hasGuardHouse: !draft?.hasGuardHouse })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasGuardHouse ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasGuardHouse ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasGuardHouse ? '✓ ' : ''}Guard House
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasServantQuarters: !draft?.hasServantQuarters })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasServantQuarters ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasServantQuarters ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasServantQuarters ? '✓ ' : ''}Servant Room
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasGatedCompound: !draft?.hasGatedCompound })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasGatedCompound ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasGatedCompound ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasGatedCompound ? '✓ ' : ''}Gated Compound
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Ground Plus Form */}
            {currentType === 'ground_plus' && (
              <View className="gap-4">
                <View>
                  <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Building Floors</Text>
                  <View className="flex-row gap-2">
                    {['G+1', 'G+2', 'G+3', 'G+4+'].map((val) => (
                      <TouchableOpacity
                        key={val}
                        onPress={() => updateDraft({ buildingFloors: val })}
                        className={`flex-1 py-2.5 rounded-xl items-center border ${
                          draft?.buildingFloors === val ? 'bg-emerald-700 border-emerald-700' : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <Text className={`text-xs font-bold ${draft?.buildingFloors === val ? 'text-white' : 'text-gray-700'}`}>
                          {val}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View className="flex-row gap-3">
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Total Rooms</Text>
                    <TextInput
                      className="border border-gray-300 rounded-xl px-3.5 py-2.5 bg-gray-50 text-sm text-gray-900"
                      placeholder="e.g. 8"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      value={draft?.rooms || ''}
                      onChangeText={(rooms) => updateDraft({ rooms })}
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Parking Capacity</Text>
                    <TextInput
                      className="border border-gray-300 rounded-xl px-3.5 py-2.5 bg-gray-50 text-sm text-gray-900"
                      placeholder="e.g. 4 cars"
                      placeholderTextColor="#9CA3AF"
                      value={draft?.parkingCapacity || ''}
                      onChangeText={(parkingCapacity) => updateDraft({ parkingCapacity })}
                    />
                  </View>
                </View>

                <View className="flex-row gap-2 pt-1">
                  <TouchableOpacity
                    onPress={() => updateDraft({ hasBalcony: !draft?.hasBalcony })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasBalcony ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasBalcony ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasBalcony ? '✓ ' : ''}Balconies
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasGenerator: !draft?.hasGenerator })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasGenerator ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasGenerator ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasGenerator ? '✓ ' : ''}Generator
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasWaterTank: !draft?.hasWaterTank })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasWaterTank ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasWaterTank ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasWaterTank ? '✓ ' : ''}Water Tank
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Commercial Form */}
            {currentType === 'commercial' && (
              <View className="gap-4">
                <View className="flex-row gap-3">
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Space Area (sqm)</Text>
                    <TextInput
                      className="border border-gray-300 rounded-xl px-3.5 py-2.5 bg-gray-50 text-sm text-gray-900"
                      placeholder="e.g. 80"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      value={draft?.spaceAreaSqm || ''}
                      onChangeText={(spaceAreaSqm) => updateDraft({ spaceAreaSqm })}
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Suitable For</Text>
                    <TextInput
                      className="border border-gray-300 rounded-xl px-3.5 py-2.5 bg-gray-50 text-sm text-gray-900"
                      placeholder="Shop, Office, Cafe"
                      placeholderTextColor="#9CA3AF"
                      value={draft?.suitableFor || ''}
                      onChangeText={(suitableFor) => updateDraft({ suitableFor })}
                    />
                  </View>
                </View>

                <View>
                  <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Street Frontage / Access</Text>
                  <View className="flex-row gap-2">
                    {[
                      ['main_road', 'Main Road'],
                      ['side_street', 'Side Street'],
                      ['inside_mall', 'Inside Mall'],
                    ].map(([val, label]) => (
                      <TouchableOpacity
                        key={val}
                        onPress={() => updateDraft({ streetVisibility: val })}
                        className={`flex-1 py-2 rounded-xl items-center border ${
                          draft?.streetVisibility === val ? 'bg-emerald-700 border-emerald-700' : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <Text className={`text-[11px] font-bold ${draft?.streetVisibility === val ? 'text-white' : 'text-gray-700'}`}>
                          {label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View>
                  <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Electricity Supply</Text>
                  <View className="flex-row gap-2">
                    {[
                      ['single_phase', '1-Phase Standard'],
                      ['three_phase', '3-Phase Heavy Duty'],
                    ].map(([val, label]) => (
                      <TouchableOpacity
                        key={val}
                        onPress={() => updateDraft({ electricityType: val })}
                        className={`flex-1 py-2.5 rounded-xl items-center border ${
                          draft?.electricityType === val ? 'bg-emerald-700 border-emerald-700' : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <Text className={`text-xs font-bold ${draft?.electricityType === val ? 'text-white' : 'text-gray-700'}`}>
                          {label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>
            )}

            {/* Warehouse Form */}
            {currentType === 'warehouse' && (
              <View className="gap-4">
                <View className="flex-row gap-3">
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Warehouse Area (sqm)</Text>
                    <TextInput
                      className="border border-gray-300 rounded-xl px-3.5 py-2.5 bg-gray-50 text-sm text-gray-900"
                      placeholder="e.g. 400"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      value={draft?.spaceAreaSqm || ''}
                      onChangeText={(spaceAreaSqm) => updateDraft({ spaceAreaSqm })}
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Ceiling Height (m)</Text>
                    <TextInput
                      className="border border-gray-300 rounded-xl px-3.5 py-2.5 bg-gray-50 text-sm text-gray-900"
                      placeholder="e.g. 6"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      value={draft?.ceilingHeightMeters || ''}
                      onChangeText={(ceilingHeightMeters) => updateDraft({ ceilingHeightMeters })}
                    />
                  </View>
                </View>

                <View>
                  <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Truck Access</Text>
                  <View className="flex-row gap-2">
                    {[
                      ['heavy_trailer', 'Heavy Trailer'],
                      ['medium_truck', 'Medium Truck'],
                      ['light_van', 'Light Van'],
                    ].map(([val, label]) => (
                      <TouchableOpacity
                        key={val}
                        onPress={() => updateDraft({ truckAccess: val })}
                        className={`flex-1 py-2 rounded-xl items-center border ${
                          draft?.truckAccess === val ? 'bg-emerald-700 border-emerald-700' : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <Text className={`text-[11px] font-bold ${draft?.truckAccess === val ? 'text-white' : 'text-gray-700'}`}>
                          {label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View className="flex-row gap-2 pt-1">
                  <TouchableOpacity
                    onPress={() => updateDraft({ isFenced: !draft?.isFenced })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.isFenced ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.isFenced ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.isFenced ? '✓ ' : ''}Fully Fenced
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasGuardHouse: !draft?.hasGuardHouse })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasGuardHouse ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasGuardHouse ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasGuardHouse ? '✓ ' : ''}Guard Room
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasElectric: !draft?.hasElectric })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasElectric ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasElectric ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasElectric ? '✓ ' : ''}3-Phase Power
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Empty Land Form */}
            {currentType === 'empty_land' && (
              <View className="gap-4">
                <View className="flex-row gap-3">
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Land Area (sqm)</Text>
                    <TextInput
                      className="border border-gray-300 rounded-xl px-3.5 py-2.5 bg-gray-50 text-sm text-gray-900"
                      placeholder="e.g. 1000"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      value={draft?.spaceAreaSqm || ''}
                      onChangeText={(spaceAreaSqm) => updateDraft({ spaceAreaSqm })}
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Road Access</Text>
                    <View className="flex-row gap-1">
                      {[
                        ['asphalt', 'Asphalt'],
                        ['cobble', 'Cobble'],
                        ['dirt', 'Dirt'],
                      ].map(([val, label]) => (
                        <TouchableOpacity
                          key={val}
                          onPress={() => updateDraft({ roadAccess: val })}
                          className={`flex-1 py-2.5 rounded-xl items-center border ${
                            draft?.roadAccess === val ? 'bg-emerald-700 border-emerald-700' : 'bg-gray-50 border-gray-200'
                          }`}
                        >
                          <Text className={`text-[10px] font-bold ${draft?.roadAccess === val ? 'text-white' : 'text-gray-700'}`}>
                            {label}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                </View>

                <View>
                  <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Zoning / Land Purpose</Text>
                  <View className="flex-row gap-2">
                    {[
                      ['residential', 'Residential'],
                      ['commercial', 'Commercial'],
                      ['industrial', 'Industrial'],
                      ['mixed', 'Mixed / Multi'],
                    ].map(([val, label]) => (
                      <TouchableOpacity
                        key={val}
                        onPress={() => updateDraft({ landZoning: val })}
                        className={`flex-1 py-2 rounded-xl items-center border ${
                          draft?.landZoning === val ? 'bg-emerald-700 border-emerald-700' : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <Text className={`text-[10px] font-bold ${draft?.landZoning === val ? 'text-white' : 'text-gray-700'}`}>
                          {label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View className="flex-row gap-2 pt-1">
                  <TouchableOpacity
                    onPress={() => updateDraft({ isFenced: !draft?.isFenced })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.isFenced ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.isFenced ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.isFenced ? '✓ ' : ''}Fenced Gate
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasWater: !draft?.hasWater })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasWater ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasWater ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasWater ? '✓ ' : ''}Water Nearby
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => updateDraft({ hasElectric: !draft?.hasElectric })}
                    className={`flex-1 py-2.5 rounded-xl items-center border ${
                      draft?.hasElectric ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <Text className={`text-[11px] font-bold ${draft?.hasElectric ? 'text-emerald-800' : 'text-gray-600'}`}>
                      {draft?.hasElectric ? '✓ ' : ''}Electric Nearby
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>

          {/* Location Details */}
          <View className="mb-4">
            <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Subcity in Hawassa</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-2 mb-2">
              {SUBCITIES.map((sc) => (
                <TouchableOpacity
                  key={sc}
                  onPress={() => updateDraft({ subcity: sc })}
                  className={`px-3 py-1.5 rounded-full border ${
                    subcityText === sc ? 'bg-emerald-700 border-emerald-700' : 'bg-gray-100 border-gray-200'
                  }`}
                >
                  <Text className={`text-xs font-semibold ${subcityText === sc ? 'text-white' : 'text-gray-700'}`}>
                    {sc}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TextInput
              className="border border-gray-300 rounded-xl px-4 py-3 bg-gray-50 text-sm text-gray-900"
              placeholder="Or type subcity..."
              placeholderTextColor="#9CA3AF"
              value={subcityText}
              onChangeText={(subcity) => updateDraft({ subcity })}
            />
          </View>

          <View className="mb-4">
            <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Specific Location / Landmark</Text>
            <TextInput
              className="border border-gray-300 rounded-xl px-4 py-3 bg-gray-50 text-sm text-gray-900"
              placeholder="Street, landmark, or neighborhood (e.g., Behind Gabriel Church)"
              placeholderTextColor="#9CA3AF"
              value={locationText}
              onChangeText={(locationText) => updateDraft({ locationText })}
            />
          </View>

          <View className="mb-6">
            <Text className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Property Description</Text>
            <TextInput
              className="border border-gray-300 rounded-xl px-4 py-3 bg-gray-50 text-sm text-gray-900 h-28"
              placeholder="Describe access, compound safety, water availability, and lease terms..."
              placeholderTextColor="#9CA3AF"
              multiline
              textAlignVertical="top"
              value={descriptionText}
              onChangeText={(description) => updateDraft({ description })}
            />
          </View>
        </ScrollView>
      </View>

      <View className="p-4 border-t border-gray-100 bg-white">
        <TouchableOpacity
          onPress={() => router.push('/(landlord)/post/photos')}
          disabled={!isValid}
          activeOpacity={0.8}
          className={`py-4 rounded-xl items-center justify-center shadow-sm ${isValid ? 'bg-emerald-700' : 'bg-gray-200'}`}
        >
          <Text className={`text-base font-bold ${isValid ? 'text-white' : 'text-gray-400'}`}>
            Next: Upload Photos (Step 2/4)
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
