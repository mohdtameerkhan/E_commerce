import { RootState } from '../../app/store'

export const selectCartCount = (state: RootState) => {

  return state.cart.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

};