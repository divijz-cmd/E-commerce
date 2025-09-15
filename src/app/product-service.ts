import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(){}
  ProductsList = [
  {
    id: 101,
    name: 'Nike T-shirt',
    Price: 100,
    Quantity: 10,
    low_stock_alert:0,
    Category: 'T-shirts',
    SKU: 'TSH-101-101',
    Description: 'Very beautiful T-shirt',
    Image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTs6Ga4e73SuNFEvsMglWJOG7SvSdDHSZdF7pPKj70C8ChjC07az6X4h8tIwLzpHfCqeD0XR_wCEQlozWM4iik7AbfVFK_f4goylkpgpv3Jrp04LYHjG07Q'
  },
  {
    id: 102,
    name: 'Adidas Sneakers',
    Price: 250,
    Quantity: 5,
    low_stock_alert:0,
    Category: 'Footwear',
    SKU: 'FTW-102-102',
    Description: 'Comfortable and stylish sneakers',
    Image:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcS9Hf0BD92k-xzL578re-85RmBCx9EOE0WKTrzsQx8oJIu7hlb-nMQ_dDuYAVVHVqWhxmwGZLKftD2GPv2LuTDWAtOkBiDf8xvQ43l4V4kCIF50-ygWAxP7'
  },
  {
    id: 103,
    name: 'Apple Watch Series 8',
    Price: 399,
    Quantity: 8,
    low_stock_alert:0,
    Category: 'Electronics',
    SKU: 'ELE-103-103',
    Description: 'Smartwatch with fitness tracking and notifications',
    Image: 'https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 104,
    name: 'Leather Wallet',
    Price: 75,
    Quantity: 20,
    low_stock_alert:0,
    Category: 'Accessories',
    SKU: 'ACC-104-104',
    Description: 'Premium leather wallet with RFID protection',
    Image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTnijmewQRtee6H-c_pqtONSOgQ26fhxuKJhcJFFdBK_IcBXoEPA8mq0UA38O1QridvFswtbbQlTqJYUnVoddB5UMMQy3mq_Mp6LDIq7iQ'
  },
  {
    id: 105,
    name: 'Sony Headphones',
    Price: 199,
    Quantity: 12,
    low_stock_alert:0,
    Category: 'Electronics',
    SKU: 'ELE-105-105',
    Description: 'Noise-cancelling over-ear headphones',
    Image: 'https://sony.scene7.com/is/image/sonyglobalsolutions/Headphones-primary%20tout-mobile-1534x1083?$toutMobile$&fmt=png-alpha'
  },
  {
    id: 106,
    name: 'Puma Running Shorts',
    Price: 45,
    Quantity: 15,
    low_stock_alert:0,
    Category: 'Sportswear',
    SKU: 'SPW-106-106',
    Description: 'Lightweight and breathable running shorts',
    Image: 'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/521351/01/fnd/IND/fmt/png/Run-Fav-2-In-1-Men\'s-Running-Shorts'
  }
];

OrdersList = [
  {
    orderId: 5001,
    customerId: 201,
    products: [
      { productId: 101, quantity: 2 },
      { productId: 104, quantity: 1 }
    ],
    totalAmount: 275,
    orderDate: '2025-09-08',
    status: 'Shipped',
    paymentMethod: 'Credit Card'
  },
  {
    orderId: 5002,
    customerId: 202,
    products: [
      { productId: 103, quantity: 1 }
    ],
    totalAmount: 399,
    orderDate: '2025-09-07',
    status: 'Delivered',
    paymentMethod: 'UPI'
  },
  {
    orderId: 5003,
    customerId: 203,
    products: [
      { productId: 102, quantity: 1 },
      { productId: 106, quantity: 2 }
    ],
    totalAmount: 340,
    orderDate: '2025-09-06',
    status: 'Processing',
    paymentMethod: 'Cash on Delivery'
  },
  {
    orderId: 5004,
    customerId: 204,
    products: [
      { productId: 105, quantity: 1 }
    ],
    totalAmount: 199,
    orderDate: '2025-09-05',
    status: 'Cancelled',
    paymentMethod: 'Debit Card'
  }
]

CustomersList = [
  {
    customerId: 201,
    name: 'Aarav Mehta',
    email: 'aarav.mehta@example.com',
    phone: '+91-9876543210',
    address: 'Mumbai, Maharashtra',
    registeredDate: '2025-01-15'
  },
  {
    customerId: 202,
    name: 'Sneha Reddy',
    email: 'sneha.reddy@example.com',
    phone: '+91-9123456789',
    address: 'Hyderabad, Telangana',
    registeredDate: '2025-03-22'
  },
  {
    customerId: 203,
    name: 'Rohan Kapoor',
    email: 'rohan.kapoor@example.com',
    phone: '+91-9988776655',
    address: 'Delhi, NCR',
    registeredDate: '2025-06-10'
  },
  {
    customerId: 204,
    name: 'Isha Verma',
    email: 'isha.verma@example.com',
    phone: '+91-9090909090',
    address: 'Bangalore, Karnataka',
    registeredDate: '2025-08-01'
  }
]


getProductList(){
  return this.ProductsList;
}
getOrdersList(){
  return this.OrdersList;
}
  
}
