import React from 'react';
import {Pressable, ScrollView, Text, View, StyleSheet} from 'react-native';
import {useAuth} from '@dogapp/shared-core';
import {DealCard, DomainBottomMenu, GreetingHeader, ProductCard, SearchPillInput} from '@dogapp/shared-ui';
import {ShopShortcutRow} from '../../components/ShopShortcutRow';
import {useProducts} from '../../hooks/useProducts';

type ShopTab = 'home' | 'explore' | 'orders' | 'profile';

export function ShopHomeScreen() {
  const {user, logout} = useAuth();
  const [activeTab, setActiveTab] = React.useState<ShopTab>('home');
  const products = useProducts();

  if (activeTab !== 'home') {
    if (activeTab === 'profile') {
      return (
        <View style={styles.screen}>
          <View style={styles.profileWrap}>
            <GreetingHeader title="PROFILE" subtitle="Shop Module" />
            <View style={styles.authCard}>
              <Text style={styles.authLabel}>DogSupp authenticated user</Text>
              <Text style={styles.authValue}>{user?.mobileNumber ?? 'Unknown mobile number'}</Text>
              <Pressable style={styles.logoutButton} onPress={logout}>
                <Text style={styles.logoutText}>Logout All</Text>
              </Pressable>
            </View>
          </View>
          <DomainBottomMenu
            activeKey={activeTab}
            onPress={key => setActiveTab(key as ShopTab)}
            items={[
              {key: 'home', label: 'Home', icon: 'home'},
              {key: 'explore', label: 'Explore', icon: 'compass-outline'},
              {key: 'orders', label: 'Orders', icon: 'clipboard-list-outline'},
              {key: 'profile', label: 'Profile', icon: 'account-outline'}
            ]}
          />
        </View>
      );
    }

    return (
      <View style={styles.screen}>
        <View style={styles.dummyWrap}>
          <GreetingHeader title={activeTab.toUpperCase()} subtitle="Shop Module" />
        </View>
        <DomainBottomMenu
          activeKey={activeTab}
          onPress={key => setActiveTab(key as ShopTab)}
          items={[
            {key: 'home', label: 'Home', icon: 'home'},
            {key: 'explore', label: 'Explore', icon: 'compass-outline'},
            {key: 'orders', label: 'Orders', icon: 'clipboard-list-outline'},
            {key: 'profile', label: 'Profile', icon: 'account-outline'}
          ]}
        />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <GreetingHeader title="Buddy's Human" subtitle="Good morning," />
        <ShopShortcutRow />
        <SearchPillInput placeholder="Search for products, playmates, or vets" />
        <DealCard imageUrl="https://placehold.co/600x900/png" title="Fresh Organic Turkey & Peas" />
        <View style={styles.grid}>
          {products.map(product => (
            <ProductCard
              key={product.id}
              imageUrl={product.imageUrl}
              brand={product.brand}
              name={product.name}
              price={product.price}
            />
          ))}
        </View>
      </ScrollView>
      <DomainBottomMenu
        activeKey={activeTab}
        onPress={key => setActiveTab(key as ShopTab)}
        items={[
          {key: 'home', label: 'Home', icon: 'home'},
          {key: 'explore', label: 'Explore', icon: 'compass-outline'},
          {key: 'orders', label: 'Orders', icon: 'clipboard-list-outline'},
          {key: 'profile', label: 'Profile', icon: 'account-outline'}
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#FFFFFF'},
  container: {padding: 16, paddingBottom: 32, gap: 16},
  authCard: {
    backgroundColor: '#ECF4FF',
    borderColor: '#BAD4F8',
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    gap: 6
  },
  authLabel: {
    color: '#145A9E',
    fontWeight: '600'
  },
  authValue: {
    color: '#0F2238',
    fontSize: 16,
    fontWeight: '700'
  },
  logoutButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#145A9E',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  logoutText: {
    color: '#FFFFFF',
    fontWeight: '600'
  },
  profileWrap: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 16
  },
  grid: {flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap'},
  dummyWrap: {flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16}
});
