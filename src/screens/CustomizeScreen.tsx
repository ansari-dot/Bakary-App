import { useAppStore } from '@/store/useAppStore';
import { Image } from 'expo-image';
import {
  ArrowLeft,
  Battery,
  Check,
  Eye,
  Minus,
  Plus,
  RefreshCw,
  Wifi
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function CustomizeScreen() {
  const { addToCart } = useAppStore();
  // Option selections
  const [activeStep, setActiveStep] = useState('Size & Shape');
  const [size, setSize] = useState('8"');
  const [shape, setShape] = useState('Round');
  const [tiers, setTiers] = useState(2);
  const [flavor, setFlavor] = useState('Vanilla Bean');
  const [message, setMessage] = useState('Happy Birthday, Emma!');

  // Toppings multi-select
  const [toppings, setToppings] = useState<string[]>(['Sprinkles', 'Edible Flowers']);

  const toggleTopping = (name: string) => {
    if (toppings.includes(name)) {
      setToppings(toppings.filter((t) => t !== name));
    } else {
      setToppings([...toppings, name]);
    }
  };

  // Pricing calculations
  const getPrice = () => {
    let base = 40;

    // Size cost
    if (size === '8"') base += 10;
    else if (size === '10"') base += 20;
    else if (size === '12"') base += 30;

    // Tiers cost
    base += (tiers - 1) * 15;

    // Toppings cost
    base += toppings.length * 4;

    return base;
  };

  const totalPrice = getPrice();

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
            <Pressable style={styles.headerIconCircle}>
              <ArrowLeft size={18} color="#ffffff" />
            </Pressable>
            <Text style={styles.headerTitle}>Customize Your Cake</Text>
            <Pressable style={styles.headerIconCircle}>
              <RefreshCw size={15} color="#ffffff" />
            </Pressable>
          </View>
        </View>

        {/* Cake Preview Card */}
        <View style={styles.previewCard}>
          <Image
            source="https://storage.googleapis.com/banani-generated-images/generated-images/0f6702f8-b737-4daf-8304-68d14358b2a8.jpg"
            style={styles.previewImage}
            contentFit="cover"
          />
          <Pressable style={styles.previewBtn}>
            <Eye size={14} color="#5c51f3" style={styles.previewBtnIcon} />
            <Text style={styles.previewBtnText}>Preview</Text>
          </Pressable>
        </View>

        {/* Steps Horizontal Pill Row */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.stepsContainer}
        >
          {['Size & Shape', 'Flavors', 'Toppings', 'Message'].map((step) => {
            const isActive = activeStep === step;
            return (
              <Pressable
                key={step}
                onPress={() => setActiveStep(step)}
                style={[
                  styles.stepPill,
                  {
                    backgroundColor: isActive ? '#5c51f3' : 'transparent',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.stepText,
                    { color: isActive ? '#ffffff' : '#7a798a' },
                  ]}
                >
                  {step}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Customization Details Block */}
        <View style={styles.contentBody}>

          {/* Size Section */}
          <Text style={styles.sectionTitle}>Size</Text>
          <View style={styles.optionsRow}>
            {['6"', '8"', '10"', '12"'].map((val) => {
              const isActive = size === val;
              return (
                <Pressable
                  key={val}
                  onPress={() => setSize(val)}
                  style={[
                    styles.optionGridBtn,
                    {
                      backgroundColor: isActive ? '#9d94ff' : '#ffffff',
                      borderColor: isActive ? '#9d94ff' : '#e2e0ff',
                    },
                  ]}
                >
                  <Text style={[styles.optionGridBtnText, { color: isActive ? '#ffffff' : '#5c51f3' }]}>
                    {val}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Shape Section */}
          <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Shape</Text>
          <View style={styles.optionsRow}>
            {['Round', 'Square', 'Heart', 'Hexagon'].map((val) => {
              const isActive = shape === val;
              return (
                <Pressable
                  key={val}
                  onPress={() => setShape(val)}
                  style={[
                    styles.optionGridBtn,
                    {
                      backgroundColor: isActive ? '#9d94ff' : '#ffffff',
                      borderColor: isActive ? '#9d94ff' : '#e2e0ff',
                    },
                  ]}
                >
                  <Text style={[styles.optionGridBtnText, { color: isActive ? '#ffffff' : '#7a798a' }]}>
                    {val}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Tiers Section */}
          <View style={styles.tiersRow}>
            <Text style={styles.sectionTitle}>Tiers</Text>
            <View style={styles.counterRow}>
              <Pressable
                onPress={() => setTiers((prev) => (prev > 1 ? prev - 1 : 1))}
                style={styles.counterBtn}
              >
                <Minus size={16} color="#7a798a" />
              </Pressable>
              <Text style={styles.counterValue}>{tiers}</Text>
              <Pressable
                onPress={() => setTiers((prev) => prev + 1)}
                style={styles.counterBtnActive}
              >
                <Plus size={16} color="#ffffff" />
              </Pressable>
            </View>
          </View>

          {/* Flavor Section */}
          <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Flavor</Text>
          <View style={styles.flavorGrid}>
            {['Vanilla Bean', 'Chocolate Fudge', 'Strawberry', 'Lemon Zest', 'Red Velvet', 'Matcha'].map((val) => {
              const isActive = flavor === val;
              return (
                <Pressable
                  key={val}
                  onPress={() => setFlavor(val)}
                  style={[
                    styles.flavorGridBtn,
                    {
                      backgroundColor: isActive ? '#9d94ff' : '#ffffff',
                      borderColor: isActive ? '#9d94ff' : '#e2e0ff',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.flavorText,
                      { color: isActive ? '#ffffff' : '#7a798a' },
                    ]}
                    numberOfLines={1}
                  >
                    {val}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Toppings Section */}
          <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Toppings</Text>
          <View style={styles.toppingsGrid}>
            {['Sprinkles', 'Fresh Berries', 'Gold Leaf', 'Edible Flowers', 'Macarons', 'Choco Drip'].map((val) => {
              const isActive = toppings.includes(val);
              return (
                <Pressable
                  key={val}
                  onPress={() => toggleTopping(val)}
                  style={[
                    styles.toppingTag,
                    {
                      backgroundColor: isActive ? '#9d94ff' : '#ffffff',
                      borderColor: isActive ? '#9d94ff' : '#e2e0ff',
                    },
                  ]}
                >
                  {isActive && <Check size={10} color="#ffffff" strokeWidth={3} style={styles.checkIcon} />}
                  <Text style={[styles.toppingTagText, { color: isActive ? '#ffffff' : '#7a798a' }]}>
                    {val}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Frosting Message Section */}
          <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Frosting Message</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              value={message}
              onChangeText={setMessage}
              maxLength={40}
              placeholder="Enter message on cake..."
              placeholderTextColor="#7a798a"
            />
            <Text style={styles.charCounter}>{message.length}/40</Text>
          </View>
        </View>

        {/* Padding under inputs to make space for bottom sticky footer */}
        <View style={{ height: 260 }} />
      </ScrollView>

      {/* Floating Add to Cart Sticky Footer */}
      <View style={styles.footerStickyCard}>
        <View>
          <Text style={styles.footerPriceLabel}>Total Price</Text>
          <Text style={styles.footerPriceValue}>${totalPrice}</Text>
        </View>
        <Pressable onPress={() => addToCart()} style={styles.addToCartBtn}>
          <Text style={styles.addToCartBtnText}>Add to Cart</Text>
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
  },
  header: {
    backgroundColor: '#5c51f3',
    paddingBottom: 16,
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
  previewCard: {
    height: 200,
    marginHorizontal: 24,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 20,
    backgroundColor: '#eeeeff',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  previewBtn: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  previewBtnIcon: {
    marginRight: 4,
  },
  previewBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#5c51f3',
    fontFamily: 'DM Sans',
  },
  stepsContainer: {
    paddingHorizontal: 24,
    marginBottom: 20,
    gap: 8,
  },
  stepPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  stepText: {
    fontSize: 13,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  contentBody: {
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
    marginBottom: 12,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  optionGridBtn: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionGridBtnText: {
    fontSize: 13,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  tiersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  counterBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e0ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterBtnActive: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#5c51f3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
    width: 16,
    textAlign: 'center',
  },
  flavorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  flavorGridBtn: {
    width: '31%',
    height: 48,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  flavorText: {
    fontSize: 11,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  toppingsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  toppingTag: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  toppingTagText: {
    fontSize: 11,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  checkIcon: {
    marginRight: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eeeeff',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  charCounter: {
    fontSize: 11,
    color: '#7a798a',
    fontFamily: 'DM Sans',
  },
  footerStickyCard: {
    position: 'absolute',
    bottom: 80, // floats above the bottom navigation bar
    left: 20,
    right: 20,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e2e0ff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  footerPriceLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#7a798a',
    fontFamily: 'DM Sans',
  },
  footerPriceValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#5c51f3',
    fontFamily: 'DM Sans',
    marginTop: 2,
  },
  addToCartBtn: {
    backgroundColor: '#5c51f3',
    paddingHorizontal: 24,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addToCartBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
});
