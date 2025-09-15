import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Rest1 } from '../../rest1';
import ProductsList from '../../ProductsList';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule,FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})

export class ProductList{
  constructor(private productObj:Rest1){}
    productList!:ProductsList[];
    selectedSort!:string;
    searchTerm:string='';
    ngOnInit() {
  this.getProductsfromService();
}

    getProductsfromService(){
      this.productObj.getData("/ProductsList").subscribe({
        next:(data)=>{this.productList=data;},
        error:(err)=>alert(JSON.stringify(err)),
        complete:()=>console.log('Getting data from backend..')
      })
    }
    
    
selectedProduct: any = null;
showAddModal: boolean = false;

newProduct = {
  id: 0,
  name: '',
  Price: 0,
  SKU:'',
  Quantity: 0,
  Category: '',
  Description: '',
  Image: ''
};

// getFilteredProducts(){
//   if(this.searchTerm==''){
//     return this.productList;
//   }
//   else{
//   return this.productList.filter(product=>
//     product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
//     product.SKU.toString().toLowerCase().includes(this.searchTerm.toLowerCase())
//   )
// }
// }
// sortProducts(){
//   if(this.selectedSort=="priceAsc"){
//     return this.productList.sort(function(a,b){return a.Price-b.Price});
//   }
//   else if(this.selectedSort=="priceDesc"){
//     return this.productList.sort(function(a,b) {return b.Price-a.Price});
//   }
//   else if(this.selectedSort=="nameAsc"){
//     return this.productList.sort((a,b) =>
//       {
//         let x=a.name.toLowerCase();
//         let y=b.name.toLowerCase();
//         if(x>y)return 1;
//         return -1;
//       });
//   }
//   else if(this.selectedSort=="nameDesc"){
//     return this.productList.sort((a,b) =>
//       {
//         let x=a.name.toLowerCase();
//         let y=b.name.toLowerCase();
//         if(x>y)return -1;
//         return 1;
//       });
//   }
//   else if(this.selectedSort=="Stock"){
//     return this.productList.sort((a,b)=> a.Quantity-b.Quantity);
//   }
//   else return this.productList

// }

// openManageModal(product: any) {
//   this.selectedProduct = { ...product };
// }

// openAddModal() {
//   this.showAddModal = true;
//   this.newProduct = {
//     id: this.productList.length + 101,
//     name: '',
//     SKU:'',
//     Price: 0,
//     Quantity: 0,
//     Category: '',
//     Description: '',
//     Image: ''
//   };
// }

// closeModal() {
//   this.selectedProduct = null;
//   this.showAddModal = false;
// }

// saveProduct() {
//   const index = this.productList.findIndex(p => p.id === this.selectedProduct.id);
//   if (index !== -1) {
//     this.productList[index] = { ...this.selectedProduct };
//   }
//   this.closeModal();
// }

// deleteProduct(id: number) {
//   this.productList = this.productList.filter(p => p.id !== id);
//   this.closeModal();
// }

// addProduct() {
//   this.productList.push({ ...this.newProduct });
//   this.closeModal();
// }


}
