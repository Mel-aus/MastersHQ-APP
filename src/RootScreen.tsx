import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { colors } from './theme/tokens';
import { TopBar } from './components/TopBar';
import { TabBar } from './components/TabBar';
import { useNavigation } from './context/NavigationContext';
import { HomeScreen } from './screens/HomeScreen';
import { SeasonScreen } from './screens/SeasonScreen';
import { WorkoutsScreen } from './screens/WorkoutsScreen';
import { StandardsScreen } from './screens/StandardsScreen';
import { ProfileScreen } from './screens/ProfileScreen';

export function RootScreen() {
  const { tab } = useNavigation();

  return (
    <View style={styles.app}>
      <TopBar />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {tab === 'home' && <HomeScreen />}
        {tab === 'season' && <SeasonScreen />}
        {tab === 'workouts' && <WorkoutsScreen />}
        {tab === 'standards' && <StandardsScreen />}
        {tab === 'profile' && <ProfileScreen />}
      </ScrollView>
      <TabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: colors.bg },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 96 },
});
