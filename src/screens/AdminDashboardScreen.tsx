import { StyleSheet, View, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import Typography from '../components/Typography';

const MOCK_REPORTS = [
  { id: '1', postTitle: 'Fake News about road closure', reason: 'Misinformation', status: 'Pending' },
  { id: '2', postTitle: 'Abusive comment in park cleanup', reason: 'Harassment', status: 'Pending' },
];

const AdminDashboardScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.statRow}>
          <View style={styles.statCard}>
            <Typography variant="h1" color="#007AFF">12</Typography>
            <Typography variant="caption">Pending Posts</Typography>
          </View>
          <View style={styles.statCard}>
            <Typography variant="h1" color="#007AFF">5</Typography>
            <Typography variant="caption">Active Reports</Typography>
          </View>
        </View>

        <Typography variant="h2" style={styles.sectionTitle}>Recent Reports</Typography>
        {MOCK_REPORTS.map((report) => (
          <View key={report.id} style={styles.reportCard}>
            <Typography variant="h3" style={styles.reportTitle}>{report.postTitle}</Typography>
            <Typography variant="body" color="#ff3b30" style={{ marginTop: 4 }}>Reason: {report.reason}</Typography>
            <View style={styles.reportFooter}>
              <Typography variant="caption">{report.status}</Typography>
              <View style={styles.actions}>
                <TouchableOpacity style={styles.approveButton}>
                  <Typography variant="caption" color="#fff" style={{ fontWeight: '600' }}>Keep</Typography>
                </TouchableOpacity>
                <TouchableOpacity style={styles.rejectButton}>
                  <Typography variant="caption" color="#fff" style={{ fontWeight: '600' }}>Remove</Typography>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate('SourceManagement')}
        >
          <Typography variant="bodyBold" color="#fff">Manage News Sources</Typography>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 20,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    flex: 0.48,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  statValue: {
    color: '#007AFF',
  },
  statLabel: {
    color: '#666',
    marginTop: 4,
  },
  sectionTitle: {
    color: '#333',
    marginBottom: 12,
  },
  reportCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  reportTitle: {
    color: '#333',
  },
  reportReason: {
    color: '#ff3b30',
    marginTop: 4,
  },
  reportFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  reportStatus: {
    color: '#999',
    textTransform: 'uppercase',
  },
  actions: {
    flexDirection: 'row',
  },
  approveButton: {
    backgroundColor: '#34c759',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    marginRight: 8,
  },
  rejectButton: {
    backgroundColor: '#ff3b30',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  actionText: {
    color: '#fff',
    fontWeight: '600',
  },
  menuButton: {
    backgroundColor: '#333',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  menuButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default AdminDashboardScreen;
