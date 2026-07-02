import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 16,
  },
  textContainer: {
    gap: 2,
  },
  title: {
    fontFamily: 'Lato_700Bold',
    fontSize: 18,
    lineHeight: 26,
    color: '#6A46EB',
  },
  subtitle: {
    fontFamily: 'Lato_400Regular',
    fontSize: 14,
    lineHeight: 20,
    color: '#676767',
  },
});