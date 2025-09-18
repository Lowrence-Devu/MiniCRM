import React from 'react';
import { ScrollView, View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { Text, Card, Surface, ProgressBar, Chip, IconButton, Divider } from 'react-native-paper';
import { useAppSelector } from '@/store/useStoreHooks';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '@/utils/theme';

const { width } = Dimensions.get('window');

const DashboardScreen: React.FC = () => {
  const leads = useAppSelector(s => s.leads.items);
  const customers = useAppSelector(s => s.customers.items);

  const dataByStatus = ['New', 'Contacted', 'Converted', 'Lost'].map(status => ({
    x: status,
    y: leads.filter(l => l.status === status).length,
  }));

  const totalValue = leads.reduce((sum, l) => sum + l.value, 0);
  const totalLeads = leads.length;
  const conversionRate = totalLeads > 0 ? (dataByStatus[2].y / totalLeads) * 100 : 0;

  const statusColors = {
    New: theme.colors.info,
    Contacted: theme.colors.warning, 
    Converted: theme.colors.success,
    Lost: theme.colors.error
  };

  const StatCard = ({ title, value, subtitle, icon, color, gradient }: any) => (
    <Card style={[styles.statCard, { backgroundColor: color }]} elevation={4}>
      <LinearGradient
        colors={gradient}
        style={styles.gradientCard}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.statContent}>
          <View style={styles.statHeader}>
            <Text style={styles.statTitle}>{title}</Text>
            <IconButton icon={icon} iconColor="white" size={24} />
          </View>
          <Text style={styles.statValue}>{value}</Text>
          <Text style={styles.statSubtitle}>{subtitle}</Text>
        </View>
      </LinearGradient>
    </Card>
  );

  const StatusItem = ({ status, count, color }: any) => (
    <View style={styles.statusItem}>
      <View style={[styles.statusDot, { backgroundColor: color }]} />
      <Text style={styles.statusText}>{status}</Text>
      <Text style={styles.statusCount}>{count}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="headlineLarge" style={styles.headerTitle}>
          Dashboard
        </Text>
        <Text variant="bodyLarge" style={styles.headerSubtitle}>
          Welcome back! Here's your overview
        </Text>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <StatCard
          title="Total Leads"
          value={totalLeads}
          subtitle="Active opportunities"
          icon="trending-up"
          color={theme.colors.primary}
          gradient={theme.gradients.primary}
        />
        <StatCard
          title="Total Value"
          value={`$${totalValue.toLocaleString()}`}
          subtitle="Pipeline value"
          icon="currency-usd"
          color={theme.colors.success}
          gradient={theme.gradients.success}
        />
        <StatCard
          title="Customers"
          value={customers.length}
          subtitle="Active clients"
          icon="account-group"
          color={theme.colors.warning}
          gradient={theme.gradients.sunset}
        />
        <StatCard
          title="Conversion"
          value={`${conversionRate.toFixed(1)}%`}
          subtitle="Success rate"
          icon="chart-line"
          color={theme.colors.error}
          gradient={theme.gradients.pink}
        />
      </View>

      {/* Leads Overview */}
      <Card style={styles.overviewCard} elevation={2}>
        <Card.Content>
          <View style={styles.cardHeader}>
            <Text variant="titleLarge" style={styles.cardTitle}>
              Leads Overview
            </Text>
            <Chip mode="outlined" compact>
              {totalLeads} Total
            </Chip>
          </View>
          
          <View style={styles.statusContainer}>
            {dataByStatus.map((item, index) => (
              <StatusItem
                key={item.x}
                status={item.x}
                count={item.y}
                color={statusColors[item.x as keyof typeof statusColors]}
              />
            ))}
          </View>

          <Divider style={styles.divider} />

          <View style={styles.progressSection}>
            <Text variant="bodyMedium" style={styles.progressLabel}>
              Conversion Progress
            </Text>
            <ProgressBar
              progress={conversionRate / 100}
              color="#4CAF50"
              style={styles.progressBar}
            />
            <Text variant="bodySmall" style={styles.progressText}>
              {conversionRate.toFixed(1)}% of leads converted
            </Text>
          </View>
        </Card.Content>
      </Card>

      {/* Quick Actions */}
      <Card style={styles.actionsCard} elevation={2}>
        <Card.Content>
          <Text variant="titleLarge" style={styles.cardTitle}>
            Quick Actions
          </Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionItem} onPress={() => {}}>
              <Surface style={styles.actionSurface} elevation={1}>
                <IconButton icon="account-plus" size={32} iconColor="#6366F1" />
                <Text variant="bodySmall">Add Customer</Text>
              </Surface>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionItem} onPress={() => {}}>
              <Surface style={styles.actionSurface} elevation={1}>
                <IconButton icon="plus-circle" size={32} iconColor="#10B981" />
                <Text variant="bodySmall">New Lead</Text>
              </Surface>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionItem} onPress={() => {}}>
              <Surface style={styles.actionSurface} elevation={1}>
                <IconButton icon="chart-bar" size={32} iconColor="#F59E0B" />
                <Text variant="bodySmall">Reports</Text>
              </Surface>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionItem} onPress={() => {}}>
              <Surface style={styles.actionSurface} elevation={1}>
                <IconButton icon="cog" size={32} iconColor="#6B7280" />
                <Text variant="bodySmall">Settings</Text>
              </Surface>
            </TouchableOpacity>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.gray50,
  },
  header: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  headerTitle: {
    fontWeight: 'bold',
    color: theme.colors.gray800,
  },
  headerSubtitle: {
    color: theme.colors.gray500,
    marginTop: theme.spacing.xs,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.md,
  },
  statCard: {
    width: (width - 44) / 2,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
  },
  gradientCard: {
    padding: theme.spacing.md,
  },
  statContent: {
    flex: 1,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statTitle: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
    opacity: 0.9,
  },
  statValue: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statSubtitle: {
    color: 'white',
    fontSize: 12,
    opacity: 0.8,
  },
  overviewCard: {
    margin: 16,
    borderRadius: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontWeight: 'bold',
    color: '#1F2937',
  },
  statusContainer: {
    gap: 12,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  statusText: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
  },
  statusCount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  divider: {
    marginVertical: 16,
  },
  progressSection: {
    marginTop: 8,
  },
  progressLabel: {
    color: '#6B7280',
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  progressText: {
    color: '#6B7280',
    textAlign: 'center',
  },
  actionsCard: {
    margin: 16,
    marginTop: 0,
    borderRadius: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  actionItem: {
    alignItems: 'center',
    minWidth: 70,
  },
  actionSurface: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    minWidth: 70,
  },
});

export default DashboardScreen;


