
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { useState } from 'react';
import CourseCard from './CourseCard';

export default function CourseCatalog() {
  const { width } = useWindowDimensions();

  const [courses] = useState([
    {
      id: 'c1',
      code: 'IT313',
      title: 'Mobile Programming',
      units: 3,
      schedule: 'MWF 8:00–9:00 AM',
    },
    {
      id: 'c2',
      code: 'IT311',
      title: 'Systems Integration',
      units: 3,
      schedule: 'TTh 9:30–11:00 AM',
    },
    {
      id: 'c3',
      code: 'IT321',
      title: 'Information Assurance',
      units: 3,
      schedule: 'MWF 1:00–2:00 PM',
    },
    {
      id: 'c4',
      code: 'IT331',
      title: 'Web Systems & Technologies',
      units: 3,
      schedule: 'TTh 1:00–2:30 PM',
    },
    {
      id: 'c5',
      code: 'IT341',
      title: 'Human-Computer Interaction',
      units: 3,
      schedule: 'MWF 3:00–4:00 PM',
    },
  ]);

  const cardWidth = width * 0.92;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Course Catalog</Text>
        <Text style={styles.subtitle}>
          Explore our available IT courses
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            id={course.id}
            code={course.code}
            title={course.title}
            units={course.units}
            schedule={course.schedule}
            cardWidth={cardWidth}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingTop: 20,
  },

  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },

  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
  },

  list: {
    alignItems: 'center',
    paddingBottom: 25,
  },
});
