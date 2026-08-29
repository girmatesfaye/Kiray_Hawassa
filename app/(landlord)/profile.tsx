import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/app/_layout';
import { fetchListings } from '@/features/listings/api';
import { MOCK_INTERESTS } from '@/lib/mock/data';

const DEFAULT_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCc17UJe4cvXJgE5kygXO5nXw_e69loQUk60fhkm_w1MpSTymFS4INTy5YfipjJEavyX-7jXOcfTeKS77MLpovcr8p6KzMqWS7hAX8lp_ZRkECOO-kNEjmMXIxZefG1EzjwaSw34gjvL5ASxEC1usDkhlmXRyYoCsrlcXJdTz_gNY9Uar4SmPnoiH9bJalT1hox4KgY26NRf3RAWUreQdF_q6G01VlDQ1zQ0xn2h_lpcL_5wDYMrCyAtg';

export default function LandlordProfileScreen() {
  const router = useRouter();
  const { signOut, profile, session } = useAuth();
  const [imageError, setImageError] = useState(false);
  const [stats, setStats] = useState({ active: 2, interests: 5, taken: 1 });

  const initials = profile?.full_name
    ? profile.full_name
        .split(' ')
        .map((w) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'AK';

  useEffect(() => {
    async function loadStats() {
      const landlordId = session?.user?.id;
      if (!landlordId) return;
      try {
        const listings = await fetchListings({ landlordId });
        const activeCount = listings.filter((item) => item.status === 'available').length;
        const rentedCount = listings.filter((item) => item.status === 'rented_out').length;
        const ids = listings.map((listing) => listing.id);
        const totalInterests = MOCK_INTERESTS.filter((i) => ids.includes(i.listing_id)).length;

        setStats({
          active: activeCount || (listings.length > 0 ? activeCount : 2),
          interests: totalInterests || (listings.length > 0 ? totalInterests : 5),
          taken: rentedCount || (listings.length > 0 ? rentedCount : 1),
        });
      } catch (e) {
        // Fallback to default mock values matching design
      }
    }
    loadStats();
  }, [session?.user?.id]);

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace('/(auth)/phone');
    } catch (e) {
      router.replace('/(auth)/phone');
    }
  };

  const avatarSource = profile?.avatar_url || DEFAULT_AVATAR;

  return (
    <View className="flex-1 bg-[#f9f9ff] pt-8">
      {/* Top Navigation Header */}
      <View className="flex-row items-center justify-between px-5 py-3.5 bg-white border-b border-gray-100">
        <View className="flex-row items-center gap-2">
          <Text className="text-2xl font-extrabold text-[#a93200]">Kira</Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push('/notifications')}
          className="p-2 rounded-full bg-gray-100 active:bg-gray-200 relative"
        >
          <Ionicons name="notifications-outline" size={22} color="#151c27" />
          <View className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-5 pt-6 pb-8" showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View className="items-center mb-6">
          <View className="relative mb-3">
            {!imageError ? (
              <Image
                source={{ uri: avatarSource }}
                className="w-24 h-24 rounded-full border-2 border-gray-200 object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <View className="w-24 h-24 rounded-full bg-amber-100 border-2 border-amber-200 items-center justify-center">
                <Text className="text-3xl font-bold text-amber-800">{initials}</Text>
              </View>
            )}
            <View className="absolute bottom-0 right-0 bg-[#476558] rounded-full p-1 shadow-md border-2 border-white items-center justify-center">
              <Ionicons name="checkmark-sharp" size={12} color="#ffffff" />
            </View>
          </View>

          <Text className="text-2xl font-bold text-[#151c27] mb-1">
            {profile?.full_name ?? 'Abebe Kebede'}
          </Text>

          <View className="bg-[#cf4510]/10 px-3.5 py-1 rounded-full mb-6">
            <Text className="text-xs font-semibold text-[#a93200]">Landlord</Text>
          </View>

          {/* Stats/Highlights */}
          <View className="flex-row justify-between items-center w-full bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <View className="flex-1 items-center">
              <Text className="text-xl font-bold text-[#151c27]">{stats.active}</Text>
              <Text className="text-xs font-medium text-gray-500 mt-0.5">Active Listings</Text>
            </View>
            <View className="h-8 w-[1px] bg-gray-200" />
            <View className="flex-1 items-center">
              <Text className="text-xl font-bold text-[#151c27]">{stats.interests}</Text>
              <Text className="text-xs font-medium text-gray-500 mt-0.5">Interests Received</Text>
            </View>
            <View className="h-8 w-[1px] bg-gray-200" />
            <View className="flex-1 items-center">
              <Text className="text-xl font-bold text-[#151c27]">{stats.taken}</Text>
              <Text className="text-xs font-medium text-gray-500 mt-0.5">Listings Taken</Text>
            </View>
          </View>
        </View>

        {/* Menu List */}
        <View className="gap-2.5 mb-8">
          <TouchableOpacity
            onPress={() => router.push('/(landlord)/home')}
            activeOpacity={0.7}
            className="flex-row items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100 active:bg-gray-50"
          >
            <View className="flex-row items-center gap-3.5">
              <View className="w-10 h-10 rounded-full bg-orange-50 items-center justify-center">
                <Ionicons name="grid-outline" size={20} color="#a93200" />
              </View>
              <Text className="text-base font-semibold text-[#151c27]">My Listings</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/(tenant)/browse')}
            activeOpacity={0.7}
            className="flex-row items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100 active:bg-gray-50"
          >
            <View className="flex-row items-center gap-3.5">
              <View className="w-10 h-10 rounded-full bg-orange-50 items-center justify-center">
                <Ionicons name="bookmark-outline" size={20} color="#a93200" />
              </View>
              <Text className="text-base font-semibold text-[#151c27]">Saved Items</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/notifications')}
            activeOpacity={0.7}
            className="flex-row items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100 active:bg-gray-50"
          >
            <View className="flex-row items-center gap-3.5">
              <View className="w-10 h-10 rounded-full bg-orange-50 items-center justify-center relative">
                <Ionicons name="notifications-outline" size={20} color="#a93200" />
                <View className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
              </View>
              <Text className="text-base font-semibold text-[#151c27]">Notifications</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/(onboarding)/role-choice')}
            activeOpacity={0.7}
            className="flex-row items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100 active:bg-gray-50"
          >
            <View className="flex-row items-center gap-3.5">
              <View className="w-10 h-10 rounded-full bg-orange-50 items-center justify-center">
                <Ionicons name="swap-horizontal-outline" size={20} color="#a93200" />
              </View>
              <Text className="text-base font-semibold text-[#151c27]">Switch Mode / Role</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => Alert.alert('Settings', 'Account and notification preferences.')}
            activeOpacity={0.7}
            className="flex-row items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100 active:bg-gray-50"
          >
            <View className="flex-row items-center gap-3.5">
              <View className="w-10 h-10 rounded-full bg-orange-50 items-center justify-center">
                <Ionicons name="settings-outline" size={20} color="#a93200" />
              </View>
              <Text className="text-base font-semibold text-[#151c27]">Settings</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => Alert.alert('Help & Support', 'Reach out to Kiray Hawassa support team at support@kirayhawassa.com')}
            activeOpacity={0.7}
            className="flex-row items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100 active:bg-gray-50"
          >
            <View className="flex-row items-center gap-3.5">
              <View className="w-10 h-10 rounded-full bg-orange-50 items-center justify-center">
                <Ionicons name="help-circle-outline" size={20} color="#a93200" />
              </View>
              <Text className="text-base font-semibold text-[#151c27]">Help & Support</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          {/* Log Out */}
          <TouchableOpacity
            onPress={handleSignOut}
            activeOpacity={0.7}
            className="flex-row items-center justify-between p-4 bg-red-50/80 rounded-2xl border border-red-100 mt-2 active:bg-red-100/50"
          >
            <View className="flex-row items-center gap-3.5">
              <View className="w-10 h-10 rounded-full bg-red-100 items-center justify-center">
                <Ionicons name="log-out-outline" size={20} color="#ba1a1a" />
              </View>
              <Text className="text-base font-bold text-[#ba1a1a]">Log Out</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

