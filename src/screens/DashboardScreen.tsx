import AICalculatorScreen from '@/screens/AICalculatorScreen';
import CartScreen from '@/screens/CartScreen';
import CoursesScreen from '@/screens/CoursesScreen';
import CustomizeScreen from '@/screens/CustomizeScreen';
import ProfileScreen from '@/screens/ProfileScreen';
import { useAppStore } from '@/store/useAppStore';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Battery,
  Cake,
  GraduationCap,
  Home as HomeIcon,
  LogOut,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  User as UserIcon,
  Wifi
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface DashboardScreenProps {
  onLogout: () => void;
  onNavigateDetails: (item: any) => void;
}

export default function DashboardScreen({ onLogout, onNavigateDetails }: DashboardScreenProps) {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { cartCount, addToCart } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTab, setActiveTab] = useState((params.tab as string) || 'home');
  const [isCalculatorVisible, setIsCalculatorVisible] = useState(false);

  React.useEffect(() => {
    if (params.tab) {
      setActiveTab(params.tab as string);
    }
  }, [params.tab]);

  // Animation values
  const plusScale1 = useSharedValue(1);
  const plusScale2 = useSharedValue(1);

  // Animation styles
  const plusAnimatedStyle1 = useAnimatedStyle(() => ({
    transform: [{ scale: plusScale1.value }],
  }));

  const plusAnimatedStyle2 = useAnimatedStyle(() => ({
    transform: [{ scale: plusScale2.value }],
  }));

  const handlePressIn = (scaleVal: SharedValue<number>) => {
    scaleVal.value = withSpring(0.96, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = (scaleVal: SharedValue<number>) => {
    scaleVal.value = withSpring(1, { damping: 10, stiffness: 200 });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#5c51f3" />

      {/* Dashboard Main View */}
      {activeTab === 'home' && (
        <ScrollView
          contentContainerStyle={styles.dashboardScroll}
          bounces={true}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Card */}
          <View style={styles.dashboardHeader}>
            {/* Custom Styled Mobile Status Bar */}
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

            {/* User Info Bar */}
            <View style={styles.userInfoRow}>
              <View>
                <Text style={styles.greetingText}>Good morning 👋</Text>
                <Text style={styles.cravingText}>What are you craving?</Text>
              </View>
              <Pressable onPress={onLogout} style={styles.avatarPressable}>
                <Image
                  source="https://storage.googleapis.com/banani-avatars/avatar/female/25-35/South Asian/0"
                  style={styles.userAvatar}
                  contentFit="cover"
                />
                <View style={styles.logoutBadge}>
                  <LogOut size={10} color="#ffffff" />
                </View>
              </Pressable>
            </View>

            {/* Search Bar container */}
            <View style={styles.searchContainer}>
              <View style={styles.searchWrapper}>
                <Search size={17} color="#7a798a" style={styles.searchIcon} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search cakes, pastries..."
                  placeholderTextColor="#7a798a"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
                <Pressable style={styles.filterBtn}>
                  <SlidersHorizontal size={15} color="#5c51f3" />
                </Pressable>
              </View>
            </View>
          </View>

          {/* Promo Scroll Row */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.promoScrollContainer}
            snapToInterval={292} // Card width + margin
            decelerationRate="fast"
          >
            {/* Promo Banner 1 */}
            <View style={styles.promoCard}>
              <Image
                source="https://storage.googleapis.com/banani-generated-images/generated-images/64148300-d0a1-4ec3-9a1a-23c9b083f5ac.jpg"
                style={styles.promoImage}
                contentFit="cover"
              />
              <View style={styles.promoOverlay} />
              <View style={styles.promoContent}>
                <Text style={styles.promoTitle}>20% OFF your first order!</Text>
                <Text style={styles.promoSubtitle}>Use code BAKEFIRST</Text>
              </View>
            </View>

            {/* Promo Banner 2 */}
            <View style={styles.promoCard}>
              <Image
                source="https://storage.googleapis.com/banani-generated-images/generated-images/a9c987f5-293a-4577-be94-ad4edb472ba4.jpg"
                style={styles.promoImage}
                contentFit="cover"
              />
              <View style={styles.promoOverlay} />
              <View style={styles.promoContent}>
                <Text style={styles.promoTitle}>Free delivery this weekend</Text>
                <Text style={styles.promoSubtitle}>For orders above $30</Text>
              </View>
            </View>
          </ScrollView>

          {/* Categories Pill Scroll */}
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

          {/* Section Header */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Featured Items</Text>
            <Pressable onPress={() => router.push('/products')}>
              <Text style={styles.seeAllLink}>See all</Text>
            </Pressable>
          </View>

          {/* Products Grid */}
          <View style={styles.productsGrid}>
            {/* Product Card 1 */}
            <Pressable
              style={styles.productCard}
              onPress={() =>
                onNavigateDetails({
                  title: 'Strawberry Dream Cake',
                  price: '28',
                  rating: '4.9',
                  reviewsCount: '128',
                  image: 'https://storage.googleapis.com/banani-generated-images/generated-images/0f6702f8-b737-4daf-8304-68d14358b2a8.jpg',
                  bakerName: 'Sarah Kim',
                  bakerAvatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/25-35/East Asian/2',
                  bakerTitle: 'Home Baker · 3 yrs experience',
                  description: 'Layers of light vanilla sponge, fresh strawberry compote, and whipped cream frosting. Made with organic, locally sourced ingredients.',
                  ingredients: 'Flour,Strawberries,Heavy Cream,Eggs,Butter,Vanilla Extract',
                })
              }
            >
              <View style={styles.productImageContainer}>
                <Image
                  source="https://storage.googleapis.com/banani-generated-images/generated-images/8b2d4bf0-1d94-4baf-924d-f7f22fdf5729.jpg"
                  style={styles.productImage}
                  contentFit="cover"
                />
                <View style={styles.popularBadge}>
                  <Text style={styles.popularBadgeText}>Popular</Text>
                </View>
                <AnimatedPressable
                  onPress={() => addToCart()}
                  onPressIn={() => handlePressIn(plusScale1)}
                  onPressOut={() => handlePressOut(plusScale1)}
                  style={[styles.addButton, plusAnimatedStyle1]}
                >
                  <Plus size={16} color="#ffffff" strokeWidth={3} />
                </AnimatedPressable>
              </View>
              <View style={styles.productInfo}>
                <Text style={styles.productTitle} numberOfLines={1}>Strawberry Dream Cake</Text>
                <Text style={styles.productAuthor}>By Sarah K.</Text>
                <View style={styles.priceRatingRow}>
                  <View style={styles.ratingRow}>
                    <Star size={11} color="#f97316" fill="#f97316" />
                    <Text style={styles.ratingText}>4.9</Text>
                  </View>
                  <Text style={styles.productPrice}>$28</Text>
                </View>
              </View>
            </Pressable>

            {/* Product Card 2 */}
            <Pressable
              style={styles.productCard}
              onPress={() =>
                onNavigateDetails({
                  title: 'Almond Croissants',
                  price: '6',
                  rating: '4.8',
                  reviewsCount: '94',
                  image: 'https://storage.googleapis.com/banani-generated-images/generated-images/add5f081-e581-4ce2-85ed-c1126c80a72f.jpg',
                  bakerName: 'Pierre M.',
                  bakerAvatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/25-35/South Asian/0',
                  bakerTitle: 'Artisan Pastry Chef · 8 yrs experience',
                  description: 'Flaky, golden croissants baked with rich butter and sweet almond paste, topped with sliced almonds and powdered sugar.',
                  ingredients: 'Flour,Butter,Almonds,Sugar,Yeast,Eggs',
                })
              }
            >
              <View style={styles.productImageContainer}>
                <Image
                  source="https://storage.googleapis.com/banani-generated-images/generated-images/add5f081-e581-4ce2-85ed-c1126c80a72f.jpg"
                  style={styles.productImage}
                  contentFit="cover"
                />
                <AnimatedPressable
                  onPress={() => addToCart()}
                  onPressIn={() => handlePressIn(plusScale2)}
                  onPressOut={() => handlePressOut(plusScale2)}
                  style={[styles.addButton, plusAnimatedStyle2]}
                >
                  <Plus size={16} color="#ffffff" strokeWidth={3} />
                </AnimatedPressable>
              </View>
              <View style={styles.productInfo}>
                <Text style={styles.productTitle} numberOfLines={1}>Almond Croissants</Text>
                <Text style={styles.productAuthor}>By Pierre M.</Text>
                <View style={styles.priceRatingRow}>
                  <View style={styles.ratingRow}>
                    <Star size={11} color="#f97316" fill="#f97316" />
                    <Text style={styles.ratingText}>4.8</Text>
                  </View>
                  <Text style={styles.productPrice}>$6</Text>
                </View>
              </View>
            </Pressable>
          </View>
        </ScrollView>
      )}

      {/* Courses Screen Content */}
      {activeTab === 'courses' && (
        <CoursesScreen />
      )}

      {/* Customize Screen Content */}
      {activeTab === 'customize' && (
        <CustomizeScreen />
      )}

      {/* Cart Screen Content */}
      {activeTab === 'cart' && (
        <CartScreen />
      )}

      {/* Profile Screen Content */}
      {activeTab === 'profile' && (
        <ProfileScreen onLogout={onLogout} />
      )}

      {/* Mimicked Bottom Navigation Bar */}
      <View style={styles.bottomTabBar}>
        {/* Home Tab */}
        <Pressable onPress={() => setActiveTab('home')} style={styles.tabItem}>
          <View
            style={[
              styles.tabIconContainer,
              { backgroundColor: activeTab === 'home' ? '#5c51f3' : 'transparent' },
            ]}
          >
            <HomeIcon size={18} color={activeTab === 'home' ? '#ffffff' : '#7a798a'} />
          </View>
          <Text style={[styles.tabLabel, { color: activeTab === 'home' ? '#5c51f3' : '#7a798a' }]}>
            Home
          </Text>
        </Pressable>

        {/* Courses Tab */}
        <Pressable onPress={() => setActiveTab('courses')} style={styles.tabItem}>
          <View
            style={[
              styles.tabIconContainer,
              { backgroundColor: activeTab === 'courses' ? '#5c51f3' : 'transparent' },
            ]}
          >
            <GraduationCap size={18} color={activeTab === 'courses' ? '#ffffff' : '#7a798a'} />
          </View>
          <Text style={[styles.tabLabel, { color: activeTab === 'courses' ? '#5c51f3' : '#7a798a' }]}>
            Courses
          </Text>
        </Pressable>

        {/* Customize Tab */}
        <Pressable onPress={() => setActiveTab('customize')} style={styles.tabItem}>
          <View
            style={[
              styles.tabIconContainer,
              { backgroundColor: activeTab === 'customize' ? '#5c51f3' : 'transparent' },
            ]}
          >
            <Cake size={18} color={activeTab === 'customize' ? '#ffffff' : '#7a798a'} />
          </View>
          <Text style={[styles.tabLabel, { color: activeTab === 'customize' ? '#5c51f3' : '#7a798a' }]}>
            Customize
          </Text>
        </Pressable>

        {/* Cart Tab */}
        <Pressable onPress={() => setActiveTab('cart')} style={styles.tabItem}>
          <View
            style={[
              styles.tabIconContainer,
              { backgroundColor: activeTab === 'cart' ? '#5c51f3' : 'transparent' },
            ]}
          >
            <ShoppingBag size={18} color={activeTab === 'cart' ? '#ffffff' : '#7a798a'} />

            {/* Red Badge */}
            {cartCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
            )}
          </View>
          <Text style={[styles.tabLabel, { color: activeTab === 'cart' ? '#5c51f3' : '#7a798a' }]}>
            Cart
          </Text>
        </Pressable>

        {/* Profile Tab */}
        <Pressable onPress={() => setActiveTab('profile')} style={styles.tabItem}>
          <View
            style={[
              styles.tabIconContainer,
              { backgroundColor: activeTab === 'profile' ? '#5c51f3' : 'transparent' },
            ]}
          >
            <UserIcon size={18} color={activeTab === 'profile' ? '#ffffff' : '#7a798a'} />
          </View>
          <Text style={[styles.tabLabel, { color: activeTab === 'profile' ? '#5c51f3' : '#7a798a' }]}>
            Profile
          </Text>
        </Pressable>
      </View>

      {/* Floating Action AI Button */}
      <Pressable
        onPress={() => setIsCalculatorVisible(true)}
        style={styles.floatingAiButton}
      >
        <Sparkles size={24} color="#ffffff" fill="#ffffff" />
      </Pressable>

      {/* AI Ingredient Calculator Modal */}
      <Modal
        visible={isCalculatorVisible}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={() => setIsCalculatorVisible(false)}
      >
        <AICalculatorScreen onClose={() => setIsCalculatorVisible(false)} />
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f3ff',
  },
  dashboardScroll: {
    flexGrow: 1,
    paddingBottom: 84, // extra padding for bottom navigation
    width: '100%',
  },
  dashboardHeader: {
    backgroundColor: '#5c51f3',
    paddingBottom: 24,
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
  userInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  greetingText: {
    fontSize: 14,
    color: '#eeeeff',
    fontFamily: 'DM Sans',
  },
  cravingText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'DM Sans',
    marginTop: 2,
  },
  avatarPressable: {
    position: 'relative',
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  logoutBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#f97316',
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#ffffff',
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
    height: 48,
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
  filterBtn: {
    width: 32,
    height: 32,
    backgroundColor: '#eeeeff',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  promoScrollContainer: {
    paddingHorizontal: 24,
    marginBottom: 20,
    gap: 12,
  },
  promoCard: {
    width: 280,
    height: 110,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    marginRight: 12,
  },
  promoImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  promoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#5c51f3',
    opacity: 0.6,
  },
  promoContent: {
    position: 'absolute',
    inset: 0,
    padding: 16,
    justifyContent: 'center',
  },
  promoTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  promoSubtitle: {
    color: '#eeeeff',
    fontSize: 12,
    marginTop: 4,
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
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  seeAllLink: {
    fontSize: 13,
    color: '#5c51f3',
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    gap: 12,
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
  comingSoonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 76,
  },
  comingSoonText: {
    fontSize: 16,
    color: '#7a798a',
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  floatingAiButton: {
    position: 'absolute',
    bottom: 96,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#5c51f3',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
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
