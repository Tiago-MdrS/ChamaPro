
import { StyleSheet } from 'react-native';

const BLUE = '#1769AA';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  header: {
    paddingHorizontal: 22,
    paddingTop: 60,
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#17324D',
  },

  subtitle: {
    fontSize: 15,
    color: '#718096',
    marginTop: 10,
  },

  list: {
    padding: 20,
    paddingBottom: 35,
  },

  loading: {
    marginTop: 40,
  },

  error: {
    margin: 22,
    color: '#D32F2F',
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E9EEF3',
  },

  professionalInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  photo: {
    width: 76,
    height: 76,
    borderRadius: 18,
    backgroundColor: '#EAF3FC',
  },

  avatar: {
    width: 76,
    height: 76,
    borderRadius: 18,
    backgroundColor: '#EAF3FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  details: {
    flex: 1,
    marginLeft: 14,
  },

  name: {
    fontSize: 17,
    fontWeight: '800',
    color: '#17324D',
  },

  category: {
    color: BLUE,
    fontWeight: '700',
    marginTop: 4,
  },

  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
  },

  ratingValue: {
    color: '#425466',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },

  ratingCount: {
    color: '#718096',
    fontSize: 12,
    marginLeft: 5,
  },

  description: {
    color: '#718096',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 16,
  },

  location: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },

  locationText: {
    color: '#718096',
    fontSize: 12,
    marginLeft: 5,
  },

  buttons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },

  profileButton: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: BLUE,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  requestButton: {
    flex: 1,
    height: 44,
    backgroundColor: BLUE,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileButtonText: {
    color: BLUE,
    fontWeight: '700',
    fontSize: 13,
  },

  requestButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },

  emptyState: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#17324D',
    marginTop: 12,
  },

  emptyText: {
    fontSize: 13,
    color: '#718096',
    textAlign: 'center',
    marginTop: 8,
  },
});
