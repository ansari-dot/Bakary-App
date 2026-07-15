import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  Bookmark,
  BadgeCheck,
  Star,
  Minus,
  Plus,
  ShoppingBag,
  Wifi,
  Battery,
  Home as HomeIcon,
  GraduationCap,
  Cake,
  User as UserIcon,
} from 'lucide-react-native';
import { usePremiumTheme } from '@/hooks/usePremiumTheme';
import { useAppStore } from '@/store/useAppStore';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  SharedValue,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function ProductDetailsScreen() {
  const { colors, spacing, borderRadius } = usePremiumTheme();
  const router = useRouter();
  const { logout, cartCount, addToCart, savedItems, toggleSaveItem } = useAppStore();
  
  // Retrieve routing search params
  const params = useLocalSearchParams();
  const title = (params.title as string) || 'Strawberry Dream Cake';
  const price = Number(params.price as string) || 28;
  const originalPrice = price + 7; // Mock original price for discount
  const rating = (params.rating as string) || '4.9';
  const reviewsCount = (params.reviewsCount as string) || '128';
  const image = (params.image as string) || 'https://storage.googleapis.com/banani-generated-images/generated-images/0f6702f8-b737-4daf-8304-68d14358b2a8.jpg';
  
  const bakerName = (params.bakerName as string) || 'Sarah Kim';
  const bakerAvatar = (params.bakerAvatar as string) || 'https://storage.googleapis.com/banani-avatars/avatar/female/25-35/East Asian/2';
  const bakerTitle = (params.bakerTitle as string) || 'Home Baker · 3 yrs experience';

  const description = (params.description as string) || 'Layers of light vanilla sponge, fresh strawberry compote, and whipped cream frosting. Made with organic, locally sourced ingredients.';
  const ingredientsRaw = (params.ingredients as string) || 'Flour,Strawberries,Heavy Cream,Eggs,Butter,Vanilla Extract';
  const ingredients = ingredientsRaw.split(',');

  // Stateful UI elements
  const [quantity, setQuantity] = useState(1);
  const [isFollowing, setIsFollowing] = useState(false);
  const isSaved = savedItems.includes(title);

  // Micro-animations for buttons
  const backScale = useSharedValue(1);
  const bookmarkScale = useSharedValue(1);
  const plusScale = useSharedValue(1);
  const minusScale = useSharedValue(1);
  const cartScale = useSharedValue(1);

  const backAnimatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: backScale.value }] }));
  const bookmarkAnimatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: bookmarkScale.value }] }));
  const plusAnimatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: plusScale.value }] }));
  const minusAnimatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: minusScale.value }] }));
  const cartAnimatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: cartScale.value }] }));

  const handlePressIn = (scaleVal: SharedValue<number>) => {
    scaleVal.value = withSpring(0.94, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = (scaleVal: SharedValue<number>) => {
    scaleVal.value = withSpring(1, { damping: 10, stiffness: 200 });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        bounces={true}
        showsVerticalScrollIndicator={false}
      >
        {/* Banner Header Image */}
        <View style={styles.bannerContainer}>
          <Image
            source={image}
            style={styles.bannerImage}
            contentFit="cover"
          />

          {/* Mimicked Status Bar */}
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

          {/* Overlay Navigation Buttons */}
          <View style={styles.navigationRow}>
            <AnimatedPressable
              onPress={() => router.back()}
              onPressIn={() => handlePressIn(backScale)}
              onPressOut={() => handlePressOut(backScale)}
              style={[styles.navBtn, backAnimatedStyle]}
            >
              <ArrowLeft size={20} color="#1c1b24" />
            </AnimatedPressable>

            <AnimatedPressable
              onPress={() => toggleSaveItem(title)}
              onPressIn={() => handlePressIn(bookmarkScale)}
              onPressOut={() => handlePressOut(bookmarkScale)}
              style={[styles.navBtn, bookmarkAnimatedStyle]}
            >
              <Bookmark size={20} color={isSaved ? '#5c51f3' : '#7a798a'} fill={isSaved ? '#5c51f3' : 'transparent'} />
            </AnimatedPressable>
          </View>

          {/* Discount Overlay Badge */}
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>20% OFF</Text>
          </View>
        </View>

        {/* Content Sheet */}
        <View style={styles.contentSheet}>
          
          {/* Title & Price Header */}
          <View style={styles.titlePriceRow}>
            <View style={styles.titleCol}>
              <View style={styles.verifiedBadgeRow}>
                <View style={styles.verifiedBadge}>
                  <BadgeCheck size={11} color="#ffffff" strokeWidth={2.5} />
                  <Text style={styles.verifiedText}>Verified Baker</Text>
                </View>
              </View>
              <Text style={styles.productTitle}>{title}</Text>
            </View>
            <View style={styles.priceCol}>
              <Text style={styles.productPrice}>${price}</Text>
              <Text style={styles.originalPrice}>${originalPrice}</Text>
            </View>
          </View>

          {/* Rating Section */}
          <View style={styles.ratingContainer}>
            <View style={styles.ratingRow}>
              {[1, 2, 3, 4].map((i) => (
                <Star key={i} size={13} color="#f97316" fill="#f97316" />
              ))}
              <Star size={13} color="#e2e0ff" fill="transparent" />
              <Text style={styles.ratingScore}>{rating}</Text>
              <Text style={styles.reviewsCount}>({reviewsCount})</Text>
            </View>
          </View>

          {/* Baker Profile Card */}
          <View style={styles.bakerCard}>
            <Image
              source={bakerAvatar}
              style={styles.bakerAvatar}
              contentFit="cover"
            />
            <View style={styles.bakerInfo}>
              <Text style={styles.bakerName}>{bakerName}</Text>
              <Text style={styles.bakerTitle}>{bakerTitle}</Text>
            </View>
            <Pressable
              onPress={() => setIsFollowing(!isFollowing)}
              style={[
                styles.followBtn,
                { backgroundColor: isFollowing ? '#eeeeff' : '#5c51f3' }
              ]}
            >
              <Text style={[styles.followBtnText, { color: isFollowing ? '#5c51f3' : '#ffffff' }]}>
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </Pressable>
          </View>

          {/* Description */}
          <Text style={styles.descriptionText}>{description}</Text>

          {/* Ingredients Section */}
          <Text style={styles.sectionTitle}>Ingredients</Text>
          <View style={styles.ingredientsRow}>
            {ingredients.map((ing, idx) => (
              <View key={idx} style={styles.ingredientPill}>
                <Text style={styles.ingredientText}>{ing.trim()}</Text>
              </View>
            ))}
          </View>

          {/* Quantity Selector */}
          <View style={styles.quantityRow}>
            <Text style={styles.quantityLabel}>Quantity</Text>
            <View style={styles.quantitySelectorContainer}>
              <AnimatedPressable
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                onPressIn={() => handlePressIn(minusScale)}
                onPressOut={() => handlePressOut(minusScale)}
                style={[styles.quantityBtn, { borderColor: '#e2e0ff', borderWidth: 1 }, minusAnimatedStyle]}
              >
                <Minus size={14} color="#1c1b24" strokeWidth={3} />
              </AnimatedPressable>
              
              <Text style={styles.quantityValue}>{quantity}</Text>

              <AnimatedPressable
                onPress={() => setQuantity(quantity + 1)}
                onPressIn={() => handlePressIn(plusScale)}
                onPressOut={() => handlePressOut(plusScale)}
                style={[styles.quantityBtn, { backgroundColor: '#5c51f3' }, plusAnimatedStyle]}
              >
                <Plus size={14} color="#ffffff" strokeWidth={3} />
              </AnimatedPressable>
            </View>
          </View>

          {/* Add to Cart Footer Button */}
          <AnimatedPressable
            onPress={() => {
              addToCart(quantity);
              router.back();
            }}
            onPressIn={() => handlePressIn(cartScale)}
            onPressOut={() => handlePressOut(cartScale)}
            style={[styles.cartBtn, cartAnimatedStyle]}
          >
            <ShoppingBag size={18} color="#ffffff" style={styles.cartIcon} />
            <Text style={styles.cartBtnText}>Add to Cart</Text>
          </AnimatedPressable>
        </View>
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
  },
  scrollContainer: {
    flexGrow: 1,
    width: '100%',
    paddingBottom: 84, // extra padding for bottom navigation
  },
  bannerContainer: {
    height: 300,
    position: 'relative',
    backgroundColor: '#e2e0ff',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  statusBarMimic: {
    position: 'absolute',
    top: Platform.OS === 'android' ? 24 : 12,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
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
  navigationRow: {
    position: 'absolute',
    top: Platform.OS === 'android' ? 56 : 48,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navBtn: {
    width: 40,
    height: 40,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.95,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
      web: {
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      },
    }),
  },
  discountBadge: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    backgroundColor: '#f97316',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  discountText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  contentSheet: {
    flex: 1,
    backgroundColor: '#f4f3ff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -16,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },
  titlePriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  titleCol: {
    flex: 1,
    marginRight: 12,
  },
  verifiedBadgeRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#28a745',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 4,
  },
  verifiedText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  productTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
    lineHeight: 24,
  },
  priceCol: {
    alignItems: 'flex-end',
  },
  productPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: '#5c51f3',
    fontFamily: 'DM Sans',
  },
  originalPrice: {
    fontSize: 12,
    color: '#7a798a',
    textDecorationLine: 'line-through',
    marginTop: 2,
    fontFamily: 'DM Sans',
  },
  ratingContainer: {
    marginBottom: 16,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingScore: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1c1b24',
    marginLeft: 4,
    fontFamily: 'DM Sans',
  },
  reviewsCount: {
    fontSize: 13,
    color: '#7a798a',
    fontFamily: 'DM Sans',
  },
  bakerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eeeeff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  bakerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  bakerInfo: {
    flex: 1,
  },
  bakerName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  bakerTitle: {
    fontSize: 11,
    color: '#7a798a',
    fontFamily: 'DM Sans',
    marginTop: 1,
  },
  followBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  followBtnText: {
    fontSize: 11,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  descriptionText: {
    fontSize: 13,
    color: '#7a798a',
    lineHeight: 18,
    marginBottom: 20,
    fontFamily: 'DM Sans',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1c1b24',
    marginBottom: 10,
    fontFamily: 'DM Sans',
  },
  ingredientsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  ingredientPill: {
    backgroundColor: '#eeeeff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  ingredientText: {
    color: '#5c51f3',
    fontSize: 11,
    fontWeight: '500',
    fontFamily: 'DM Sans',
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
  },
  quantityLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  quantitySelectorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eeeeff',
    borderRadius: 12,
    padding: 6,
  },
  quantityBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1c1b24',
    width: 24,
    textAlign: 'center',
    fontFamily: 'DM Sans',
  },
  cartBtn: {
    flexDirection: 'row',
    backgroundColor: '#5c51f3',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  cartIcon: {
    marginRight: 4,
  },
  cartBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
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
