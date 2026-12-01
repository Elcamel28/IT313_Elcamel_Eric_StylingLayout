
import { Platform, StyleSheet, Text, View } from 'react-native';

type CourseCardProps = {
  id: string;
  code: string;
  title: string;
  units: number;
  schedule: string;
  cardWidth: number;
};

export default function CourseCard({
  id,
  code,
  title,
  units,
  schedule,
  cardWidth,
}: CourseCardProps) {
  return (
    <View style={[styles.card, { width: cardWidth }]}>
      <View style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{code}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.courseTitle}>{title}</Text>
          <Text style={styles.schedule}>{schedule}</Text>

          <View style={styles.tags}>
            <Text style={styles.tag}>{units} Units</Text>
            <Text style={styles.tag}>Lecture</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.12,
        shadowRadius: 5,
      },
      android: {
        elevation: 4,
      },
      default: {},
    }),
  },

  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  badge: {
    width: 75,
    height: 65,
    backgroundColor: '#2563EB',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  badgeText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },

  textContainer: {
    flex: 1,
  },

  courseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 5,
  },

  schedule: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 10,
  },

  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },

  tag: {
    backgroundColor: '#DBEAFE',
    color: '#1D4ED8',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20,
    fontSize: 11,
    fontWeight: '600',
    overflow: 'hidden',
  },
});
