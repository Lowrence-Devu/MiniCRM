import React, { useEffect, useState } from 'react';
import { FlatList, View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, TextInput, Card, FAB, Avatar, Chip, Surface, IconButton } from 'react-native-paper';
import RoleGate from '@/components/RoleGate';
import { useAppDispatch, useAppSelector } from '@/store/useStoreHooks';
import { fetchCustomers } from '@/store/slices/customersSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Customers'>;

const CustomersScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { items, isLoading } = useAppSelector(s => s.customers);
  const [query, setQuery] = useState('');

  useEffect(() => {
    dispatch(fetchCustomers());
  }, [dispatch]);

  const filtered = items.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.email.toLowerCase().includes(query.toLowerCase())
  );

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const CustomerCard = ({ customer }: { customer: any }) => (
    <Card style={styles.customerCard} elevation={2}>
      <TouchableOpacity
        onPress={() => navigation.navigate('CustomerDetails', { id: customer.id })}
        style={styles.cardTouchable}
      >
        <Card.Content style={styles.cardContent}>
          <View style={styles.customerHeader}>
            <Avatar.Text 
              size={48} 
              label={getInitials(customer.name)}
              style={styles.avatar}
            />
            <View style={styles.customerInfo}>
              <Text variant="titleMedium" style={styles.customerName}>
                {customer.name}
              </Text>
              <Text variant="bodyMedium" style={styles.customerEmail}>
                {customer.email}
              </Text>
              {customer.company && (
                <Chip mode="outlined" compact style={styles.companyChip}>
                  {customer.company}
                </Chip>
              )}
            </View>
            <IconButton
              icon="chevron-right"
              size={20}
              iconColor="#9CA3AF"
            />
          </View>
          
          {customer.phone && (
            <View style={styles.contactInfo}>
              <Text variant="bodySmall" style={styles.contactLabel}>
                Phone: {customer.phone}
              </Text>
            </View>
          )}
        </Card.Content>
      </TouchableOpacity>
    </Card>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <Avatar.Icon size={64} icon="account-group" style={styles.emptyIcon} />
      <Text variant="titleMedium" style={styles.emptyTitle}>
        {isLoading ? 'Loading customers...' : 'No customers found'}
      </Text>
      <Text variant="bodyMedium" style={styles.emptySubtitle}>
        {isLoading ? 'Please wait while we fetch your customers' : 
         query ? 'Try adjusting your search' : 'Add your first customer to get started'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <Surface style={styles.header} elevation={2}>
        <Text variant="headlineSmall" style={styles.headerTitle}>
          Customers
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          {filtered.length} of {items.length} customers
        </Text>
      </Surface>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search customers..."
          value={query}
          onChangeText={setQuery}
          mode="outlined"
          style={styles.searchInput}
          left={<TextInput.Icon icon="magnify" />}
          right={query ? <TextInput.Icon icon="close" onPress={() => setQuery('')} /> : null}
        />
      </View>

      {/* Customer List */}
      <FlatList
        data={filtered}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => <CustomerCard customer={item} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={EmptyState}
      />

      {/* Add Button */}
      <RoleGate allow="Admin">
        <FAB
          icon="plus"
          style={styles.fab}
          onPress={() => {
            // TODO: Navigate to add customer form
            console.log('Add customer pressed');
          }}
          label="Add Customer"
        />
      </RoleGate>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    padding: 20,
    paddingBottom: 16,
    backgroundColor: 'white',
  },
  headerTitle: {
    fontWeight: 'bold',
    color: '#1F2937',
  },
  headerSubtitle: {
    color: '#6B7280',
    marginTop: 4,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  searchInput: {
    backgroundColor: '#F9FAFB',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 100,
  },
  customerCard: {
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: 'white',
  },
  cardTouchable: {
    borderRadius: 16,
  },
  cardContent: {
    padding: 16,
  },
  customerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    backgroundColor: '#6366F1',
    marginRight: 12,
  },
  customerInfo: {
    flex: 1,
  },
  customerName: {
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  customerEmail: {
    color: '#6B7280',
    marginBottom: 8,
  },
  companyChip: {
    alignSelf: 'flex-start',
  },
  contactInfo: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  contactLabel: {
    color: '#6B7280',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    backgroundColor: '#E5E7EB',
    marginBottom: 16,
  },
  emptyTitle: {
    color: '#6B7280',
    marginBottom: 8,
  },
  emptySubtitle: {
    color: '#9CA3AF',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#6366F1',
  },
});

export default CustomersScreen;


