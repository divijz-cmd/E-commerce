import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-customers',
  imports: [CommonModule],
  templateUrl: './customers.html',
  styleUrl: './customers.css'
})
export class Customers {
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

  selectedCustomerId: number | null = null;

  toggleDetails(id: number): void {
    this.selectedCustomerId = this.selectedCustomerId === id ? null : id;
  }

  deleteCustomer(id: number): void {
    this.CustomersList = this.CustomersList.filter(c => c.customerId !== id);
  }
  getCustomerOrders(customerId: number) {
  return this.OrdersList.filter(order => order.customerId === customerId);
}


}
