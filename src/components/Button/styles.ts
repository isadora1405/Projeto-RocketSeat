import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6A46EB',
    height: 48,
    paddingHorizontal: 24,
    borderRadius: 999,
    gap: 8,
  },
  title: {
    color: '#FFFFFF',
    fontFamily: 'Lato_700Bold',
    fontSize: 14,
    lineHeight: 20,
  },
  outlineButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAFAFA',
    height: 48,
    paddingHorizontal: 24,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E6E5E5',
    gap: 8,
  },
  outlineTitle: {
    color: '#6A46EB',
    fontFamily: 'Lato_700Bold',
    fontSize: 14,
    lineHeight: 20,
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E6E5E5',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAFAFA',
  },
});