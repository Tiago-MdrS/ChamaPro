
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },

  content: {
    padding: 24,
    paddingTop: 55,
    paddingBottom: 45,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: '#F5F8FC',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },

  loadingText: {
    fontSize: 14,
    color: '#68778A',
  },

  errorText: {
    fontSize: 16,
    color: '#15324F',
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 25,
  },

  backButtonText: {
    fontSize: 15,
    color: '#15324F',
  },

  backText: {
    color: '#1769AA',
    fontWeight: 'bold',
    marginTop: 15,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#15324F',
  },

  subtitle: {
    fontSize: 14,
    color: '#68778A',
    marginTop: 8,
    marginBottom: 25,
    lineHeight: 21,
  },

  professionalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 25,
    gap: 13,
  },

  professionalIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#1769AA',
    justifyContent: 'center',
    alignItems: 'center',
  },

  professionalInfo: {
    flex: 1,
  },

  professionalName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#15324F',
  },

  professionalCategory: {
    fontSize: 13,
    color: '#68778A',
    marginTop: 5,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#26384A',
    marginBottom: 9,
    marginTop: 16,
  },

  input: {
    minHeight: 52,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE3EA',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#26384A',
  },

  textArea: {
    height: 125,
    paddingTop: 14,
  },

  counter: {
    textAlign: 'right',
    fontSize: 11,
    color: '#888888',
    marginTop: 5,
  },

  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF3FB',
    padding: 13,
    borderRadius: 10,
    marginTop: 22,
    gap: 9,
  },

  locationText: {
    flex: 1,
    fontSize: 12,
    color: '#42627F',
    lineHeight: 18,
  },

  submitButton: {
    height: 55,
    backgroundColor: '#1769AA',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 25,
  },

  disabledButton: {
    opacity: 0.7,
  },

  submitButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  disclaimer: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'center',
    marginTop: 14,
  },
});
