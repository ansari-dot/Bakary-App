import { useAppStore } from '@/store/useAppStore';
import { Image } from 'expo-image';
import {
  Battery,
  CheckCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Wifi
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface CartItem {
  id: string;
  title: string;
  price: number;
  qty: number;
  image: string;
  baker: string;
}

export default function CartScreen() {
  const { cartCount, setCartCount, clearCart } = useAppStore();
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: '1',
      title: 'Strawberry Dream Cake',
      price: 28,
      qty: 1,
      image: 'https://storage.googleapis.com/banani-generated-images/generated-images/8b2d4bf0-1d94-4baf-924d-f7f22fdf5729.jpg',
      baker: 'Sarah Kim',
    },
    {
      id: '2',
      title: 'Almond Croissants',
      price: 6,
      qty: 3,
      image: 'https://storage.googleapis.com/banani-generated-images/generated-images/add5f081-e581-4ce2-85ed-c1126c80a72f.jpg',
      baker: 'Pierre M.',
    },
  ]);

  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Stepper controls
  const updateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.qty + delta);
          const diff = newQty - item.qty;
          setCartCount(Math.max(0, cartCount + diff));
          return { ...item, qty: newQty };
        }
        return item;
      })
    );
  };

  const removeItem = (id: string) => {
    const item = cartItems.find((i) => i.id === id);
    if (item) {
      setCartCount(Math.max(0, cartCount - item.qty));
    }
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Pricing math
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal > 0 ? 5.0 : 0;
  const tax = Number((subtotal * 0.08).toFixed(2));
  const grandTotal = Number((subtotal + delivery + tax).toFixed(2));

  const handleCheckout = () => {
    setCheckoutSuccess(true);
  };

  const handleCloseSuccess = () => {
    setCheckoutSuccess(false);
    setCartItems([]); // clear local cart
    clearCart(); // clear global store cartCount as well
  };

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
            <Text style={styles.headerTitle}>My Cart</Text>
          </View>
        </View>

        {/* Content Body */}
        <View style={styles.contentBody}>
          {cartItems.map((item) => (
            <View key={item.id} style={styles.cartCard}>
              <Image source={item.image} style={styles.cardImage} contentFit="cover" />
              <View style={styles.cardInfo}>
                <Text style={styles.itemTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.itemAuthor}>By {item.baker}</Text>
                <Text style={styles.itemPrice}>${item.price}</Text>

                {/* Counter and Delete Row */}
                <View style={styles.controlsRow}>
                  <View style={styles.counterRow}>
                    <Pressable onPress={() => updateQty(item.id, -1)} style={styles.counterBtn}>
                      <Minus size={14} color="#7a798a" />
                    </Pressable>
                    <Text style={styles.counterValue}>{item.qty}</Text>
                    <Pressable onPress={() => updateQty(item.id, 1)} style={styles.counterBtnActive}>
                      <Plus size={14} color="#ffffff" />
                    </Pressable>
                  </View>
                  <Pressable onPress={() => removeItem(item.id)} style={styles.deleteBtn}>
                    <Trash2 size={16} color="#ef4444" />
                  </Pressable>
                </View>
              </View>
            </View>
          ))}

          {cartItems.length === 0 && (
            <View style={styles.emptyCartContainer}>
              <ShoppingBag size={48} color="#7a798a" style={styles.emptyIcon} />
              <Text style={styles.emptyCartTitle}>Your cart is empty</Text>
              <Text style={styles.emptyCartSubtitle}>Browse featured baking items to add treats!</Text>
            </View>
          )}

          {cartItems.length > 0 && (
            <>
              {/* Order Summary */}
              <Text style={styles.sectionTitle}>Order Summary</Text>
              <View style={styles.summaryCard}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Subtotal</Text>
                  <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Delivery Fee</Text>
                  <Text style={styles.summaryValue}>${delivery.toFixed(2)}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Estimated Tax (8%)</Text>
                  <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>Total Price</Text>
                  <Text style={styles.totalValue}>${grandTotal.toFixed(2)}</Text>
                </View>
              </View>

              {/* Checkout CTA */}
              <Pressable onPress={handleCheckout} style={styles.checkoutBtn}>
                <Text style={styles.checkoutBtnText}>Proceed to Checkout</Text>
              </Pressable>
            </>
          )}
        </View>

        {/* bottom tab bar clearance spacer */}
        <View style={{ height: 110 }} />
      </ScrollView>

      {/* Success Confirmation Modal */}
      <Modal
        visible={checkoutSuccess}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCloseSuccess}
      >
        <View style={styles.modalBg}>
          <View style={styles.modalContent}>
            <CheckCircle size={60} color="#28a745" style={styles.successIcon} />
            <Text style={styles.modalTitle}>Order Placed Successfully! 🎉</Text>
            <Text style={styles.modalSubtitle}>
              Your custom baking order has been dispatched to the home bakers. Bon appétit!
            </Text>
            <Pressable onPress={handleCloseSuccess} style={styles.successDoneBtn}>
              <Text style={styles.successDoneBtnText}>Go Shopping</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'DM Sans',
  },
  contentBody: {
    paddingHorizontal: 24,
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
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  counterBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e0ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterBtnActive: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#5c51f3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1c1b24',
    width: 16,
    textAlign: 'center',
    fontFamily: 'DM Sans',
  },
  deleteBtn: {
    padding: 4,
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
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
    marginTop: 12,
    marginBottom: 12,
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e0ff',
    padding: 16,
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#7a798a',
    fontFamily: 'DM Sans',
  },
  summaryValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#e2e0ff',
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#5c51f3',
    fontFamily: 'DM Sans',
  },
  checkoutBtn: {
    backgroundColor: '#5c51f3',
    borderRadius: 14,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkoutBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(28, 27, 36, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    maxWidth: 320,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 10,
  },
  successIcon: {
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1c1b24',
    textAlign: 'center',
    fontFamily: 'DM Sans',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 12,
    color: '#7a798a',
    textAlign: 'center',
    fontFamily: 'DM Sans',
    lineHeight: 18,
    marginBottom: 20,
  },
  successDoneBtn: {
    backgroundColor: '#28a745',
    paddingHorizontal: 24,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  successDoneBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
});
