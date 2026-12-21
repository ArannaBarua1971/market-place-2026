
import { ObjectId } from "mongodb";

// ==============================
// COMMON TYPES
// ==============================

export type UserRole = "admin" | "user" | "seller";

export type SellerStatus = "pending" | "approved" | "rejected";

export type ListingCondition =
  | "new"
  | "like-new"
  | "used"
  | "refurbished";

export type ListingStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "sold"
  | "active";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type PaymentStatus =
  | "unpaid"
  | "paid"
  | "failed"
  | "refunded";

export type TransactionStatus =
  | "pending"
  | "paid"
  | "failed"
  | "refunded";


// ==============================
// 1. USERS
// ==============================

export interface IUser {
  _id?: ObjectId;
  name: string;
  email: string;
  password: string; // Hashed password
  profileImage?: string;
  phone?: string;
  address?: string;
  role: UserRole;
  sellerStatus?: SellerStatus;
  businessName?: string;
  businessDescription?: string;
  nid?: string;
  isBanned: boolean;
  suspended?: boolean;
  wishlist: ObjectId[]; // Listing IDs
  createdAt: Date;
  updatedAt: Date;
}


// ==============================
// 2. CATEGORIES
// ==============================

export interface ICategory {
  _id?: ObjectId;
  name: string;
  description?: string;
  image?: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}


// ==============================
// 3. LISTINGS
// ==============================

export interface IListing {
  _id?: ObjectId;
  title: string;
  description: string;
  images: string[];
  price: number;
  categoryId: string;
  condition: ListingCondition;
  location: string;
  sellerId: string;
  status: ListingStatus;
  isFeatured: boolean;
  views: number;
  createdAt?: Date;
  updatedAt?: Date;
}


// ==============================
// 4. ORDERS
// ==============================

export interface IOrder {
  _id?: ObjectId;
  buyerId: ObjectId;
  sellerId: ObjectId;
  listingId: ObjectId;
  amount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingAddress: string;
  createdAt: Date;
  updatedAt: Date;
}


// ==============================
// 5. PAYMENTS
// ==============================

export interface IPayment {
  _id?: ObjectId;
  orderId: ObjectId;
  transactionId: string; // Unique transaction ID
  amount: number;
  method: string;
  status: TransactionStatus;
  gatewayResponse?: Record<string, unknown>;
  createdAt: Date;
}


// ==============================
// 6. REVIEWS
// ==============================

export interface IReview {
  _id?: ObjectId;
  orderId: ObjectId; // Unique order ID
  reviewerId: ObjectId;
  sellerId: ObjectId;
  listingId: ObjectId;
  rating: 1 | 2 | 3 | 4 | 5;
  comment?: string;
  createdAt: Date;
}


// ==============================
// 7. SELLER APPLICATIONS
// ==============================

export interface ISellerApplication {
  _id?: ObjectId;
  userId: ObjectId;
  businessName: string;
  businessDescription: string;
  nidOrDocument: string;
  status: SellerStatus;
  reviewedBy?: ObjectId;
  reviewedAt?: Date;
  createdAt: Date;
}
