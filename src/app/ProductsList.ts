export default class ProductsList{
    id!:number;
    name!:string;
    Price!:number;
    SKU!:string;
    Quantity!:number;
    Category!:string;
    Description!:string;
    Image!:string;
    
    constructor(id:number,name:string,Price:number,SKU:string,Quantity:number,
    Category:string,Description:string,Image:string){
        this.id=id;
        this.name=name;
        this.Price=Price;
        this.SKU=SKU;
        this.Quantity=Quantity;
        this.Category=Category;
        this.Description=Description;
        this.Image=Image;
    }
}