import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './admin/dashboard/dashboard';
import { Orders } from './admin/orders/orders';
import { Reports } from './admin/reports/reports';
import { Customers } from './admin/customers/customers';
import { NgModule } from '@angular/core';
import { AddProducts } from './admin/add-products/add-products';
import { ProductList } from './admin/product-list/product-list';
import { Products } from './admin/products/products';
import { ProductsPage } from './admin/products-page/products-page';

export const routes: Routes = [
    {path:'dashboard',component:Dashboard},
    {path:'orders',component:Orders},
    {path:'products',component:ProductList},
    {path:'reports',component:Reports},
    {path:'customers',component:Customers},
];

@NgModule({
    imports:[RouterModule.forRoot(routes)],
    exports:[RouterModule]
})
export class AppRoutingModule{

}
