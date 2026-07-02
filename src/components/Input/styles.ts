import { StyleSheet, Platform } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    display: 'flex',
    paddingTop: 12,
    paddingRight: 16,
    paddingBottom: 12,
    paddingLeft: 16,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: '#FAFAFA',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#e6e5e5',
    borderStyle: 'solid',
  },
  containerMultiline: {
    borderRadius: 16,
    alignItems: 'flex-start',
  },
  input: {
    flexGrow: 1,
    fontFamily: 'Lato_400Regular',
    fontSize: 16,
    lineHeight: 22,
    color: '#0F0F0F',
    paddingVertical: 0,
  },
  inputSingleLine: {
    height: Platform.OS === 'ios' ? 20 : 24,
  },
  inputMultiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  prefix: {
    height: 24,
    fontFamily: 'Lato_400Regular',
    fontSize: 16,
    lineHeight: 22,
    color: '#0F0F0F',
    marginRight: 4,
  },
});