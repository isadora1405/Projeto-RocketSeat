import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
  },
  header: {
    height: 64,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Lato_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: '#0F0F0F',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginHorizontal: -20,
  },
  contentContainer: {
    paddingVertical: 24,
    gap: 24,
  },
  sectionList: {
    gap: 16,
  },
  sectionTitle: {
    fontFamily: 'Lato_400Regular',
    fontSize: 12,
    lineHeight: 18,
    color: '#676767',
    marginBottom: 16,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#A1A2A1', 
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#6A46EB',
    borderColor: '#6A46EB',
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#A1A2A1',
  },
  radioSelected: {
    borderColor: '#6A46EB',
    borderWidth: 6,
  },
  radioText: {
    fontFamily: 'Lato_400Regular',
    fontSize: 16,
    lineHeight: 22,
    color: '#4A4A4A',
  },
  footer: {
    paddingTop: 20,
    paddingBottom: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  buttonContainer: {
    flex: 1,
  }
});