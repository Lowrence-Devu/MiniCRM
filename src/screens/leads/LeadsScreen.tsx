import React, { useState } from 'react';
import { FlatList, View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, SegmentedButtons, Card, FAB, Chip, Surface, Avatar, IconButton } from 'react-native-paper';
import { useAppSelector } from '@/store/useStoreHooks';
import type { LeadStatus } from '@/types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation';
import RoleGate from '@/components/RoleGate';

type Props = NativeStackScreenProps<RootStackParamList, 'Leads'>;

const LeadsScreen: React.FC<Props> = ({ route }) => {
  const [filter, setFilter] = useState<LeadStatus | 'All'>('All');
  const all = useAppSelector(s => s.leads.items);
  const { isLoading } = useAppSelector(s => s.leads);
  const customers = useAppSelector(s => s.customers.items);
  const customerId = route.params?.customerId;
  const list = customerId ? all.filter(l => l.customerId === customerId) : all;
  const filtered = filter === 'All' ? list : list.filter(l => l.status === filter);

  const getStatusColor = (status: LeadStatus) => {
    const colors = {
      New: '#2196F3',
      Contacted: '#FF9800',
      Converted: '#4CAF50',
      Lost: '#F44336',
    };
    return colors[status];
  };

  const getStatusIcon = (status: LeadStatus) => {
    const icons = {
      New: 'star',
      Contacted: 'phone',
      Converted: 'check-circle',
      Lost: 'close-circle',
    };
    return icons[status];
  };

  const getCustomerName = (customerId: number) => {
    const customer = customers.find(c => c.id === customerId);
    return customer ? customer.name : 'Unknown Customer';
  };

  const LeadCard = ({ lead }: { lead: any }) => (
    <Card style={styles.leadCard} elevation={2}>
      <TouchableOpacity style={styles.cardTouchable}>
        <Card.Content style={styles.cardContent}>
          <View style={styles.leadHeader}>
            <View style={styles.leadInfo}>
              <Text variant="titleMedium" style={styles.leadTitle}>
                {lead.title}
              </Text>
              <Text variant="bodyMedium" style={styles.customerName}>
                {getCustomerName(lead.customerId)}
              </Text>
            </View>
            <Chip
              mode="outlined"
              icon={getStatusIcon(lead.status)}
              style={[styles.statusChip, { borderColor: getStatusColor(lead.status) }]}
              textStyle={{ color: getStatusColor(lead.status) }}
            >
              {lead.status}
            </Chip>
          </View>

          {lead.description && (
            <Text variant="bodySmall" style={styles.leadDescription} numberOfLines={2}>
              {lead.description}
            </Text>
          )}

          <View style={styles.leadFooter}>
            <View style={styles.valueContainer}>
              <Text variant="titleLarge" style={styles.leadValue}>
                ${lead.value.toLocaleString()}
              </Text>
              <Text variant="bodySmall" style={styles.valueLabel}>
                Lead Value
              </Text>
            </View>
            <View style={styles.dateContainer}>
              <Text variant="bodySmall" style={styles.dateText}>
                {new Date(lead.createdAt).toLocaleDateString()}
              </Text>
            </View>
          </View>
        </Card.Content>
      </TouchableOpacity>
    </Card>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <Avatar.Icon size={64} icon="chart-line" style={styles.emptyIcon} />
      <Text variant="titleMedium" style={styles.emptyTitle}>
        {isLoading ? 'Loading leads...' : 'No leads found'}
      </Text>
      <Text variant="bodyMedium" style={styles.emptySubtitle}>
        {isLoading ? 'Please wait while we fetch your leads' :
         filter === 'All' ? 'Add your first lead to get started' : `No ${filter.toLowerCase()} leads`}
      </Text>
    </View>
  );

  const filterButtons = [
    { value: 'All', label: 'All' },
    { value: 'New', label: 'New' },
    { value: 'Contacted', label: 'Contacted' },
    { value: 'Converted', label: 'Converted' },
    { value: 'Lost', label: 'Lost' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <Surface style={styles.header} elevation={2}>
        <Text variant="headlineSmall" style={styles.headerTitle}>
          {customerId ? 'Customer Leads' : 'Leads'}
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          {filtered.length} of {list.length} leads
        </Text>
      </Surface>

      {/* Filter Buttons */}
      <View style={styles.filterContainer}>
        <SegmentedButtons
          value={filter}
          onValueChange={v => setFilter(v as any)}
          buttons={filterButtons}
          style={styles.segmentedButtons}
        />
      </View>

      {/* Leads List */}
      <FlatList
        data={filtered}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => <LeadCard lead={item} />}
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
            // TODO: Navigate to add lead form
            console.log('Add lead pressed');
          }}
          label="Add Lead"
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
  filterContainer: {
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  segmentedButtons: {
    backgroundColor: '#F9FAFB',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 100,
  },
  leadCard: {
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
  leadHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  leadInfo: {
    flex: 1,
    marginRight: 12,
  },
  leadTitle: {
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  customerName: {
    color: '#6B7280',
  },
  statusChip: {
    backgroundColor: 'transparent',
  },
  leadDescription: {
    color: '#6B7280',
    marginBottom: 12,
    lineHeight: 20,
  },
  leadFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  valueContainer: {
    alignItems: 'flex-start',
  },
  leadValue: {
    fontWeight: 'bold',
    color: '#1F2937',
  },
  valueLabel: {
    color: '#6B7280',
    marginTop: 2,
  },
  dateContainer: {
    alignItems: 'flex-end',
  },
  dateText: {
    color: '#9CA3AF',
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

export default LeadsScreen;


