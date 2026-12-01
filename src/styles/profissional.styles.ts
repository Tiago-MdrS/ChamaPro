
import { StyleSheet } from 'react-native';

const BLUE = '#1769AA';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  content: {
    padding: 22,
    paddingBottom: 40,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#EAF3FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
  },

  profileHeader: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
  },

  photo: {
    width: 110,
    height: 110,
    borderRadius: 28,
    backgroundColor: '#EAF3FC',
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 28,
    backgroundColor: '#EAF3FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  name: {
    fontSize: 23,
    fontWeight: '800',
    color: '#17324D',
    marginTop: 16,
    textAlign: 'center',
  },

  category: {
    color: BLUE,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 7,
  },

  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },

  ratingText: {
    color: '#425466',
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 5,
  },

  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginTop: 18,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#17324D',
    marginBottom: 12,
  },

  description: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 22,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 13,
  },

  infoText: {
    color: '#425466',
    fontSize: 14,
    marginLeft: 10,
    flex: 1,
  },

  requestButton: {
    height: 54,
    backgroundColor: BLUE,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },

  requestButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  error: {
    color: '#D32F2F',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 15,
  },
});
