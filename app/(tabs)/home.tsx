import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  // Mock data for Car Categories
  const categories = [
    { id: 1, title: "All", icon: "grid" },
    { id: 2, title: "SUV", icon: "truck" }, // Feather uses truck for larger vehicles
    { id: 3, title: "Sedan", icon: "sidebar" },
    { id: 4, title: "Sports", icon: "zap" },
  ];

  // Mock data for Featured Cars
  const featuredCars = [
    {
      id: 1,
      name: "Tesla Model S Plaid",
      brand: "Tesla",
      price: "$89,990",
      year: "2024",
      transmission: "Automatic",
      power: "1,020 hp",
      image:
        "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Porsche 911 Carrera",
      brand: "Porsche",
      price: "$114,400",
      year: "2023",
      transmission: "Manual",
      power: "379 hp",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600&auto=format&fit=crop",
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-zinc-50">
      {/* Status Bar */}
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      {/* Header Profile Section */}
      <View className="bg-black pt-4 pb-6 px-6 rounded-b-[40px] shadow-md z-10">
        <View className="flex-row justify-between items-center mb-5">
          <View>
            <Text className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">
              Find Your Dream Car
            </Text>
            <Text className="text-white text-2xl font-bold tracking-tight mt-0.5">
              Hello, John Doe
            </Text>
          </View>
          <TouchableOpacity className="w-10 h-10 bg-zinc-800 rounded-full items-center justify-center border border-zinc-700">
            <Feather name="bell" size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Search Bar Container inside the header styling */}
        <View className="flex-row items-center bg-zinc-900 rounded-2xl px-4 py-3 border border-zinc-800">
          <Feather name="search" size={18} color="#A1A1AA" />
          <TextInput
            onPress={() => router.push("/(tabs)/search")}
            placeholder="Search brands, models, electric..."
            placeholderTextColor="#71717A"
            className="flex-1 ml-3 text-white font-medium text-sm"
          />
          <TouchableOpacity className="pl-2">
            <Feather name="sliders" size={18} color="#10B981" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content Area */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 24 }}
      >
        {/* Categories Section */}
        <View className="mb-6">
          <Text className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-3 px-6">
            Categories
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24 }}
          >
            {categories.map((cat, index) => (
              <TouchableOpacity
                key={cat.id}
                className={`flex-row items-center px-4 py-3 rounded-2xl mr-3 border ${
                  index === 0
                    ? "bg-black border-black"
                    : "bg-white border-zinc-100 shadow-sm"
                }`}
              >
                <Feather
                  name={cat.icon}
                  size={16}
                  color={index === 0 ? "white" : "#52525B"}
                />
                <Text
                  className={`ml-2 text-sm font-semibold ${
                    index === 0 ? "text-white" : "text-zinc-700"
                  }`}
                >
                  {cat.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Featured Section Header */}
        <View className="flex-row justify-between items-center mb-4 px-6">
          <Text className="text-sm font-bold text-zinc-400 uppercase tracking-wider">
            Available Listings
          </Text>
          <TouchableOpacity>
            <Text className="text-xs font-bold text-emerald-600">See All</Text>
          </TouchableOpacity>
        </View>

        {/* Car Cards List */}
        <View className="px-6">
          {featuredCars.map((car) => (
            <TouchableOpacity
              key={car.id}
              className="bg-white border border-zinc-100 rounded-3xl overflow-hidden shadow-sm mb-5"
              activeOpacity={0.9}
            >
              {/* Car Image Placeholder */}
              <Image
                source={{ uri: car.image }}
                className="w-full h-48 bg-zinc-200"
                resizeMode="cover"
              />

              {/* Heart/Favorite Button */}
              <TouchableOpacity className="absolute top-4 right-4 bg-white/90 w-9 h-9 rounded-full items-center justify-center shadow-md">
                <Feather name="heart" size={16} color="#EF4444" />
              </TouchableOpacity>

              {/* Details Content */}
              <View className="p-5">
                <View className="flex-row justify-between items-start mb-2">
                  <View>
                    <Text className="text-xs font-bold text-zinc-400 uppercase tracking-wide">
                      {car.brand}
                    </Text>
                    <Text className="text-lg font-bold text-zinc-900 mt-0.5">
                      {car.name}
                    </Text>
                  </View>
                  <Text className="text-lg font-extrabold text-emerald-600">
                    {car.price}
                  </Text>
                </View>

                {/* Specs Divider Line */}
                <View className="border-b border-zinc-100 my-2" />

                {/* Technical Snippets */}
                <View className="flex-row items-center justify-between mt-1">
                  <View className="flex-row items-center">
                    <Feather name="calendar" size={14} color="#71717A" />
                    <Text className="text-xs font-medium text-zinc-500 ml-1.5">
                      {car.year}
                    </Text>
                  </View>
                  <View className="flex-row items-center">
                    <Feather name="activity" size={14} color="#71717A" />
                    <Text className="text-xs font-medium text-zinc-500 ml-1.5">
                      {car.transmission}
                    </Text>
                  </View>
                  <View className="flex-row items-center">
                    <Feather name="cpu" size={14} color="#71717A" />
                    <Text className="text-xs font-medium text-zinc-500 ml-1.5">
                      {car.power}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
