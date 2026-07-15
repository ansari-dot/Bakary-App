import {
  ArrowLeft,
  Battery,
  Calculator,
  Check,
  ChevronDown,
  Download,
  Minus,
  Plus,
  Sparkles,
  Wifi,
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface AICalculatorScreenProps {
  onClose: () => void;
}

export default function AICalculatorScreen({ onClose }: AICalculatorScreenProps) {
  // Scaling factors
  const [servings, setServings] = useState(24);
  const [recipe, setRecipe] = useState('Vanilla Sponge');
  const [tiers, setTiers] = useState(3);
  const [shape, setShape] = useState('Round');
  const [size, setSize] = useState('8"');

  // Dietary options
  const [keto, setKeto] = useState(true);
  const [sugarFree, setSugarFree] = useState(false);
  const [glutenFree, setGlutenFree] = useState(false);
  const [allergySafe, setAllergySafe] = useState(true);

  // Base values for 24 servings
  const baseIngredients = [
    { name: 'All-Purpose Flour', baseWeight: 320, unit: 'g', ratio: 100, costPerUnit: 0.48 / 320 },
    { name: 'Unsalted Butter', baseWeight: 160, unit: 'g', ratio: 50, costPerUnit: 1.20 / 160 },
    { name: 'Granulated Sugar', baseWeight: 240, unit: 'g', ratio: 75, costPerUnit: 0.36 / 240 },
    { name: 'Large Eggs', baseWeight: 150, unit: 'g', ratio: 47, costPerUnit: 0.80 / 150 },
    { name: 'Whole Milk', baseWeight: 180, unit: 'ml', ratio: 56, costPerUnit: 0.25 / 180 },
    { name: 'Vanilla Extract', baseWeight: 10, unit: 'ml', ratio: 3, costPerUnit: 0.60 / 10 },
    { name: 'Baking Powder', baseWeight: 8, unit: 'g', ratio: 2.5, costPerUnit: 0.05 / 8 },
  ];

  // Scale calculations
  const scalingFactor = servings / 24;

  const scaledIngredients = baseIngredients.map((item) => {
    const weight = Math.round(item.baseWeight * scalingFactor);
    const cost = Number((item.costPerUnit * weight).toFixed(2));
    return {
      name: item.name,
      weight,
      unit: item.unit,
      ratio: item.ratio,
      cost,
    };
  });

  const totalCost = scaledIngredients.reduce((sum, item) => sum + item.cost, 0).toFixed(2);

  const incrementServings = () => setServings((prev) => prev + 2);
  const decrementServings = () => setServings((prev) => (prev > 2 ? prev - 2 : 2));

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
            <Pressable onPress={onClose} style={styles.backButton} hitSlop={12}>
              <ArrowLeft size={20} color="#ffffff" />
            </Pressable>
            <View style={styles.titleInfo}>
              <View style={styles.headerTitleRow}>
                <View style={styles.sparkleIconWrapper}>
                  <Sparkles size={16} color="#5c51f3" fill="#5c51f3" />
                </View>
                <Text style={styles.headerTitle}>AI Ingredient Calculator</Text>
              </View>
              <Text style={styles.headerSubtitle}>Smart recipe scaling & costing</Text>
            </View>
          </View>

          {/* AI Banner Status */}
          <View style={styles.aiStatusBanner}>
            <Sparkles size={14} color="#5c51f3" style={styles.bannerIcon} />
            <Text style={styles.aiStatusText}>AI-powered scaling engine active</Text>
            <View style={styles.statusDot} />
          </View>
        </View>

        {/* Form Body */}
        <View style={styles.contentBody}>
          {/* Base Recipe Selector */}
          <Text style={styles.sectionTitle}>Base Recipe</Text>
          <Pressable style={styles.dropdownTrigger}>
            <Text style={styles.dropdownText}>{recipe}</Text>
            <ChevronDown size={18} color="#7a798a" />
          </Pressable>

          {/* Tiers / Shape / Size Grid */}
          <View style={styles.gridRow}>
            {/* Tiers Column */}
            <View style={styles.gridCol}>
              <Text style={styles.gridLabel}>Tiers</Text>
              <Pressable style={styles.dropdownTriggerSmall}>
                <Text style={styles.dropdownText}>{tiers}</Text>
              </Pressable>
            </View>
            {/* Shape Column */}
            <View style={styles.gridCol}>
              <Text style={styles.gridLabel}>Shape</Text>
              <Pressable style={styles.dropdownTriggerSmall}>
                <Text style={styles.dropdownText}>{shape}</Text>
                <ChevronDown size={14} color="#7a798a" />
              </Pressable>
            </View>
            {/* Size Column */}
            <View style={styles.gridCol}>
              <Text style={styles.gridLabel}>Size</Text>
              <Pressable style={styles.dropdownTriggerSmall}>
                <Text style={styles.dropdownText}>{size}</Text>
                <ChevronDown size={14} color="#7a798a" />
              </Pressable>
            </View>
          </View>

          {/* Servings Counter Row */}
          <View style={styles.servingsCard}>
            <View>
              <Text style={styles.servingsTitle}>Servings</Text>
              <Text style={styles.servingsValue}>{servings} portions</Text>
            </View>
            <View style={styles.counterRow}>
              <Pressable onPress={decrementServings} style={styles.counterBtn}>
                <Minus size={16} color="#7a798a" />
              </Pressable>
              <Pressable onPress={incrementServings} style={styles.counterBtnActive}>
                <Plus size={16} color="#ffffff" />
              </Pressable>
            </View>
          </View>

          {/* Dietary Options */}
          <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Dietary Options</Text>
          <View style={styles.dietaryGrid}>
            {/* Tag 1 */}
            <Pressable
              onPress={() => setKeto(!keto)}
              style={[
                styles.dietaryTag,
                {
                  backgroundColor: keto ? '#9d94ff' : '#ffffff',
                  borderColor: keto ? '#9d94ff' : '#e2e0ff',
                },
              ]}
            >
              <View style={[styles.dietaryCheckbox, { backgroundColor: keto ? '#5c51f3' : 'transparent' }]}>
                {keto && <Check size={10} color="#ffffff" strokeWidth={3} />}
              </View>
              <Text style={[styles.dietaryText, { color: keto ? '#ffffff' : '#7a798a' }]}>Keto-Friendly</Text>
            </Pressable>

            {/* Tag 2 */}
            <Pressable
              onPress={() => setSugarFree(!sugarFree)}
              style={[
                styles.dietaryTag,
                {
                  backgroundColor: sugarFree ? '#9d94ff' : '#ffffff',
                  borderColor: sugarFree ? '#9d94ff' : '#e2e0ff',
                },
              ]}
            >
              <View style={[styles.dietaryCheckbox, { backgroundColor: sugarFree ? '#5c51f3' : 'transparent' }]}>
                {sugarFree && <Check size={10} color="#ffffff" strokeWidth={3} />}
              </View>
              <Text style={[styles.dietaryText, { color: sugarFree ? '#ffffff' : '#7a798a' }]}>Sugar-Free</Text>
            </Pressable>

            {/* Tag 3 */}
            <Pressable
              onPress={() => setGlutenFree(!glutenFree)}
              style={[
                styles.dietaryTag,
                {
                  backgroundColor: glutenFree ? '#9d94ff' : '#ffffff',
                  borderColor: glutenFree ? '#9d94ff' : '#e2e0ff',
                },
              ]}
            >
              <View style={[styles.dietaryCheckbox, { backgroundColor: glutenFree ? '#5c51f3' : 'transparent' }]}>
                {glutenFree && <Check size={10} color="#ffffff" strokeWidth={3} />}
              </View>
              <Text style={[styles.dietaryText, { color: glutenFree ? '#ffffff' : '#7a798a' }]}>Gluten-Free</Text>
            </Pressable>

            {/* Tag 4 */}
            <Pressable
              onPress={() => setAllergySafe(!allergySafe)}
              style={[
                styles.dietaryTag,
                {
                  backgroundColor: allergySafe ? '#9d94ff' : '#ffffff',
                  borderColor: allergySafe ? '#9d94ff' : '#e2e0ff',
                },
              ]}
            >
              <View style={[styles.dietaryCheckbox, { backgroundColor: allergySafe ? '#5c51f3' : 'transparent' }]}>
                {allergySafe && <Check size={10} color="#ffffff" strokeWidth={3} />}
              </View>
              <Text style={[styles.dietaryText, { color: allergySafe ? '#ffffff' : '#7a798a' }]}>Allergy-Safe</Text>
            </Pressable>
          </View>

          {/* Calculate Button */}
          <Pressable style={styles.calculateBtn}>
            <Calculator size={18} color="#ffffff" style={styles.calcIcon} />
            <Text style={styles.calculateBtnText}>Calculate Ingredients</Text>
          </Pressable>

          {/* Scaled Ingredients Header */}
          <Text style={[styles.sectionTitle, { marginTop: 24, marginBottom: 12 }]}>Scaled Ingredients</Text>

          {/* Table Container */}
          <View style={styles.tableCard}>
            {/* Table Header */}
            <View style={styles.tableHeaderRow}>
              <Text style={[styles.tableHeaderCell, { flex: 2 }]}>Ingredient</Text>
              <Text style={[styles.tableHeaderCell, { textAlign: 'right' }]}>Weight</Text>
              <Text style={[styles.tableHeaderCell, { textAlign: 'right', color: '#ddddff' }]}>Bakers%</Text>
              <Text style={[styles.tableHeaderCell, { textAlign: 'right' }]}>Cost</Text>
            </View>

            {/* Table Rows */}
            {scaledIngredients.map((item, index) => (
              <View key={index} style={styles.tableRow}>
                <Text style={[styles.tableCell, { flex: 2 }]}>{item.name}</Text>
                <Text style={[styles.tableCell, { textAlign: 'right', fontWeight: '700' }]}>
                  {item.weight}
                  {item.unit}
                </Text>
                <Text style={[styles.tableCell, { textAlign: 'right', color: '#7a798a' }]}>
                  {item.ratio}%
                </Text>
                <Text style={[styles.tableCell, { textAlign: 'right', color: '#5c51f3', fontWeight: '700' }]}>
                  ${item.cost.toFixed(2)}
                </Text>
              </View>
            ))}

            {/* Total Cost Block */}
            <View style={styles.totalCostBlock}>
              <Text style={styles.totalCostTitle}>Total Cost</Text>
              <Text style={styles.totalCostValue}>${totalCost}</Text>
            </View>
          </View>

          {/* Export Outline Button */}
          <Pressable style={styles.exportBtn}>
            <Download size={16} color="#5c51f3" style={styles.exportIcon} />
            <Text style={styles.exportBtnText}>Export Recipe Sheet</Text>
          </Pressable>

        </View>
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
    marginBottom: 20,
  },
  backButton: {
    marginRight: 16,
  },
  titleInfo: {
    flex: 1,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sparkleIconWrapper: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'DM Sans',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#eeeeff',
    fontFamily: 'DM Sans',
    marginTop: 2,
  },
  aiStatusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 14,
    marginHorizontal: 24,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  bannerIcon: {
    marginRight: 8,
  },
  aiStatusText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'DM Sans',
    flex: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#28a745',
  },
  contentBody: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
    marginBottom: 8,
  },
  dropdownTrigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#eeeeff',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 20,
  },
  dropdownText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
  },
  gridCol: {
    flex: 1,
  },
  gridLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#7a798a',
    marginBottom: 6,
    fontFamily: 'DM Sans',
  },
  dropdownTriggerSmall: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#eeeeff',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
  },
  servingsCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f0eeff',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e0ff',
  },
  servingsTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7a798a',
    fontFamily: 'DM Sans',
  },
  servingsValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
    marginTop: 2,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  counterBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e2e0ff',
  },
  counterBtnActive: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#5c51f3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dietaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 24,
  },
  dietaryTag: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 24,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  dietaryCheckbox: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eeeeff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dietaryText: {
    fontSize: 11,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  calculateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5c51f3',
    borderRadius: 14,
    height: 50,
    gap: 8,
  },
  calcIcon: {
    marginTop: 0.5,
  },
  calculateBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  tableCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e0ff',
    overflow: 'hidden',
    marginBottom: 20,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: '#9d94ff',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  tableHeaderCell: {
    flex: 1,
    fontSize: 11,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'DM Sans',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#f4f3ff',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  tableCell: {
    flex: 1,
    fontSize: 12,
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  totalCostBlock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#5c51f3',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  totalCostTitle: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  totalCostValue: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  exportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1.5,
    borderColor: '#5c51f3',
    borderRadius: 14,
    height: 50,
    gap: 8,
  },
  exportIcon: {
    marginTop: 0.5,
  },
  exportBtnText: {
    color: '#5c51f3',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
});
