import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import {
  Wifi,
  Battery,
  ArrowLeft,
  Search,
  Plus,
  Star,
  Home as HomeIcon,
  GraduationCap,
  Cake,
  User as UserIcon,
  ShoppingBag,
} from 'lucide-react-native';
import { useAppStore } from '@/store/useAppStore';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  SharedValue,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const ALL_PRODUCTS = [
  {
    title: 'Strawberry Dream Cake',
    price: '28',
    rating: '4.9',
    reviewsCount: '128',
    image: 'https://storage.googleapis.com/banani-generated-images/generated-images/8b2d4bf0-1d94-4baf-924d-f7f22fdf5729.jpg',
    category: 'Cakes',
    bakerName: 'Sarah Kim',
    bakerAvatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/25-35/East Asian/2',
    bakerTitle: 'Home Baker · 3 yrs experience',
    description: 'Layers of light vanilla sponge, fresh strawberry compote, and whipped cream frosting. Made with organic, locally sourced ingredients.',
    ingredients: 'Flour,Strawberries,Heavy Cream,Eggs,Butter,Vanilla Extract',
  },
  {
    title: 'Almond Croissants',
    price: '6',
    rating: '4.8',
    reviewsCount: '94',
    image: 'https://storage.googleapis.com/banani-generated-images/generated-images/add5f081-e581-4ce2-85ed-c1126c80a72f.jpg',
    category: 'Pastries',
    bakerName: 'Pierre M.',
    bakerAvatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/25-35/South Asian/0',
    bakerTitle: 'Artisan Pastry Chef · 8 yrs experience',
    description: 'Flaky, golden croissants baked with rich butter and sweet almond paste, topped with sliced almonds and powdered sugar.',
    ingredients: 'Flour,Butter,Almonds,Sugar,Yeast,Eggs',
  },
  {
    title: 'Chocolate Fudge Gateau',
    price: '32',
    rating: '4.9',
    reviewsCount: '154',
    image: 'https://storage.googleapis.com/banani-generated-images/generated-images/0f6702f8-b737-4daf-8304-68d14358b2a8.jpg',
    category: 'Cakes',
    bakerName: 'Sarah Kim',
    bakerAvatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/25-35/East Asian/2',
    bakerTitle: 'Home Baker · 3 yrs experience',
    description: 'Rich Belgian chocolate sponge cake with dark chocolate ganache glaze and chocolate curls. Exceptionally moist and chocolatey.',
    ingredients: 'Flour,Cocoa Powder,Butter,Eggs,Dark Chocolate,Sugar,Cream',
  },
  {
    title: 'Red Velvet Cupcakes',
    price: '16',
    rating: '4.7',
    reviewsCount: '82',
    image: 'https://storage.googleapis.com/banani-generated-images/generated-images/64148300-d0a1-4ec3-9a1a-23c9b083f5ac.jpg',
    category: 'Pastries',
    bakerName: 'Chef Remy',
    bakerAvatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/25-35/South Asian/0',
    bakerTitle: 'Professional Pastry Chef · 5 yrs experience',
    description: 'Soft, moist red velvet cupcakes topped with a rich cream cheese frosting swirls. Sold in a box of 4.',
    ingredients: 'Flour,Buttermilk,Cocoa,Vinegar,Butter,Cream Cheese,Sugar',
  },
  {
    title: 'Lavender Honey Macarons',
    price: '12',
    rating: '4.7',
    reviewsCount: '110',
    image: 'https://storage.googleapis.com/banani-generated-images/generated-images/64148300-d0a1-4ec3-9a1a-23c9b083f5ac.jpg',
    category: 'Cookies',
    bakerName: 'Sarah Kim',
    bakerAvatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/25-35/East Asian/2',
    bakerTitle: 'Home Baker · 3 yrs experience',
    description: 'Delicate lavender-scented shells filled with a sweet organic honey buttercream. Beautiful and aromatic.',
    ingredients: 'Almond Flour,Powdered Sugar,Egg Whites,Honey,Lavender Extract',
  },
  {
    title: 'Keto Almond Cookies',
    price: '12',
    rating: '4.9',
    reviewsCount: '64',
    image: 'https://storage.googleapis.com/banani-generated-images/generated-images/8b2d4bf0-1d94-4baf-924d-f7f22fdf5729.jpg',
    category: 'Keto',
    bakerName: 'Chef Remy',
    bakerAvatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/25-35/South Asian/0',
    bakerTitle: 'Professional Pastry Chef · 5 yrs experience',
    description: 'Gluten-free, sugar-free crunchy almond cookies sweetened with erythritol. Perfect healthy snack.',
    ingredients: 'Almond Flour,Erythritol,Butter,Vanilla Extract,Egg Whites',
  },
];

