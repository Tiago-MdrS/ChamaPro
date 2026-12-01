
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  center: {
    flex: 1,
    backgroundColor: '#F5F8FC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 12,
    color: '#68778A',
    fontSize: 14,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#15324F',
  },

  subtitle: {
    fontSize: 14,
    color: '#68778A',
    marginTop: 6,
    marginBottom: 20,
  },

  list: {
    paddingBottom: 30,
  },

  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E6EDF5',
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#EAF3FC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profissionalInfo: {
    flex: 1,
    marginLeft: 12,
  },

  profissionalNome: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#15324F',
  },

  categoria: {
    fontSize: 13,
    color: '#68778A',
    marginTop: 3,
  },

  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },

  divider: {
    height: 1,
    backgroundColor: '#E8EDF3',
    marginVertical: 15,
  },

  label: {
    fontSize: 12,
    color: '#68778A',
    fontWeight: '600',
  },

  descricao: {
    fontSize: 14,
    color: '#15324F',
    marginTop: 5,
    marginBottom: 14,
    lineHeight: 21,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
  },

  infoText: {
    flex: 1,
    fontSize: 12,
    color: '#68778A',
    marginLeft: 7,
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#15324F',
    marginTop: 15,
    textAlign: 'center',
  },

  emptyDescription: {
    fontSize: 14,
    color: '#68778A',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 21,
  },
});
