import React from 'react';
import {Image, ImageBackground, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {navigateToService, useAuth} from '@dogapp/shared-core';
import {DomainBottomMenu} from '@dogapp/shared-ui';
import type {DomainMenuItem} from '@dogapp/shared-ui';

type DatingTab = 'find-matches' | 'nearby-parks' | 'play-dates' | 'profile';
const datingMenuItems: DomainMenuItem[] = [
  {key: 'find-matches', label: 'Find Match', icon: 'heart-outline'},
  {key: 'nearby-parks', label: 'Nearby Parks', icon: 'map-marker-outline'},
  {key: 'play-dates', label: 'PlayDates', icon: 'calendar-outline'},
  {key: 'profile', label: 'Profile', icon: 'account-outline'}
];

export function DatingHomeScreen() {
  const {user, logout} = useAuth();
  const [activeTab, setActiveTab] = React.useState<DatingTab>('find-matches');
  const onMenuPress = (key: string) => {
    if (
      key === 'find-matches' ||
      key === 'nearby-parks' ||
      key === 'play-dates' ||
      key === 'profile'
    ) {
      setActiveTab(key);
      return;
    }
    setActiveTab('find-matches');
  };

  if (activeTab !== 'find-matches') {
    if (activeTab === 'profile') {
      return (
        <View style={styles.screen}>
          <View style={styles.profileWrap}>
            <Text style={styles.dummyTitle}>Profile Screen</Text>
            <View style={styles.authCard}>
              <Text style={styles.authLabel}>DogApp authenticated user</Text>
              <Text style={styles.authValue}>{user?.mobileNumber ?? 'Unknown mobile number'}</Text>
              <Pressable style={styles.logoutButton} onPress={logout}>
                <Text style={styles.logoutText}>Logout All</Text>
              </Pressable>
            </View>
          </View>
          <DomainBottomMenu activeKey={activeTab} onPress={onMenuPress} items={datingMenuItems} />
        </View>
      );
    }

    const titleMap: Record<Exclude<DatingTab, 'find-matches'>, string> = {
      'nearby-parks': 'Nearby Parks Screen',
      'play-dates': 'PlayDates Screen',
      profile: 'Profile Screen'
    };

    return (
      <View style={styles.screen}>
        <View style={styles.dummyWrap}>
          <Text style={styles.dummyTitle}>{titleMap[activeTab]}</Text>
          <Text style={styles.dummySubtitle}>This tab is working correctly.</Text>
        </View>
        <DomainBottomMenu activeKey={activeTab} onPress={onMenuPress} items={datingMenuItems} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerRow}>
          <View style={styles.brandRow}>
            <View style={styles.brandIcon}>
              <MaterialCommunityIcons name="paw" size={18} color="#FFFFFF" />
            </View>
            <Text style={styles.brandName}>Pawsome</Text>
          </View>
          <View style={styles.headerActions}>
            <MaterialCommunityIcons name="magnify" size={28} color="#475569" />
            <MaterialCommunityIcons name="bell-outline" size={26} color="#475569" />
          </View>
        </View>

        <View style={styles.shortcutsRow}>
          <ServiceShortcut label="Dog Feed" color="#19E61E" icon="newspaper-variant-outline" onPress={() => navigateToService('feed')} />
          <ServiceShortcut label="Dog Dating" color="#EA3D96" icon="paw" onPress={() => navigateToService('dating')} />
          <ServiceShortcut label="Dog Shop" color="#3D7EEB" icon="storefront-outline" onPress={() => navigateToService('shop')} />
          <ServiceShortcut label="Dog Health" color="#FF7F1A" icon="shield-plus-outline" onPress={() => navigateToService('health')} />
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Match of the Day</Text>
            <Text style={styles.sectionSubtitle}>Hand-picked just for your pup</Text>
          </View>
          <Text style={styles.seeAll}>See All</Text>
        </View>

        <ImageBackground source={{uri: 'https://placehold.co/700x980/png'}} style={styles.matchCard} imageStyle={styles.matchCardImage}>
          <View style={styles.matchTopRow}>
            <View style={styles.matchBadge}>
              <Text style={styles.matchBadgeText}>98% MATCH</Text>
            </View>
            <View style={styles.moreBtn}>
              <MaterialCommunityIcons name="dots-horizontal" size={20} color="#FFFFFF" />
            </View>
          </View>
          <View>
            <Text style={styles.matchName}>Bella, 3</Text>
            <Text style={styles.matchMeta}>Golden Retriever</Text>
            <Text style={styles.matchMeta}>2.4 miles away</Text>
            <Text style={styles.matchCaption}>Loves morning runs and organic treats. Very social.</Text>
          </View>
          <Pressable style={styles.likeBtn}>
            <MaterialCommunityIcons name="heart" size={34} color="#FFFFFF" />
          </Pressable>
        </ImageBackground>

        <View style={styles.playmateCard}>
          <View style={styles.playmateLeft}>
            <View style={styles.avatarWrap}>
              <Image source={{uri: 'https://placehold.co/64x64/png'}} style={styles.avatar} />
              <Image source={{uri: 'https://placehold.co/64x64/png'}} style={[styles.avatar, styles.avatarOverlap]} />
            </View>
            <View>
              <Text style={styles.playmateTitle}>Playmate Groups</Text>
              <Text style={styles.playmateSub}>Join 15 nearby groups</Text>
            </View>
          </View>
          <Pressable style={styles.joinBtn}>
            <Text style={styles.joinText}>Join</Text>
          </Pressable>
        </View>
      </ScrollView>
      <DomainBottomMenu activeKey={activeTab} onPress={onMenuPress} items={datingMenuItems} />
    </View>
  );
}

interface ServiceShortcutProps {
  label: string;
  color: string;
  icon: string;
  onPress: () => void;
}

function ServiceShortcut({label, color, icon, onPress}: ServiceShortcutProps) {
  return (
    <Pressable onPress={onPress} style={styles.shortcutItem}>
      <View style={[styles.shortcutBox, {backgroundColor: color}]}>
        <MaterialCommunityIcons name={icon} size={28} color="#FFFFFF" />
      </View>
      <Text style={styles.shortcutLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#FFF7FC'},
  container: {padding: 16, paddingBottom: 26, gap: 16, backgroundColor: '#FFF7FC'},
  headerRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  brandRow: {flexDirection: 'row', alignItems: 'center', gap: 10},
  brandIcon: {width: 42, height: 42, borderRadius: 21, backgroundColor: '#EA3D96', alignItems: 'center', justifyContent: 'center'},
  brandName: {fontFamily: 'Poppins-Bold', fontSize: 34, color: '#EA3D96'},
  headerActions: {flexDirection: 'row', gap: 16},
  shortcutsRow: {flexDirection: 'row', justifyContent: 'space-between'},
  shortcutItem: {alignItems: 'center', width: '23%'},
  shortcutBox: {width: 82, height: 82, borderRadius: 20, alignItems: 'center', justifyContent: 'center'},
  shortcutLabel: {marginTop: 8, fontFamily: 'Poppins-SemiBold', fontSize: 14, color: '#334155'},
  sectionHeader: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 6},
  sectionTitle: {fontFamily: 'Poppins-Bold', fontSize: 42, color: '#111827', lineHeight: 46},
  sectionSubtitle: {fontFamily: 'Poppins-Medium', fontSize: 24, color: '#64748B'},
  seeAll: {fontFamily: 'Poppins-SemiBold', fontSize: 28, color: '#EA3D96'},
  matchCard: {height: 520, borderRadius: 32, padding: 16, justifyContent: 'space-between', overflow: 'hidden'},
  matchCardImage: {borderRadius: 32},
  matchTopRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  matchBadge: {paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, borderWidth: 1, borderColor: '#FFFFFF88'},
  matchBadgeText: {fontFamily: 'Poppins-SemiBold', color: '#FFFFFF', fontSize: 14},
  moreBtn: {width: 46, height: 46, borderRadius: 23, backgroundColor: '#FFFFFF33', alignItems: 'center', justifyContent: 'center'},
  matchName: {fontFamily: 'Poppins-Bold', fontSize: 50, color: '#FFFFFF'},
  matchMeta: {fontFamily: 'Poppins-SemiBold', fontSize: 18, color: '#FFFFFF', marginTop: 4},
  matchCaption: {fontFamily: 'Poppins-Medium', fontSize: 17, color: '#FFFFFF', marginTop: 10, maxWidth: '75%'},
  likeBtn: {position: 'absolute', right: 18, bottom: 22, width: 82, height: 82, borderRadius: 41, backgroundColor: '#EA3D96', alignItems: 'center', justifyContent: 'center'},
  playmateCard: {backgroundColor: '#FFFFFF', borderRadius: 24, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  playmateLeft: {flexDirection: 'row', alignItems: 'center', gap: 12},
  avatarWrap: {width: 80, flexDirection: 'row'},
  avatar: {width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: '#FFFFFF'},
  avatarOverlap: {marginLeft: -10},
  playmateTitle: {fontFamily: 'Poppins-Bold', fontSize: 26, color: '#1E293B'},
  playmateSub: {fontFamily: 'Poppins-Medium', fontSize: 18, color: '#64748B'},
  joinBtn: {backgroundColor: '#FCE7F3', borderRadius: 22, paddingHorizontal: 22, paddingVertical: 10},
  joinText: {fontFamily: 'Poppins-SemiBold', color: '#EA3D96', fontSize: 18},
  dummyWrap: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  dummyTitle: {fontFamily: 'Poppins-Bold', color: '#111827', fontSize: 32},
  dummySubtitle: {marginTop: 8, fontFamily: 'Poppins-Medium', color: '#64748B', fontSize: 16},
  profileWrap: {flex: 1, justifyContent: 'center', paddingHorizontal: 16, gap: 12},
  authCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#F4B8D7',
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    gap: 6
  },
  authLabel: {color: '#BE2F79', fontWeight: '600'},
  authValue: {color: '#111827', fontSize: 16, fontWeight: '700'},
  logoutButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#B00020',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  logoutText: {color: '#FFFFFF', fontWeight: '600'}
});
