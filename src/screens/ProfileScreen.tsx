import { useAppStore } from '@/store/useAppStore';
import { Image } from 'expo-image';
import {
  ArrowLeft,
  Battery,
  Bookmark,
  CheckCircle,
  ChevronRight,
  CreditCard,
  HelpCircle,
  LogOut,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  Settings,
  Shield,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  Wifi
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

interface ProfileScreenProps {
  onLogout: () => void;
}

const ALL_CATALOG_PRODUCTS = [
  {
    title: 'Strawberry Dream Cake',
    price: '28',
    image: 'https://storage.googleapis.com/banani-generated-images/generated-images/8b2d4bf0-1d94-4baf-924d-f7f22fdf5729.jpg',
    category: 'Cakes',
    bakerName: 'Sarah Kim',
  },
  {
    title: 'Almond Croissants',
    price: '6',
    image: 'https://storage.googleapis.com/banani-generated-images/generated-images/add5f081-e581-4ce2-85ed-c1126c80a72f.jpg',
    category: 'Pastries',
    bakerName: 'Pierre M.',
  },
  {
    title: 'Chocolate Fudge Gateau',
    price: '32',
    image: 'https://storage.googleapis.com/banani-generated-images/generated-images/0f6702f8-b737-4daf-8304-68d14358b2a8.jpg',
    category: 'Cakes',
    bakerName: 'Sarah Kim',
  },
  {
    title: 'Red Velvet Cupcakes',
    price: '16',
    image: 'https://storage.googleapis.com/banani-generated-images/generated-images/64148300-d0a1-4ec3-9a1a-23c9b083f5ac.jpg',
    category: 'Pastries',
    bakerName: 'Chef Remy',
  },
  {
    title: 'Lavender Honey Macarons',
    price: '12',
    image: 'https://storage.googleapis.com/banani-generated-images/generated-images/64148300-d0a1-4ec3-9a1a-23c9b083f5ac.jpg',
    category: 'Cookies',
    bakerName: 'Sarah Kim',
  },
  {
    title: 'Keto Almond Cookies',
    price: '12',
    image: 'https://storage.googleapis.com/banani-generated-images/generated-images/8b2d4bf0-1d94-4baf-924d-f7f22fdf5729.jpg',
    category: 'Keto',
    bakerName: 'Chef Remy',
  },
];

export default function ProfileScreen({ onLogout }: ProfileScreenProps) {
  const { user, savedItems, toggleSaveItem } = useAppStore();
  const [activeSubScreen, setActiveSubScreen] = useState<string | null>(null);

  // States for preference toggles
  const [sweetness, setSweetness] = useState('Standard');
  const [dietary, setDietary] = useState<string[]>(['Nut-Free']);
  const [notifications, setNotifications] = useState({ push: true, email: false, biometric: true });

  const userName = user?.name || 'Adil Ansari';
  const userEmail = user?.email || 'adil@example.com';
  const userAvatar = user?.avatarUrl || 'https://storage.googleapis.com/banani-avatars/avatar/female/25-35/South Asian/0';

  const menuItems = [
    {
      icon: <ShoppingBag size={18} color="#5c51f3" />,
      label: 'My Orders',
      subtitle: 'Track and manage your pastry orders',
    },
    {
      icon: <Bookmark size={18} color="#5c51f3" fill="#5c51f3" />,
      label: 'Saved Items',
      subtitle: 'View your bookmarked pastries and cakes',
    },
    {
      icon: <Sparkles size={18} color="#5c51f3" />,
      label: 'Baking Preferences',
      subtitle: 'Flavors, allergies, dietary constraints',
    },
    {
      icon: <CreditCard size={18} color="#5c51f3" />,
      label: 'Payment Methods',
      subtitle: 'Visa, MasterCard, Apple Pay',
    },
    {
      icon: <MapPin size={18} color="#5c51f3" />,
      label: 'Saved Addresses',
      subtitle: 'Home, office and event delivery sites',
    },
    {
      icon: <Settings size={18} color="#5c51f3" />,
      label: 'Settings & Security',
      subtitle: 'Passwords, notifications, notifications',
    },
    {
      icon: <HelpCircle size={18} color="#5c51f3" />,
      label: 'Help Center & Support',
      subtitle: 'FAQs, contact chat, baker policies',
    },
  ];

  const toggleDietary = (item: string) => {
    if (dietary.includes(item)) {
      setDietary(dietary.filter((d) => d !== item));
    } else {
      setDietary([...dietary, item]);
    }
  };

  const renderSubScreenContent = () => {
    switch (activeSubScreen) {
      case 'My Orders':
        return (
          <View style={styles.subContent}>
            <View style={styles.orderCardActive}>
              <View style={styles.orderHeader}>
                <Text style={[styles.orderId, { color: '#ffffff' }]}>Order #1204</Text>
                <View style={styles.statusBadgeActive}>
                  <Truck size={10} color="#ffffff" style={{ marginRight: 4 }} />
                  <Text style={styles.statusTextActive}>In Transit</Text>
                </View>
              </View>
              <Text style={[styles.orderItemName, { color: '#ffffff' }]}>Strawberry Dream Cake (8", 2 Tiers)</Text>
              <Text style={[styles.orderDate, { color: '#e2e0ff' }]}>Scheduled Delivery: Today, 4:00 PM</Text>
              <View style={[styles.orderPriceRow, { borderTopColor: 'rgba(255,255,255,0.2)' }]}>
                <Text style={[styles.orderPriceLabel, { color: '#e2e0ff' }]}>Total Price</Text>
                <Text style={[styles.orderPriceValue, { color: '#ffffff' }]}>$68.00</Text>
              </View>
            </View>

            <Text style={styles.subSectionTitle}>Order History</Text>

            <View style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <Text style={styles.orderId}>Order #1182</Text>
                <View style={styles.statusBadge}>
                  <CheckCircle size={10} color="#28a745" style={{ marginRight: 4 }} />
                  <Text style={styles.statusText}>Delivered</Text>
                </View>
              </View>
              <Text style={styles.orderItemName}>Almond Croissants (3 pieces)</Text>
              <Text style={styles.orderDate}>Delivered: July 12, 2026</Text>
              <View style={styles.orderPriceRow}>
                <Text style={styles.orderPriceLabel}>Total Price</Text>
                <Text style={styles.orderPriceValue}>$18.00</Text>
              </View>
            </View>

            <View style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <Text style={styles.orderId}>Order #1105</Text>
                <View style={styles.statusBadge}>
                  <CheckCircle size={10} color="#28a745" style={{ marginRight: 4 }} />
                  <Text style={styles.statusText}>Delivered</Text>
                </View>
              </View>
              <Text style={styles.orderItemName}>Chocolate Fudge Gateau (10")</Text>
              <Text style={styles.orderDate}>Delivered: June 28, 2026</Text>
              <View style={styles.orderPriceRow}>
                <Text style={styles.orderPriceLabel}>Total Price</Text>
                <Text style={styles.orderPriceValue}>$32.00</Text>
              </View>
            </View>
          </View>
        );

      case 'Saved Items':
        const savedProductsList = ALL_CATALOG_PRODUCTS.filter(p => savedItems.includes(p.title));
        return (
          <View style={styles.subContent}>
            {savedProductsList.map((item, idx) => (
              <View key={idx} style={styles.cartCard}>
                <Image source={item.image} style={styles.cardImage} contentFit="cover" />
                <View style={styles.cardInfo}>
                  <Text style={styles.itemTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.itemAuthor}>By {item.bakerName}</Text>
                  <Text style={styles.itemPrice}>${item.price}</Text>

                  <View style={styles.controlsRow}>
                    <Pressable
                      onPress={() => toggleSaveItem(item.title)}
                      style={[styles.addNewBtn, { flex: 1, backgroundColor: '#fff1f1', height: 36, marginTop: 10 }]}
                    >
                      <Trash2 size={14} color="#ef4444" style={{ marginRight: 6 }} />
                      <Text style={{ color: '#ef4444', fontSize: 12, fontWeight: '700', fontFamily: 'DM Sans' }}>
                        Remove
                      </Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            ))}

            {savedProductsList.length === 0 && (
              <View style={styles.emptyCartContainer}>
                <Bookmark size={48} color="#7a798a" style={styles.emptyIcon} />
                <Text style={styles.emptyCartTitle}>No saved items yet</Text>
                <Text style={styles.emptyCartSubtitle}>
                  Explore products and tap bookmark to add them to your wishlist!
                </Text>
              </View>
            )}
          </View>
        );

      case 'Baking Preferences':
        return (
          <View style={styles.subContent}>
            <Text style={styles.subSectionTitle}>Sweetness Preference</Text>
            <View style={styles.sweetnessContainer}>
              {['Low Sugar', 'Standard', 'Extra Sweet'].map((level) => {
                const isActive = sweetness === level;
                return (
                  <Pressable
                    key={level}
                    onPress={() => setSweetness(level)}
                    style={[
                      styles.preferencePill,
                      { backgroundColor: isActive ? '#5c51f3' : '#ffffff', borderColor: isActive ? '#5c51f3' : '#e2e0ff' },
                    ]}
                  >
                    <Text style={{ color: isActive ? '#ffffff' : '#7a798a', fontSize: 13, fontWeight: '600' }}>
                      {level}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.subSectionTitle}>Allergies & Dietary Constraints</Text>
            <View style={styles.dietaryList}>
              {['Gluten-Free', 'Nut-Free', 'Keto', 'Vegan', 'Egg-Free', 'Dairy-Free'].map((item) => {
                const isSelected = dietary.includes(item);
                return (
                  <Pressable
                    key={item}
                    onPress={() => toggleDietary(item)}
                    style={[
                      styles.dietaryCheckboxCard,
                      { borderColor: isSelected ? '#5c51f3' : '#e2e0ff', backgroundColor: isSelected ? '#fafaff' : '#ffffff' },
                    ]}
                  >
                    <Text style={styles.dietaryLabel}>{item}</Text>
                    <View style={[styles.checkboxOutline, { backgroundColor: isSelected ? '#5c51f3' : '#ffffff', borderColor: isSelected ? '#5c51f3' : '#e2e0ff' }]}>
                      {isSelected && <Text style={{ color: '#ffffff', fontSize: 10, fontWeight: '700' }}>✓</Text>}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>
        );

      case 'Payment Methods':
        return (
          <View style={styles.subContent}>
            <View style={[styles.paymentCard, { backgroundColor: '#1e1b4b' }]}>
              <View style={styles.paymentCardHeader}>
                <Text style={styles.cardBrand}>VISA</Text>
                <Text style={styles.cardType}>Primary</Text>
              </View>
              <Text style={styles.cardNumber}>•••• •••• •••• 4242</Text>
              <View style={styles.paymentCardFooter}>
                <Text style={styles.cardHolderName}>{userName.toUpperCase()}</Text>
                <Text style={styles.cardExpiry}>12/29</Text>
              </View>
            </View>

            <View style={[styles.paymentCard, { backgroundColor: '#475569' }]}>
              <View style={styles.paymentCardHeader}>
                <Text style={styles.cardBrand}>MASTERCARD</Text>
                <Text style={styles.cardType}>Secondary</Text>
              </View>
              <Text style={styles.cardNumber}>•••• •••• •••• 9876</Text>
              <View style={styles.paymentCardFooter}>
                <Text style={styles.cardHolderName}>{userName.toUpperCase()}</Text>
                <Text style={styles.cardExpiry}>06/28</Text>
              </View>
            </View>

            <Pressable style={styles.addNewBtn}>
              <Plus size={16} color="#5c51f3" style={{ marginRight: 6 }} />
              <Text style={styles.addNewText}>Add Payment Method</Text>
            </Pressable>
          </View>
        );

      case 'Saved Addresses':
        return (
          <View style={styles.subContent}>
            <View style={styles.addressCard}>
              <View style={styles.addressHeader}>
                <Text style={styles.addressTitle}>Home Address</Text>
                <Text style={styles.addressPrimaryLabel}>Primary</Text>
              </View>
              <Text style={styles.addressText}>123 Baker Street, Marylebone</Text>
              <Text style={styles.addressText}>London, W1U 6GB, United Kingdom</Text>
            </View>

            <View style={styles.addressCard}>
              <View style={styles.addressHeader}>
                <Text style={styles.addressTitle}>Office Address</Text>
              </View>
              <Text style={styles.addressText}>456 Innovation Tech Park, Canary Wharf</Text>
              <Text style={styles.addressText}>London, E14 5GL, United Kingdom</Text>
            </View>

            <Pressable style={styles.addNewBtn}>
              <Plus size={16} color="#5c51f3" style={{ marginRight: 6 }} />
              <Text style={styles.addNewText}>Add Delivery Address</Text>
            </Pressable>
          </View>
        );

      case 'Settings & Security':
        return (
          <View style={styles.subContent}>
            <View style={styles.settingsCard}>
              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingLabel}>Push Notifications</Text>
                  <Text style={styles.settingSubtitle}>Order updates, baker dispatch alerts</Text>
                </View>
                <Switch
                  value={notifications.push}
                  onValueChange={(val) => setNotifications({ ...notifications, push: val })}
                  trackColor={{ false: '#e2e0ff', true: '#5c51f3' }}
                />
              </View>

              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingLabel}>Email Newsletters</Text>
                  <Text style={styles.settingSubtitle}>Special offers, new baker alerts</Text>
                </View>
                <Switch
                  value={notifications.email}
                  onValueChange={(val) => setNotifications({ ...notifications, email: val })}
                  trackColor={{ false: '#e2e0ff', true: '#5c51f3' }}
                />
              </View>

              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingLabel}>Biometric Unlock</Text>
                  <Text style={styles.settingSubtitle}>Sign in fast using Touch ID / Face ID</Text>
                </View>
                <Switch
                  value={notifications.biometric}
                  onValueChange={(val) => setNotifications({ ...notifications, biometric: val })}
                  trackColor={{ false: '#e2e0ff', true: '#5c51f3' }}
                />
              </View>
            </View>

            <Text style={styles.subSectionTitle}>Security Access</Text>
            <Pressable style={styles.actionRowCard}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Shield size={16} color="#5c51f3" style={{ marginRight: 12 }} />
                <Text style={styles.actionRowLabel}>Change Account Password</Text>
              </View>
              <ChevronRight size={14} color="#7a798a" />
            </Pressable>
          </View>
        );

      case 'Help Center & Support':
        return (
          <View style={styles.subContent}>
            <Text style={styles.subSectionTitle}>Frequently Asked Questions</Text>
            <View style={styles.faqCard}>
              <Text style={styles.faqQuestion}>How do I customize my cake order?</Text>
              <Text style={styles.faqAnswer}>
                Head to the 'Customize' tab in your bottom bar, specify tiers, flavor profiles, message inscriptions, and select toppings. Pricing adjusts in real time!
              </Text>
            </View>

            <View style={styles.faqCard}>
              <Text style={styles.faqQuestion}>What is the delivery window?</Text>
              <Text style={styles.faqAnswer}>
                Delivery hours are set by individual home bakers. You can choose a convenient delivery time block during checkout.
              </Text>
            </View>

            <View style={styles.faqCard}>
              <Text style={styles.faqQuestion}>Can I cancel my baker masterclass?</Text>
              <Text style={styles.faqAnswer}>
                Yes, class reservations can be cancelled up to 24 hours before the masterclass starts for a full credit refund.
              </Text>
            </View>

            <Text style={styles.subSectionTitle}>Contact Customer Support</Text>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <Pressable style={styles.supportBtn}>
                <MessageSquare size={16} color="#5c51f3" style={{ marginRight: 6 }} />
                <Text style={styles.supportBtnText}>Chat with Chef Remy</Text>
              </Pressable>
              <Pressable style={[styles.supportBtn, { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e2e0ff' }]}>
                <Phone size={16} color="#5c51f3" style={{ marginRight: 6 }} />
                <Text style={[styles.supportBtnText, { color: '#5c51f3' }]}>Call Us</Text>
              </Pressable>
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#5c51f3" />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        bounces={true}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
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
            {activeSubScreen !== null && (
              <Pressable onPress={() => setActiveSubScreen(null)} style={styles.headerIconCircle} hitSlop={12}>
                <ArrowLeft size={18} color="#ffffff" />
              </Pressable>
            )}
            <Text style={styles.headerTitle}>
              {activeSubScreen !== null ? activeSubScreen : 'My Profile'}
            </Text>
            {activeSubScreen !== null && <View style={{ width: 32 }} />}
          </View>
        </View>

        {activeSubScreen === null ? (
          <>
            {/* User Card */}
            <View style={styles.profileCard}>
              <Image source={userAvatar} style={styles.avatar} contentFit="cover" />
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{userName}</Text>
                <Text style={styles.userEmail}>{userEmail}</Text>
              </View>
            </View>

            {/* Profile Options List */}
            <View style={styles.menuContainer}>
              {menuItems.map((item, idx) => (
                <Pressable
                  key={idx}
                  style={styles.menuItem}
                  onPress={() => setActiveSubScreen(item.label)}
                >
                  <View style={styles.menuIconCircle}>{item.icon}</View>
                  <View style={styles.menuTextContainer}>
                    <Text style={styles.menuLabel}>{item.label}</Text>
                    <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                  </View>
                  <ChevronRight size={16} color="#7a798a" />
                </Pressable>
              ))}
            </View>

            {/* Log Out Button */}
            <Pressable onPress={onLogout} style={styles.logoutBtn}>
              <LogOut size={16} color="#ef4444" style={styles.logoutIcon} />
              <Text style={styles.logoutText}>Log Out</Text>
            </Pressable>
          </>
        ) : (
          renderSubScreenContent()
        )}

        {/* Bottom navigation clearance spacer */}
        <View style={{ height: 110 }} />
      </ScrollView>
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
    alignItems: 'center',
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'DM Sans',
    flex: 1,
  },
  headerIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  profileCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e0ff',
    marginHorizontal: 24,
    padding: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  userEmail: {
    fontSize: 13,
    color: '#7a798a',
    fontFamily: 'DM Sans',
    marginTop: 2,
  },
  menuContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e0ff',
    marginHorizontal: 24,
    paddingVertical: 8,
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  menuIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#eeeeff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  menuSubtitle: {
    fontSize: 11,
    color: '#7a798a',
    fontFamily: 'DM Sans',
    marginTop: 2,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff1f1',
    borderWidth: 1,
    borderColor: '#ffd8d8',
    borderRadius: 14,
    marginHorizontal: 24,
    height: 48,
  },
  logoutIcon: {
    marginRight: 8,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ef4444',
    fontFamily: 'DM Sans',
  },
  subContent: {
    paddingHorizontal: 24,
  },
  subSectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
    marginTop: 10,
    marginBottom: 16,
  },
  orderCardActive: {
    backgroundColor: '#5c51f3',
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  statusBadgeActive: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusTextActive: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  orderItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    fontFamily: 'DM Sans',
    marginBottom: 6,
  },
  orderDate: {
    fontSize: 12,
    color: '#7a798a',
    fontFamily: 'DM Sans',
    marginBottom: 16,
  },
  orderPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#e2e0ff',
    paddingTop: 12,
  },
  orderPriceLabel: {
    fontSize: 12,
    color: '#7a798a',
    fontFamily: 'DM Sans',
  },
  orderPriceValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#5c51f3',
    fontFamily: 'DM Sans',
  },
  orderCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e0ff',
    padding: 16,
    marginBottom: 16,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e6f7ed',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    color: '#28a745',
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  sweetnessContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  preferencePill: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dietaryList: {
    gap: 12,
  },
  dietaryCheckboxCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
  },
  dietaryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  checkboxOutline: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  paymentCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  paymentCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  cardBrand: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
    fontStyle: 'italic',
  },
  cardType: {
    color: '#ffffff',
    fontSize: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    fontWeight: '600',
  },
  cardNumber: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 2,
    marginBottom: 24,
    fontFamily: 'DM Sans',
  },
  paymentCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardHolderName: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 11,
    fontWeight: '600',
  },
  cardExpiry: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    fontWeight: '600',
  },
  addNewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#eeeeff',
    borderRadius: 14,
    height: 48,
    marginTop: 8,
  },
  addNewText: {
    color: '#5c51f3',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  addressCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e0ff',
    padding: 16,
    marginBottom: 16,
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  addressTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  addressPrimaryLabel: {
    fontSize: 10,
    color: '#5c51f3',
    backgroundColor: '#eeeeff',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    fontWeight: '600',
  },
  addressText: {
    fontSize: 13,
    color: '#7a798a',
    fontFamily: 'DM Sans',
    marginTop: 2,
  },
  settingsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e0ff',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1efff',
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  settingSubtitle: {
    fontSize: 11,
    color: '#7a798a',
    fontFamily: 'DM Sans',
    marginTop: 2,
  },
  actionRowCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e0ff',
    padding: 16,
  },
  actionRowLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  faqCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e0ff',
    padding: 16,
    marginBottom: 12,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
    marginBottom: 6,
  },
  faqAnswer: {
    fontSize: 12,
    color: '#7a798a',
    fontFamily: 'DM Sans',
    lineHeight: 18,
  },
  supportBtn: {
    flex: 1,
    flexDirection: 'row',
    height: 48,
    borderRadius: 14,
    backgroundColor: '#eeeeff',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  supportBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#5c51f3',
    fontFamily: 'DM Sans',
  },
  cartCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e0ff',
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  cardImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 16,
  },
  cardInfo: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  itemAuthor: {
    fontSize: 11,
    color: '#7a798a',
    fontFamily: 'DM Sans',
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#5c51f3',
    fontFamily: 'DM Sans',
    marginTop: 6,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  emptyCartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyIcon: {
    marginBottom: 16,
  },
  emptyCartTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  emptyCartSubtitle: {
    fontSize: 12,
    color: '#7a798a',
    fontFamily: 'DM Sans',
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 32,
  },
});
