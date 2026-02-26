import React from 'react';
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {navigateToService, useAuth} from '@dogapp/shared-core';
import {DomainBottomMenu} from '@dogapp/shared-ui';

type FeedTab = 'home' | 'explore' | 'message' | 'profile';

export function FeedHomeScreen() {
  const {user, logout} = useAuth();
  const [activeTab, setActiveTab] = React.useState<FeedTab>('home');

  if (activeTab !== 'home') {
    if (activeTab === 'profile') {
      return (
        <View style={styles.screen}>
          <View style={styles.profileWrap}>
            <Text style={styles.workingTitle}>PROFILE</Text>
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
            onPress={key => setActiveTab(key as FeedTab)}
            items={[
              {key: 'home', label: 'Home', icon: 'home'},
              {key: 'explore', label: 'Explore', icon: 'compass-outline'},
              {key: 'message', label: 'Message', icon: 'message-outline'},
              {key: 'profile', label: 'Profile', icon: 'account-outline'}
            ]}
          />
        </View>
      );
    }

    return (
      <View style={styles.screen}>
        <View style={styles.workingWrap}>
          <Text style={styles.workingTitle}>{activeTab.toUpperCase()}</Text>
          <Text style={styles.workingSub}>This screen is working.</Text>
        </View>
        <DomainBottomMenu
          activeKey={activeTab}
          onPress={key => setActiveTab(key as FeedTab)}
          items={[
            {key: 'home', label: 'Home', icon: 'home'},
            {key: 'explore', label: 'Explore', icon: 'compass-outline'},
            {key: 'message', label: 'Message', icon: 'message-outline'},
            {key: 'profile', label: 'Profile', icon: 'account-outline'}
          ]}
        />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ImageBackground source={{uri: 'https://placehold.co/900x1600/png'}} style={styles.hero}>
        <View style={styles.overlay}>
          <View style={styles.servicesRow}>
            <ServiceCircle label="FEED" color="#19E61E" icon="newspaper-variant-outline" onPress={() => navigateToService('feed')} />
            <ServiceCircle label="DATING" color="#EA3D96" icon="paw" onPress={() => navigateToService('dating')} />
            <ServiceCircle label="SHOP" color="#3D7EEB" icon="storefront-outline" onPress={() => navigateToService('shop')} />
            <ServiceCircle label="HEALTH" color="#FF7F1A" icon="shield-plus-outline" onPress={() => navigateToService('health')} />
          </View>
          {/* <View style={styles.topRow}>
            <Text style={styles.forYou}>For You</Text>
            <View style={styles.topIcons}>
              <MaterialCommunityIcons name="magnify" size={22} color="#FFFFFF" />
              <MaterialCommunityIcons name="bell-outline" size={22} color="#FFFFFF" />
            </View>
          </View> */}


          <View style={styles.captionBlock}>
            <View style={styles.featureChip}>
              <Text style={styles.featureChipText}>FEATURED ITEM</Text>
              <Text style={styles.featureName}>Kong Rubber Bone</Text>
            </View>
            <Text style={styles.username}>@GoldieMax</Text>
            <Text style={styles.caption}>Testing out the new indestructible rubber bone from Dog Shop.</Text>
          </View>
        </View>
      </ImageBackground>

      <DomainBottomMenu
        activeKey={activeTab}
        onPress={key => setActiveTab(key as FeedTab)}
        items={[
          {key: 'home', label: 'Home', icon: 'home'},
          {key: 'explore', label: 'Explore', icon: 'compass-outline'},
          {key: 'message', label: 'Message', icon: 'message-outline'},
          {key: 'profile', label: 'Profile', icon: 'account-outline'}
        ]}
      />
    </View>
  );
}

interface ServiceCircleProps {
  label: string;
  color: string;
  icon: string;
  onPress: () => void;
}

function ServiceCircle({label, color, icon, onPress}: ServiceCircleProps) {
  return (
    <Pressable style={styles.serviceItem} onPress={onPress}>
      <View style={[styles.serviceCircle, {backgroundColor: color}]}>
        <MaterialCommunityIcons name={icon} size={18} color="#FFFFFF" />
      </View>
      <Text style={styles.serviceLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#0B0F19'},
  hero: {flex: 1},
  overlay: {flex: 1, paddingTop: 28, paddingHorizontal: 16, justifyContent: 'space-between', backgroundColor: '#00000055'},
  topRow: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  forYou: {fontFamily: 'Poppins-Bold', color: '#FFFFFF', fontSize: 22},
  topIcons: {flexDirection: 'row', gap: 14},
  servicesRow: {flexDirection: 'row', justifyContent: 'space-between', marginTop: 14},
  serviceItem: {alignItems: 'center'},
  serviceCircle: {width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center'},
  serviceLabel: {marginTop: 6, color: '#FFFFFF', fontFamily: 'Poppins-SemiBold', fontSize: 11},
  captionBlock: {paddingBottom: 24},
  featureChip: {backgroundColor: '#2D6AE3', borderRadius: 20, alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 10, marginBottom: 10},
  featureChipText: {fontFamily: 'Poppins-SemiBold', color: '#CFE0FF', fontSize: 12},
  featureName: {fontFamily: 'Poppins-Bold', color: '#FFFFFF', fontSize: 16},
  username: {fontFamily: 'Poppins-Bold', color: '#FFFFFF', fontSize: 30},
  caption: {fontFamily: 'Poppins-Medium', color: '#FFFFFF', fontSize: 15},
  workingWrap: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  workingTitle: {fontFamily: 'Poppins-Bold', color: '#FFFFFF', fontSize: 34},
  workingSub: {marginTop: 8, fontFamily: 'Poppins-Medium', color: '#C2CAD9', fontSize: 16},
  profileWrap: {flex: 1, justifyContent: 'center', paddingHorizontal: 16, gap: 12},
  authCard: {
    backgroundColor: '#152238',
    borderColor: '#2A446D',
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    gap: 6
  },
  authLabel: {color: '#89B7F5', fontWeight: '600'},
  authValue: {color: '#FFFFFF', fontSize: 16, fontWeight: '700'},
  logoutButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#B00020',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  logoutText: {color: '#FFFFFF', fontWeight: '600'}
});
