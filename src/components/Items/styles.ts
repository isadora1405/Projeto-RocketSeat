import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  title: {
    fontFamily: 'Lato_700Bold',
    fontSize: 16,
    lineHeight: 22,
    color: '#0F0F0F',
    flex: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  client: {
    fontFamily: 'Lato_400Regular',
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4A4A',
  },
  price: {
    fontFamily: 'Lato_700Bold',
    fontSize: 16,
    lineHeight: 22,
    color: '#0F0F0F',
  },
  currency: {
    fontFamily: 'Lato_400Regular',
    fontSize: 12,
    lineHeight: 18, 
    color: '#0F0F0F'
  },
});