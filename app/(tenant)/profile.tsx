import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/app/_layout';
import { fetchSavedListings, getCoverUrl } from '@/features/listings/api';
import { MOCK_LISTINGS } from '@/lib/mock/data';
import type { ListingWithPhotos } from '@/lib/supabase/types';

const DEFAULT_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD3hrLF3rbwD4sq136XfHZzbAtAQhORvtdxEgIPH-KD_0WLYbedmYkp80HVGFl-CQWHxV8Xvn_Pzv87Me-cQ9iKft-kvWfloljc_V4tFIVZlwoo1GraDdDt5gIbVB7oFK2Oz5uUTUr9fPnnu_mW2bxVGwL5V5r3vMSo9savveu81rjKTG9yV3SPC3IsG3LOf1t4uLCn4m94tylNcY-puwfbxl6_06kkXyJrFQGOJ9J6yFb9C2s8tYJKOg';

export default function TenantProfileScreen() {
  const router = useRouter();
  const { signOut, profile, session } = useAuth();
  const [imageError, setImageError] = useState(false);
  const [savedListings, setSavedListings] = useState<ListingWithPhotos[]>([]);

  const initials = profile?.full_name
    ? profile.full_name
        .split(' ')
        .map((w) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'AB';

  useEffect(() => {
    async function loadSaved() {
      const tenantId = session?.user?.id || 'tenant-001';
      try {
        const saved = await fetchSavedListings(tenantId);
        if (saved.length > 0) {
          setSavedListings(saved);
        } else {
          // Fallback to top mock listings for preview if user has no saved items yet
          setSavedListings(MOCK_LISTINGS.slice(0, 3));
        }
      } catch (e) {
        setSavedListings(MOCK_LISTINGS.slice(0, 3));
      }
    }
    loadSaved();
  }, [session?.user?.id]);

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace('/(auth)/phone');
    } catch {
      router.replace('/(auth)/phone');
    }
  };

  const avatarSource = profile?.avatar_url || DEFAULT_AVATAR;

  return (
    <View className="flex-1 bg-[#f9f9ff] pt-8">
      {/* Header Bar */}
      <View className="flex-row items-center justify-between px-5 py-3.5 bg-white border-b border-gray-100">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center rounded-full bg-gray-100 active:bg-gray-200"
        >
          <Ionicons name="chevron-back" size={22} color="#151c27" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-[#151c27]">Profile</Text>
        <TouchableOpacity
          onPress={() => Alert.alert('Settings', 'Account and preference settings.')}
          className="w-10 h-10 items-center justify-center rounded-full bg-gray-100 active:bg-gray-200"
        >
          <Ionicons name="settings-outline" size={20} color="#151c27" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 pt-6 pb-8" showsVerticalScrollIndicator={false}>
        {/* Profile Header Section */}
        <View className="items-center px-5 mb-6">
          <View className="relative mb-4">
            {!imageError ? (
              <Image
                source={{ uri: avatarSource }}
                className="w-28 h-28 rounded-full border-4 border-white shadow-md object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <View className="w-28 h-28 rounded-full bg-amber-100 border-4 border-white items-center justify-center shadow-md">
                <Text className="text-3xl font-bold text-amber-800">{initials}</Text>
              </View>
            )}
            <View className="absolute bottom-1 right-1 bg-[#a93200] rounded-full w-8 h-8 items-center justify-center border-2 border-white shadow-sm">
              <Ionicons name="checkmark-sharp" size={16} color="#ffffff" />
            </View>
          </View>

          <Text className="text-2xl font-bold text-[#151c27] mb-0.5">
            {profile?.full_name ?? 'Abebe Kebede'}
          </Text>
          <Text className="text-sm font-medium text-gray-500 mb-3">Property Seeker</Text>

          <View className="flex-row items-center gap-1.5 bg-[#c6e7d7] px-3.5 py-1.5 rounded-full">
            <Ionicons name="home-outline" size={14} color="#4b695c" />
            <Text className="text-xs font-semibold text-[#4b695c]">
              Searching in {profile?.subcity || 'Hawassa'}
            </Text>
          </View>
        </View>

        {/* Saved Listings Section */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center px-5 mb-3">
            <Text className="text-lg font-bold text-[#151c27]">Saved Houses</Text>
            <TouchableOpacity onPress={() => router.push('/(tenant)/saved')}>
              <Text className="text-xs font-bold text-[#a93200]">View all</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 14 }}
          >
            {savedListings.map((item) => (
              <TouchableOpacity
                key={item.id}
                onPress={() => router.push(`/(tenant)/listing/${item.id}`)}
                activeOpacity={0.85}
                className="w-72 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
              >
                <View className="relative h-36">
                  <Image
                    source={{ uri: getCoverUrl(item) }}
                    className="w-full h-full object-cover"
                    resizeMode="cover"
                  />
                  <View className="absolute top-2.5 right-2.5 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full items-center justify-center shadow-sm">
                    <Ionicons name="heart" size={16} color="#a93200" />
                  </View>
                </View>

                <View className="p-3.5">
                  <Text className="text-base font-bold text-[#151c27] truncate mb-1" numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text className="text-sm font-extrabold text-[#a93200] mb-2">
                    ETB {Number(item.price).toLocaleString()}{' '}
                    <Text className="text-xs font-normal text-gray-500">/mo</Text>
                  </Text>

                  <View className="flex-row items-center gap-4 text-gray-500">
                    <View className="flex-row items-center gap-1">
                      <Ionicons name="bed-outline" size={14} color="#6B7280" />
                      <Text className="text-xs text-gray-600">{item.bedrooms || item.rooms || 2}</Text>
                    </View>
                    <View className="flex-row items-center gap-1">
                      <Ionicons name="water-outline" size={14} color="#6B7280" />
                      <Text className="text-xs text-gray-600">{item.bathroom_type || 'Private'}</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Menu / Settings List */}
        <View className="px-5 mb-8">
          <View className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-100">
            <TouchableOpacity
              onPress={() => Alert.alert('Personal Details', 'Edit your profile info and phone number.')}
              activeOpacity={0.7}
              className="flex-row items-center justify-between p-4 active:bg-gray-50"
            >
              <View className="flex-row items-center gap-3.5">
                <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center">
                  <Ionicons name="person-outline" size={20} color="#151c27" />
                </View>
                <Text className="text-base font-semibold text-[#151c27]">Edit Personal Details</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/(tenant)/saved')}
              activeOpacity={0.7}
              className="flex-row items-center justify-between p-4 active:bg-gray-50"
            >
              <View className="flex-row items-center gap-3.5">
                <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center">
                  <Ionicons name="heart-outline" size={20} color="#151c27" />
                </View>
                <Text className="text-base font-semibold text-[#151c27]">My Saved Houses</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/(onboarding)/role-choice')}
              activeOpacity={0.7}
              className="flex-row items-center justify-between p-4 active:bg-gray-50"
            >
              <View className="flex-row items-center gap-3.5">
                <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center">
                  <Ionicons name="swap-horizontal-outline" size={20} color="#151c27" />
                </View>
                <Text className="text-base font-semibold text-[#151c27]">Switch Mode / Role</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/notifications')}
              activeOpacity={0.7}
              className="flex-row items-center justify-between p-4 active:bg-gray-50"
            >
              <View className="flex-row items-center gap-3.5">
                <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center">
                  <Ionicons name="notifications-outline" size={20} color="#151c27" />
                </View>
                <Text className="text-base font-semibold text-[#151c27]">Notification Settings</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => Alert.alert('Payment Methods', 'Manage your payment options.')}
              activeOpacity={0.7}
              className="flex-row items-center justify-between p-4 active:bg-gray-50"
            >
              <View className="flex-row items-center gap-3.5">
                <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center">
                  <Ionicons name="card-outline" size={20} color="#151c27" />
                </View>
                <Text className="text-base font-semibold text-[#151c27]">Payment Methods</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => Alert.alert('Help & Support', 'Reach out to Kiray Hawassa support at support@kirayhawassa.com')}
              activeOpacity={0.7}
              className="flex-row items-center justify-between p-4 active:bg-gray-50"
            >
              <View className="flex-row items-center gap-3.5">
                <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center">
                  <Ionicons name="help-circle-outline" size={20} color="#151c27" />
                </View>
                <Text className="text-base font-semibold text-[#151c27]">Help & Support</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
            </TouchableOpacity>

            {/* Log Out */}
            <TouchableOpacity
              onPress={handleSignOut}
              activeOpacity={0.7}
              className="flex-row items-center justify-between p-4 bg-red-50/80 active:bg-red-100/50"
            >
              <View className="flex-row items-center gap-3.5">
                <View className="w-10 h-10 rounded-full bg-red-100 items-center justify-center">
                  <Ionicons name="log-out-outline" size={20} color="#ba1a1a" />
                </View>
                <Text className="text-base font-bold text-[#ba1a1a]">Log Out</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

