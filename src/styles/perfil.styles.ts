
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
    padding: 24,
    paddingTop: 65,
  },

  header: {
    alignItems: 'center',
    marginBottom: 40,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#1769AA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#15324F',
  },

  description: {
    fontSize: 14,
    color: '#68778A',
    marginTop: 8,
  },

  email: {
    fontSize: 14,
    color: '#1769AA',
    marginTop: 12,
  },

  options: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
  },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    gap: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF1F5',
  },

  optionText: {
    fontSize: 15,
    color: '#15324F',
    fontWeight: '500',
  },

  logoutButton: {
    height: 54,
    backgroundColor: '#D94343',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 35,
  },

  logoutText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
