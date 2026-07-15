import { Image } from 'expo-image';
import {
  Battery,
  Clock,
  Play,
  Search,
  Star,
  Wifi,
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function CoursesScreen() {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        bounces={true}
        showsVerticalScrollIndicator={false}
      >
        {/* Purple Header */}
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
            <View>
              <Text style={styles.headerTitle}>Masterclasses</Text>
              <Text style={styles.headerSubtitle}>Learn from expert home bakers</Text>
            </View>
            <Pressable style={styles.searchCircle}>
              <Search size={18} color="#ffffff" />
            </Pressable>
          </View>

          {/* Featured Teacher Card Overlay */}
          <View style={styles.teacherOverlayCard}>
            <Image
              source="https://storage.googleapis.com/banani-avatars/avatar/female/25-35/East Asian/2"
              style={styles.teacherAvatar}
              contentFit="cover"
            />
            <View style={styles.teacherInfo}>
              <Text style={styles.teacherName}>By Chef Remy</Text>
              <Text style={styles.teacherTitle}>Professional Pastry Chef</Text>
            </View>
            <Pressable style={styles.watchBtn}>
              <Text style={styles.watchBtnText}>Watch</Text>
            </Pressable>
          </View>
        </View>

        {/* Content Panel */}
        <View style={styles.contentBody}>

          {/* Category Selector */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <Pressable
                  key={cat}
                  onPress={() => setActiveCategory(cat)}
                  style={[
                    styles.categoryPill,
                    {
                      backgroundColor: isActive ? '#5c51f3' : '#ffffff',
                      borderColor: isActive ? '#5c51f3' : '#e2e0ff',
                      borderWidth: 1,
                    },
                  ]}
                >
                  <Text style={[styles.categoryText, { color: isActive ? '#ffffff' : '#7a798a' }]}>
                    {cat}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Featured Course Section */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Featured Course</Text>
            <Pressable style={styles.playLinkRow}>
              <Play size={12} color="#28a745" fill="#28a745" style={styles.playIcon} />
              <Text style={styles.playLinkText}>Play Now</Text>
            </Pressable>
          </View>

          {/* Featured Course Card */}
          <View style={styles.featuredCard}>
            <View style={styles.featuredImageContainer}>
              <Image
                source="https://storage.googleapis.com/banani-generated-images/generated-images/8b2d4bf0-1d94-4baf-924d-f7f22fdf5729.jpg"
                style={styles.featuredImage}
                contentFit="cover"
              />
              <View style={styles.ratingBadge}>
                <Star size={10} color="#f97316" fill="#f97316" />
                <Text style={styles.ratingText}>4.9</Text>
              </View>
            </View>

            <View style={styles.cardDetails}>
              <View style={styles.badgesRow}>
                <View style={styles.tagPill}>
                  <Text style={styles.tagPillText}>Baking Basics</Text>
                </View>
                <View style={styles.timeRow}>
                  <Clock size={12} color="#7a798a" style={styles.clockIcon} />
                  <Text style={styles.timeText}>2 hrs 15 mins</Text>
                </View>
              </View>

              <Text style={styles.courseTitle}>French Patisserie Masterclass</Text>
              <Text style={styles.courseAuthor}>Chef Remy · French Patissier</Text>

              {/* Progress Bar */}
              <View style={styles.progressContainer}>
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: '60%' }]} />
                </View>
                <Text style={styles.progressText}>60%</Text>
              </View>
            </View>
          </View>

          {/* Popular Courses Section */}
          <View style={[styles.sectionHeaderRow, { marginTop: 24 }]}>
            <Text style={styles.sectionTitle}>Popular Courses</Text>
            <Pressable>
              <Text style={styles.seeAllLink}>See all</Text>
            </Pressable>
          </View>

          {/* Sourdough Card */}
          <View style={styles.popularCard}>
            <View style={styles.popularImageContainer}>
              <Image
                source="https://storage.googleapis.com/banani-generated-images/generated-images/a9c987f5-293a-4577-be94-ad4edb472ba4.jpg"
                style={styles.featuredImage}
                contentFit="cover"
              />
              <View style={styles.ratingBadge}>
                <Star size={10} color="#f97316" fill="#f97316" />
                <Text style={styles.ratingText}>4.8</Text>
              </View>
            </View>
            <View style={styles.cardDetails}>
              <View style={styles.badgesRow}>
                <View style={[styles.tagPill, { backgroundColor: '#fdf3e9' }]}>
                  <Text style={[styles.tagPillText, { color: '#f97316' }]}>Bread Art</Text>
                </View>
                <View style={styles.timeRow}>
                  <Clock size={12} color="#7a798a" style={styles.clockIcon} />
                  <Text style={styles.timeText}>3 hrs 30 mins</Text>
                </View>
              </View>
              <Text style={styles.courseTitle}>Sourdough Bread Art Masterclass</Text>
              <Text style={styles.courseAuthor}>Chef Pierre · Bread Artisan</Text>
            </View>
          </View>

          {/* Lavender Cookie Card */}
          <View style={styles.popularCard}>
            <View style={styles.popularImageContainer}>
              <Image
                source="https://storage.googleapis.com/banani-generated-images/generated-images/64148300-d0a1-4ec3-9a1a-23c9b083f5ac.jpg"
                style={styles.featuredImage}
                contentFit="cover"
              />
              <View style={styles.ratingBadge}>
                <Star size={10} color="#f97316" fill="#f97316" />
                <Text style={styles.ratingText}>4.7</Text>
              </View>
            </View>
            <View style={styles.cardDetails}>
              <View style={styles.badgesRow}>
                <View style={[styles.tagPill, { backgroundColor: '#eefcf4' }]}>
                  <Text style={[styles.tagPillText, { color: '#28a745' }]}>Advanced</Text>
                </View>
                <View style={styles.timeRow}>
                  <Clock size={12} color="#7a798a" style={styles.clockIcon} />
                  <Text style={styles.timeText}>1 hr 45 mins</Text>
                </View>
              </View>
              <Text style={styles.courseTitle}>Lavender Honey Macarons</Text>
              <Text style={styles.courseAuthor}>Sarah Kim · Pastry Chef</Text>

              {/* Progress Bar */}
              <View style={styles.progressContainer}>
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: '10%' }]} />
                </View>
                <Text style={styles.progressText}>10%</Text>
              </View>
            </View>
          </View>

          {/* Keto Essentials Card */}
          <View style={[styles.popularCard, { marginBottom: 20 }]}>
            <View style={styles.popularImageContainer}>
              <Image
                source="https://storage.googleapis.com/banani-generated-images/generated-images/add5f081-e581-4ce2-85ed-c1126c80a72f.jpg"
                style={styles.featuredImage}
                contentFit="cover"
              />
              <View style={styles.ratingBadge}>
                <Star size={10} color="#f97316" fill="#f97316" />
                <Text style={styles.ratingText}>4.9</Text>
              </View>
            </View>
            <View style={styles.cardDetails}>
              <View style={styles.badgesRow}>
                <View style={[styles.tagPill, { backgroundColor: '#eeeeff' }]}>
                  <Text style={[styles.tagPillText, { color: '#5c51f3' }]}>Gluten Free</Text>
                </View>
                <View style={styles.timeRow}>
                  <Clock size={12} color="#7a798a" style={styles.clockIcon} />
                  <Text style={styles.timeText}>2 hrs 10 mins</Text>
                </View>
              </View>
              <Text style={styles.courseTitle}>Keto Baking Essentials</Text>
              <Text style={styles.courseAuthor}>Sarah Kim · Pastry Chef</Text>
            </View>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f3ff',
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'DM Sans',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#eeeeff',
    fontFamily: 'DM Sans',
    marginTop: 2,
  },
  searchCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  teacherOverlayCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    marginHorizontal: 24,
    padding: 12,
  },
  teacherAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1.5,
    borderColor: '#ffffff',
  },
  teacherInfo: {
    flex: 1,
  },
  teacherName: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  teacherTitle: {
    color: '#eeeeff',
    fontSize: 11,
    fontFamily: 'DM Sans',
    marginTop: 1,
  },
  watchBtn: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  watchBtnText: {
    color: '#5c51f3',
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  contentBody: {
    paddingHorizontal: 24,
  },
  categoriesContainer: {
    gap: 8,
    marginBottom: 20,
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
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  playLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  playIcon: {
    marginTop: 1,
  },
  playLinkText: {
    color: '#28a745',
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  seeAllLink: {
    fontSize: 12,
    color: '#5c51f3',
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  featuredCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e0ff',
    overflow: 'hidden',
    marginBottom: 20,
  },
  featuredImageContainer: {
    width: '100%',
    height: 160,
    position: 'relative',
    backgroundColor: '#eeeeff',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
    gap: 2,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  cardDetails: {
    padding: 16,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  tagPill: {
    backgroundColor: '#f4f3ff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  tagPillText: {
    color: '#5c51f3',
    fontSize: 10,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  clockIcon: {
    marginTop: 0.5,
  },
  timeText: {
    fontSize: 11,
    color: '#7a798a',
    fontFamily: 'DM Sans',
  },
  courseTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
    marginBottom: 4,
  },
  courseAuthor: {
    fontSize: 12,
    color: '#7a798a',
    fontFamily: 'DM Sans',
    marginBottom: 12,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  progressBarBg: {
    flex: 1,
    height: 6,
    backgroundColor: '#e2e0ff',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#5c51f3',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#7a798a',
    fontFamily: 'DM Sans',
    width: 24,
    textAlign: 'right',
  },
  popularCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e0ff',
    overflow: 'hidden',
    marginBottom: 16,
  },
  popularImageContainer: {
    width: '100%',
    height: 130,
    position: 'relative',
    backgroundColor: '#eeeeff',
  },
});
