import type { ObjectId } from "mongodb";

export interface Product {
  _id: string;
  id: string;
  quantity?: number;
  isClearance: boolean;
  category: ProductCategory;
  isNew: boolean;
  url: string;
  reviews: Review;
  nameWithoutBrand: string;
  name: string;
  images: Images;
  sizesAvailable: SizesAvailable;
  colors: Color[];
  descriptionHtmlSimple: string;
  suggestedRetailPrice: number;
  brand: Brand;
  listPrice: number;
  finalPrice: number;
}

export type ProductCategory =
  | "tents"
  | "backpacks"
  | "sleeping-bags"
  | "hammocks";

export interface Review {
  reviewsUrl: string;
  reviewCount: number;
  averageRating: number;
}

export interface Images {
  primarySmall: string;
  primaryMedium: string;
  primaryLarge: string;
  primaryExtraLarge: string;
  extraImages: ExtraImage[];
}

export interface ExtraImage {
  title: string;
  src: string;
}

export interface SizesAvailable {
  zipper: string[];
  size: string[];
}

export interface Color {
  colorCode: string;
  colorName: string;
  colorChipImageSrc: string;
  colorPreviewImageSrc: string;
}
export interface Brand {
  id: string;
  url: string;
  productsUrl: string;
  logoSrc: string;
  name: string;
}

// User schema
export interface User {
  _id: ObjectId;
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  address?: Address;
  phoneNumbers?: PhoneNumber[];
  cart?: CartItem[];
  createdAt: Date;
  modifiedAt: Date;
}

export interface UserStore {
  isLoggedIn: boolean;
  user?: {
    name: string;
    email: string;
    _id: string;
  };
  token: string;
}

export const USStates = [
  "AL",
  "AK",
  "AZ",
  "AR",
  "CA",
  "CO",
  "CT",
  "DE",
  "DC",
  "FL",
  "GA",
  "HI",
  "ID",
  "IL",
  "IN",
  "IA",
  "KS",
  "KY",
  "LA",
  "ME",
  "MD",
  "MA",
  "MI",
  "MN",
  "MS",
  "MO",
  "MT",
  "NE",
  "NV",
  "NH",
  "NJ",
  "NM",
  "NY",
  "NC",
  "ND",
  "OH",
  "OK",
  "OR",
  "PA",
  "RI",
  "SC",
  "SD",
  "TN",
  "TX",
  "UT",
  "VT",
  "VA",
  "WA",
  "WV",
  "WI",
  "WY",
] as const;

export type USState = (typeof USStates)[number];

export interface Address {
  street: string;
  street2?: string;
  city: string;
  state: USState;
  zipCode: string;
  country: string;
}

export interface PhoneNumber {
  type: string;
  number: string;
}

export interface CartItem {
  productId: string;
  productName: string;
  price: number;
  finalPrice: number;
  productImageSrc: string;
  productUrl: string;
  productCategory: string;
  productColor?: Color;
  productSize?: string;
  productZipper?: string;
  quantity: number;
}

// Fields sent in the checkout FormData.
export interface Checkout {
  userId: string;
  firstName: string;
  lastName: string;
  street: string;
  street2: string;
  city: string;
  usState: USState;
  postalCode: string;
  country: string;
  cardNumber: string;
  expiration: string;
  securityCode: string;
  cartItems: string; // JSON-serialized CartItem[]
  totalPrice: string;
  taxAmount: string;
  shippingCost: string;
}

// Order schema
export interface Order {
  _id: ObjectId;
  userId: string;
  firstName: string;
  lastName: string;
  status: "pending" | "processing" | "shipped" | "delivered";
  cardNumber: string;
  cardExpiration: string;
  cardCode: number;
  shippingAddress: Address;
  orderItems: CartItem[];
  createdAt: Date;
  modifiedAt: Date;
  totalPrice: number;
  shippingCost: number;
  taxAmount: number;
}

// Alert schema
export interface Alert {
  _id: string;
  title: string;
  type: "warning" | "info" | "promotion";
  status: "active" | "inactive";
  createdAt: Date;
  modifiedAt: Date;
}

// create an generic interface for our URL parameters. This will make it easier to type check and validate the data we receive from the client. If we end up using query parameters for other routes we can modify it to include other fields.
// this works because they are all optional. But if for example a limit exists it will have to  be a string.
export interface QueryParams {
  category?: string;
  q?: string;
  limit?: string;
  offset?: string;
  fields?: string;
}

// Create a generic Mapped Type
type Projection<T> = {
  [K in keyof T]?: number; // '?' means "none or many" are allowed
};

export interface FindProductObj {
  search: {
    name?: string;
    descriptionHtmlSimple?: string;
    category?: ProductCategory;
  };
  limit: number;
  offset: number;
  fieldFilters?: Projection<Product>;
}