export default function ProductsScreen() {
  const router = useRouter();
  const { logout, cartCount, addToCart } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Animation values for add buttons
  const scales = ALL_PRODUCTS.map(() => useSharedValue(1));

  const handlePressIn = (scaleVal: SharedValue<number>) => {
    scaleVal.value = withSpring(0.92, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = (scaleVal: SharedValue<number>) => {
    scaleVal.value = withSpring(1, { damping: 10, stiffness: 200 });
  };

  const navigateToDetails = (item: any) => {
    router.push({
      pathname: '/details',
      params: item,
    });
  };

  // Filter products
  const filteredProducts = ALL_PRODUCTS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.bakerName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#5c51f3" />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        bounces={true}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          {/* Custom Styled Status Bar */}
          <View style={styles.statusBarMimic}>
            <Text style={styles.statusBarTime}>9:41</Text>
            <View style={styles.statusBarIcons}>
              <View style={styles.signalIcon}>
                <View style={[styles.signalBar, { height: 3 }]} />
                <View style={[styles.signalBar, { height: 5 }]} />
                <View style={[styles.signalBar, { height: 7 }]} />
                <View style={[styles.signalBar, { height: 9 }]} />
                <View style={[styles.signalBar, { height: 11 }]} />
              </View>
              <Wifi size={13} color="#ffffff" style={styles.iconMargin} />
              <Battery size={15} color="#ffffff" />
            </View>
          </View>

          {/* Title Row */}
          <View style={styles.titleRow}>
            <Pressable onPress={() => router.back()} style={styles.headerIconCircle} hitSlop={12}>
              <ArrowLeft size={18} color="#ffffff" />
            </Pressable>
            <Text style={styles.headerTitle}>All Products</Text>
            <View style={{ width: 32 }} />
          </View>

          {/* Search Input wrapper */}
          <View style={styles.searchContainer}>
            <View style={styles.searchWrapper}>
              <Search size={17} color="#7a798a" style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search products, bakers..."
                placeholderTextColor="#7a798a"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
          </View>
        </View>

        {/* Categories Horizontal Scroll */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {['All', 'Cakes', 'Pastries', 'Keto', 'Cookies', 'Bread'].map((category) => {
            const isActive = activeCategory === category;
            return (
              <Pressable
                key={category}
                onPress={() => setActiveCategory(category)}
                style={[
                  styles.categoryPill,
                  {
                    backgroundColor: isActive ? '#5c51f3' : '#ffffff',
                    borderColor: isActive ? '#5c51f3' : '#e2e0ff',
                    borderWidth: 1,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    { color: isActive ? '#ffffff' : '#7a798a' },
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Products Catalog Grid */}
        <View style={styles.productsGrid}>
          {filteredProducts.map((item, index) => {
            const animatedStyle = useAnimatedStyle(() => ({
              transform: [{ scale: scales[index].value }],
            }));
            
            return (
              <Pressable
                key={index}
                style={styles.productCard}
                onPress={() => navigateToDetails(item)}
              >
                <View style={styles.productImageContainer}>
                  <Image
                    source={item.image}
                    style={styles.productImage}
                    contentFit="cover"
                  />
                  {parseFloat(item.rating) >= 4.9 && (
                    <View style={styles.popularBadge}>
                      <Text style={styles.popularBadgeText}>Popular</Text>
                    </View>
                  )}
                  <AnimatedPressable
                    onPress={() => addToCart()}
                    onPressIn={() => handlePressIn(scales[index])}
                    onPressOut={() => handlePressOut(scales[index])}
                    style={[styles.addButton, animatedStyle]}
                  >
                    <Plus size={16} color="#ffffff" strokeWidth={3} />
                  </AnimatedPressable>
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.productAuthor}>By {item.bakerName}</Text>
                  <View style={styles.priceRatingRow}>
                    <View style={styles.ratingRow}>
                      <Star size={11} color="#f97316" fill="#f97316" />
                      <Text style={styles.ratingText}>{item.rating}</Text>
                    </View>
                    <Text style={styles.productPrice}>${item.price}</Text>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>

        {filteredProducts.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No products found matching filters.</Text>
          </View>
        )}
      </ScrollView>

      {/* Mimicked Bottom Navigation Bar */}
      <View style={styles.bottomTabBar}>
        {/* Home Tab */}
        <Pressable onPress={() => router.push('/?tab=home')} style={styles.tabItem}>
          <View
            style={[
              styles.tabIconContainer,
              { backgroundColor: '#5c51f3' },
            ]}
          >
            <HomeIcon size={18} color="#ffffff" />
          </View>
          <Text style={[styles.tabLabel, { color: '#5c51f3' }]}>
            Home
          </Text>
        </Pressable>

        {/* Courses Tab */}
        <Pressable onPress={() => router.push('/?tab=courses')} style={styles.tabItem}>
          <View style={styles.tabIconContainer}>
            <GraduationCap size={18} color="#7a798a" />
          </View>
          <Text style={[styles.tabLabel, { color: '#7a798a' }]}>
            Courses
          </Text>
        </Pressable>

        {/* Customize Tab */}
        <Pressable onPress={() => router.push('/?tab=customize')} style={styles.tabItem}>
          <View style={styles.tabIconContainer}>
            <Cake size={18} color="#7a798a" />
          </View>
          <Text style={[styles.tabLabel, { color: '#7a798a' }]}>
            Customize
          </Text>
        </Pressable>

        {/* Cart Tab */}
        <Pressable onPress={() => router.push('/?tab=cart')} style={styles.tabItem}>
          <View style={styles.tabIconContainer}>
            <ShoppingBag size={18} color="#7a798a" />
            
            {/* Red Badge */}
            {cartCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
            )}
          </View>
          <Text style={[styles.tabLabel, { color: '#7a798a' }]}>
            Cart
          </Text>
        </Pressable>

        {/* Profile Tab */}
        <Pressable onPress={() => router.push('/?tab=profile')} style={styles.tabItem}>
          <View style={styles.tabIconContainer}>
            <UserIcon size={18} color="#7a798a" />
          </View>
          <Text style={[styles.tabLabel, { color: '#7a798a' }]}>
            Profile
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8ff',
  },
  scrollContainer: {
    flexGrow: 1,
    width: '100%',
    paddingBottom: 84, // extra padding for bottom navigation
  },
  header: {
    backgroundColor: '#5c51f3',
    paddingBottom: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 20,
  },
  statusBarMimic: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 12,
    marginBottom: 16,
  },
  statusBarTime: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  statusBarIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconMargin: {
    marginRight: 4,
    marginLeft: 4,
  },
  signalIcon: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: 14,
    height: 14,
    justifyContent: 'space-between',
  },
  signalBar: {
    width: 2,
    backgroundColor: '#ffffff',
    borderRadius: 0.5,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'DM Sans',
  },
  headerIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    paddingHorizontal: 24,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 44,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  categoriesContainer: {
    paddingHorizontal: 24,
    marginBottom: 20,
    gap: 8,
    alignItems: 'center',
  },
  categoryPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    gap: 12,
    paddingBottom: 24,
  },
  productCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    width: '48%',
    padding: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e0ff',
  },
  productImageContainer: {
    width: '100%',
    height: 110,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 8,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  popularBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#f97316',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  popularBadgeText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  addButton: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    backgroundColor: '#5c51f3',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productInfo: {
    paddingHorizontal: 4,
  },
  productTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
    marginBottom: 2,
  },
  productAuthor: {
    fontSize: 11,
    color: '#7a798a',
    fontFamily: 'DM Sans',
    marginBottom: 6,
  },
  priceRatingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#5c51f3',
    fontFamily: 'DM Sans',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyText: {
    fontSize: 14,
    color: '#7a798a',
    fontFamily: 'DM Sans',
  },
  bottomTabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 76,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e0ff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 6,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    fontFamily: 'DM Sans',
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#ef4444',
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
});
