import { StyleSheet, Platform } from 'react-native';

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 34 : 24,
  },
  modalDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginHorizontal: -24, 
    marginBottom: 16,
  },
  footerDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginHorizontal: -24,
    marginTop: 24,
    marginBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    fontFamily: 'Lato_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: '#0F0F0F',
  },
  closeButton: {
    padding: 4,
  },
  formContainer: {
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },
  priceColumn: {
    flex: 3,
  },
  qtyColumn: {
    flex: 2,
  },
  containerInput: {
    borderRadius: 8,
    height: 120,
    alignItems: 'flex-start',
    paddingTop: 12,
    paddingBottom: 12,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: 999,
    height: 40,
    paddingHorizontal: 8,
  },
  quantityButton: {
    padding: 4,
  },
  quantityText: {
    fontFamily: 'Lato_400Regular',
    fontSize: 14,
    color: '#0F0F0F',
  },
 footer: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButton: {
    width: 48,
    height: 48,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E6E5E5',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAFAFA',
  },
  btnContainer: {
    flex: 1,
  },
});