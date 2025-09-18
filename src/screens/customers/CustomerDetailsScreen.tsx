import React from 'react';
import { View } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useAppSelector } from '@/store/useStoreHooks';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'CustomerDetails'>;

const CustomerDetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const customer = useAppSelector(s => s.customers.items.find(c => c.id === route.params.id));
  const leads = useAppSelector(s => s.leads.items.filter(l => l.customerId === route.params.id));

  if (!customer) return <View style={{ padding: 16 }}><Text>Customer not found</Text></View>;

  return (
    <View style={{ padding: 16, gap: 8 }}>
      <Text variant="titleLarge">{customer.name}</Text>
      <Text>{customer.email}</Text>
      {customer.phone ? <Text>{customer.phone}</Text> : null}
      {customer.company ? <Text>{customer.company}</Text> : null}
      <Button mode="contained" onPress={() => navigation.navigate('Leads', { customerId: customer.id })}>View Leads</Button>
      <Text variant="titleMedium">Leads: {leads.length}</Text>
    </View>
  );
};

export default CustomerDetailsScreen;


