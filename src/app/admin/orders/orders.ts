import { Component } from '@angular/core';
import { ProductService } from '../../product-service';
import { CommonModule } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-orders',
  imports: [CommonModule,FormsModule],
  templateUrl: './orders.html',
  styleUrl: './orders.css'
})
export class Orders {
  constructor(private productObj:ProductService){}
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
  OrdersList!:any[]
  ProductsList!:any[]
    getOrdersfromService(){
      this.OrdersList=this.productObj.getOrdersList();
    }
    getProductsfromService(){
      this.ProductsList=this.productObj.getProductList();
    }
    ngOnInit() {
  this.getOrdersfromService();
  this.getProductsfromService();
}
  selectedOrderId: number | null = null;

  searchTerm: string = '';

getFilteredOrders() {
  return this.OrdersList.filter(order =>
    order.orderId.toString().includes(this.searchTerm) ||
    this.getCustomerName(order.customerId).toLowerCase().includes(this.searchTerm.toLowerCase())
  );
}

toggleDetails(orderId: number): void {
  this.selectedOrderId = this.selectedOrderId === orderId ? null : orderId;
}

updateOrderStatus(orderId: number, event: Event): void {
  const newStatus = (event.target as HTMLSelectElement).value;
  const order = this.OrdersList.find(o => o.orderId === orderId);
  if (order) order.status = newStatus;
}


deleteOrder(orderId: number): void {
  this.OrdersList = this.OrdersList.filter(o => o.orderId !== orderId);
}

getCustomerName(customerId: number): string {
  const customer = this.CustomersList.find(c => c.customerId === customerId);
  return customer ? customer.name : 'Unknown';
}

getProductDetails(productId: number) {
  return this.ProductsList.find(p => p.id === productId);
}


}
