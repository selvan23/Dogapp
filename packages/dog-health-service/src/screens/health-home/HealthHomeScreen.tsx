import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useAuth} from '@dogapp/shared-core';
import {DomainBottomMenu, GreetingHeader, HealthSummaryCard, SearchPillInput} from '@dogapp/shared-ui';
import {HealthShortcutRow} from '../../components/HealthShortcutRow';
import {useHealthSummary} from '../../hooks/useHealthSummary';

type HealthTab = 'appointment' | 'vaccinations' | 'grooming' | 'profile';

export function HealthHomeScreen() {
  const {user, logout} = useAuth();
  const [activeTab, setActiveTab] = React.useState<HealthTab>('appointment');
  const summary = useHealthSummary()[0];

  if (activeTab !== 'appointment') {
    if (activeTab === 'profile') {
      return (
        <View style={styles.screen}>
          <View style={styles.profileWrap}>
            <GreetingHeader title="PROFILE" subtitle="Health Module" />
            <View style={styles.authCard}>
              <Text style={styles.authLabel}>DogApp authenticated user</Text>
              <Text style={styles.authValue}>{user?.mobileNumber ?? 'Unknown mobile number'}</Text>
              <Pressable style={styles.logoutButton} onPress={logout}>
                <Text style={styles.logoutText}>Logout All</Text>
              </Pressable>
            </View>
          </View>
          <DomainBottomMenu
            activeKey={activeTab}
            onPress={key => setActiveTab(key as HealthTab)}
            items={[
              {key: 'appointment', label: 'Appointment', icon: 'calendar-check-outline'},
              {key: 'vaccinations', label: 'Vaccination', icon: 'needle'},
              {key: 'grooming', label: 'Grooming', icon: 'content-cut'},
              {key: 'profile', label: 'Profile', icon: 'account-outline'}
            ]}
          />
        </View>
      );
    }

    return (
      <View style={styles.screen}>
        <View style={styles.dummyWrap}>
          <GreetingHeader title={activeTab.toUpperCase()} subtitle="Health Module" />
        </View>
        <DomainBottomMenu
          activeKey={activeTab}
          onPress={key => setActiveTab(key as HealthTab)}
          items={[
            {key: 'appointment', label: 'Appointment', icon: 'calendar-check-outline'},
            {key: 'vaccinations', label: 'Vaccination', icon: 'needle'},
            {key: 'grooming', label: 'Grooming', icon: 'content-cut'},
            {key: 'profile', label: 'Profile', icon: 'account-outline'}
          ]}
        />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <GreetingHeader title="Max's Health" subtitle="Golden Retriever • 2 years" />
        <SearchPillInput placeholder="Search health records or symptoms" />
        <HealthShortcutRow />
        {summary ? (
          <HealthSummaryCard
            nextShotName={summary.nextShotName}
            daysLeft={summary.daysLeft}
            progress={summary.progress}
            dueDate={summary.dueDate}
          />
        ) : null}
      </ScrollView>
      <DomainBottomMenu
        activeKey={activeTab}
        onPress={key => setActiveTab(key as HealthTab)}
        items={[
          {key: 'appointment', label: 'Appointment', icon: 'calendar-check-outline'},
          {key: 'vaccinations', label: 'Vaccination', icon: 'needle'},
          {key: 'grooming', label: 'Grooming', icon: 'content-cut'},
          {key: 'profile', label: 'Profile', icon: 'account-outline'}
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#FBF7F4'},
  container: {padding: 16, paddingBottom: 32, gap: 16, backgroundColor: '#FBF7F4'},
  dummyWrap: {flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16},
  profileWrap: {flex: 1, paddingHorizontal: 16, paddingTop: 16, gap: 16},
  authCard: {
    backgroundColor: '#FFF5EA',
    borderColor: '#F6C892',
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    gap: 6
  },
  authLabel: {color: '#A04F00', fontWeight: '600'},
  authValue: {color: '#42210B', fontSize: 16, fontWeight: '700'},
  logoutButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#B00020',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  logoutText: {color: '#FFFFFF', fontWeight: '600'}
});
