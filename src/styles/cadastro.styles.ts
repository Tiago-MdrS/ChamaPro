
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  keyboard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scroll: {
    flexGrow: 1,
  },

  container: {
    flex: 1,
    paddingHorizontal: 26,
    paddingTop: 55,
    paddingBottom: 35,
  },

  backButton: {
    width: 42,
    height: 42,
    justifyContent: 'center',
    marginBottom: 15,
  },

  header: {
    alignItems: 'center',
    marginBottom: 30,
  },

  logoIcon: {
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: '#1769AA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  logo: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#142B45',
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 5,
  },

  form: {
    width: '100%',
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#142B45',
    marginBottom: 12,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#26384A',
    marginTop: 15,
    marginBottom: 8,
  },

  inputContainer: {
    height: 52,
    borderWidth: 1,
    borderColor: '#DCE3EA',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    backgroundColor: '#F9FBFD',
    gap: 10,
  },

  input: {
    flex: 1,
    height: '100%',
    fontSize: 14,
    color: '#26384A',
  },

  registerButton: {
    height: 54,
    backgroundColor: '#1769AA',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
  },

  disabledButton: {
    opacity: 0.7,
  },

  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    marginTop: 25,
  },

  loginText: {
    fontSize: 14,
    color: '#666666',
  },

  loginLink: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1769AA',
  },
});
