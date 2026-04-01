export type MenuItem = {
  id: string;
  name: string;
  price: number;
};

export type CartItem = MenuItem & {
  qty: number;
};
