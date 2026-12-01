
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
    paddingHorizontal: 28,
    paddingTop: 65,
    paddingBottom: 35,
    justifyContent: 'center',
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 45,
  },

  logoIcon: {
    width: 76,
    height: 76,
    borderRadius: 22,
    backgroundColor: '#1769AA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#142B45',
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 6,
  },

  form: {
    width: '100%',
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#142B45',
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: '#777777',
    marginBottom: 28,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#26384A',
    marginBottom: 9,
    marginTop: 16,
  },

  inputContainer: {
    height: 54,
    borderWidth: 1,
    borderColor: '#DCE3EA',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    backgroundColor: '#F9FBFD',
    gap: 10,
  },

  input: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    color: '#26384A',
  },

  forgotButton: {
    alignSelf: 'flex-end',
    marginTop: 15,
    marginBottom: 25,
  },

  forgotText: {
    color: '#1769AA',
    fontSize: 13,
    fontWeight: '600',
  },

  loginButton: {
    height: 54,
    backgroundColor: '#1769AA',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  disabledButton: {
    opacity: 0.7,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  footerText: {
    textAlign: 'center',
    color: '#555555',
    fontSize: 14,
    marginTop: 28,
  },

  registerInfo: {
    textAlign: 'center',
    color: '#888888',
    fontSize: 12,
    marginTop: 7,
  },
});
