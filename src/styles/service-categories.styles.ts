
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  categories: {
    paddingHorizontal: 17,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  category: {
    width: '24%',
    alignItems: 'center',
    marginBottom: 19,
  },

  categoryIcon: {
    width: 61,
    height: 61,
    borderRadius: 18,
    backgroundColor: '#EAF3FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryName: {
    fontSize: 10,
    color: '#425466',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
  },
});
