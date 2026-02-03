import { useState } from 'react';

export default function App2() {
  const [salesData] = useState([
    { id: 1, product: 'Laptop', price: 999, quantity: 3, category: 'Electronics' },
    { id: 2, product: 'Mouse', price: 25, quantity: 10, category: 'Electronics' },
    { id: 3, product: 'Desk', price: 299, quantity: 2, category: 'Furniture' },
    { id: 4, product: 'Chair', price: 199, quantity: 4, category: 'Furniture' },
    { id: 5, product: 'Keyboard', price: 79, quantity: 5, category: 'Electronics' },
    { id: 1, product: 'Laptop', price: 999, quantity: 3, category: 'Electronics' },
    { id: 2, product: 'Mouse', price: 25, quantity: 10, category: 'Electronics' },
    { id: 3, product: 'Desk', price: 299, quantity: 2, category: 'Furniture' },
    { id: 4, product: 'Chair', price: 199, quantity: 4, category: 'Furniture' },
    { id: 5, product: 'Keyboard', price: 79, quantity: 5, category: 'Electronics' },
    { id: 1, product: 'Laptop', price: 999, quantity: 3, category: 'Electronics' },
    { id: 2, product: 'Mouse', price: 25, quantity: 10, category: 'Electric' },
    { id: 3, product: 'Desk', price: 299, quantity: 2, category: 'Furniture' },
    { id: 4, product: 'Chair', price: 199, quantity: 4, category: 'Furniture' },
    { id: 5, product: 'Keyboard', price: 79, quantity: 5, category: 'Electric' },
    { id: 4, product: 'Chair', price: 199, quantity: 4, category: 'Furniture' },
    { id: 5, product: 'Keyboard', price: 79, quantity: 5, category: 'Electronics' },
    { id: 1, product: 'Laptop', price: 999, quantity: 3, category: 'Electronics' },
    { id: 2, product: 'Mouse', price: 25, quantity: 10, category: 'Electric' },
    { id: 3, product: 'Desk', price: 299, quantity: 2, category: 'Furniture' },
    { id: 4, product: 'Chair', price: 199, quantity: 4, category: 'Furniture' },
    { id: 5, product: 'Keyboard', price: 79, quantity: 5, category: 'Electric' },

  ]);

    //calculat each revanu of eachitem

    const dataWithTotal=salesData.map(item=> ({items:item.product,totel:item.price*item.quantity}) ) 
    console.log(dataWithTotal)
    
   const groupbyCatacory=Object.groupBy(salesData ,(data)=> data.category)
   console.log(groupbyCatacory)

   const summery =Object.keys(groupbyCatacory).map(category=>{
     const totelamound=groupbyCatacory[category].reduce((sum,order)=> Number(sum)+ Number(order.quantity),0)
     return{category,totelamound}
   })
  console.log(summery)


  // filter multpl dynamic cryteria

  const arr=[
    {name:"bobby",id:1,age:23},
    {name:"jone",id:1,age:20},
    {name:"mikel",id:1,age:25},
    {name:"bobby",id:1,age:23},
    {name:"bobby",id:1,age:23},
    {name:"jone",id:1,age:20},
    {name:"jone",id:1,age:20},

  ]
    // with forloop
  var filterdarray =[]
  for(let i=0;i<arr.length;i++){
    if(arr[i].name==="bobby"|| arr[i].name==="jone"){
      filterdarray.push(arr[i])
    }
  }
  console.log(filterdarray)

  const names=["bobby","mikel"]
  const filterd=arr.filter(items=>{
    return names.includes(items.name)
  })

 console.log(filterd)
 
 const item=[
  {name:"laptop",price:1000},
  {name:"mobail",price:100},
  {name:"keaybord",price:400},
  {name:"mouse",price:300},
 

 ]

 const orders=[
  {name:"laptop",price:20},
  {name:"mobail",price:10},
  {name:"keaybord",price:50},
  {name:"laptop",price:20},
  {name:"mobail",price:10},
  {name:"keaybord",price:10},

 ]

 const groupbyname =(items)=>Object.groupBy(items ,items=> items.name)

 const price=groupbyname(item)
 const ordergr=groupbyname(orders)




 const Totelprise=Object.keys(price).map(name=>{
     const totel=price[name].reduce((pre,cur)=> pre + cur.price,0)
     return{name,totel}
 }).map(item=> item.totel)


 console.log(Totelprise)
 console.log(price,ordergr)


 const result={}

 for(const name in ordergr){
    const totelorders = ordergr[name].reduce((pre,cur)=> pre + cur.price,0)
   
    const prices=(price[name]||[]).reduce((pre,cure)=> Number(pre)+Number(cure.price),0)
    console.log(totelorders,prices)
    result[name]=prices*totelorders
 }


 console.log(result)


 //calculation with find
 const totelorders=Object.keys(ordergr).map(name=>{
    const totelorder=ordergr[name].reduce((pre,cur)=> pre + cur.price,0)
    return{name,totelorder}
 })


 const totelsales= item.map(pri=> {
  const correspondingorder= totelorders.find(items=> items.name === pri.name)
  
  const sold=correspondingorder?correspondingorder.totelorder:0
  console.log(sold)
  return{
    category:pri.name,
    totel:pri.price * sold
  }
  console.log(correspondingorder)
  
 
 })
 
console.log(totelsales)
console.log(totelorders)


const saless=[
  {
    elactronics:100,
    clothing:500,
    food:800
  },

]

const target=[
  {elactronics:200,
    clothing:100,
    food:500

  }
]
 function calculat(saless,target){
  const calculation={}

  for(let category in saless){
    if(saless.hasOwnProperty(category)&& target.hasOwnProperty(category)){
      const valu1=saless[category]
      const value2=target[category]
      const variation=10-5
      calculation[category]=variation
    }
  }
  return calculation
 }
 const valus=calculat(saless,target)
 console.log(valus)



 const totel =(saless.price * target.price)
 console.log(totel)



const currentValues = { electronics: 1500, clothing: 500, food: 300 };
const referenceValues = { electronics: 1000, clothing: 600, food: 200 };

const rseltarr={}
Object.entries(currentValues).forEach(([cat,val])=>{
           
       if(referenceValues.hasOwnProperty(cat)){
        rseltarr[cat]= val -referenceValues[cat]
       }
})
console.log(rseltarr)

// 2. Calculate difference (Current - Reference)
const diff = {};
Object.entries(currentValues).forEach(([category, value]) => {
  // Check if category exists in reference to avoid NaN
  if (referenceValues.hasOwnProperty(category)) {
    diff[category] = value - referenceValues[category];
  }
});
console.log(diff)


const inventory = [
    { category: 'A', stock: 100 },
    { category: 'B', stock: 150 },
    { category: 'C', stock: 75 }
];

const sales = [
    { category: 'A', quantitySold: 20 },
    { category: 'B', quantitySold: 50 },
    { category: 'A', quantitySold: 10 },
    { category: 'C', quantitySold: 75 }
];
const aggregatedSales = sales.reduce((acc, sale) => {
    const existingCategory = acc.find(item => item.category === sale.category);
    if (existingCategory) {
        existingCategory.quantitySold += sale.quantitySold;
    } else {
        acc.push({ category: sale.category, quantitySold: sale.quantitySold });
    }
    return acc;
}, []);
console.log(aggregatedSales)

// Output of aggregatedSales:
// [
//   { category: 'A', quantitySold: 30 },
//   { category: 'B', quantitySold: 50 },
//   { category: 'C', quantitySold: 75 }
// ]

const remainingStock = inventory.map(item => {
    const correspondingSale = aggregatedSales.find(sale => sale.category === item.category);
  console.log(correspondingSale)
    const sold = correspondingSale ? correspondingSale.quantitySold : 0;
    return {
        category: item.category,
        initialStock: item.stock,
        quantitySold: sold,
        remaining: item.stock - sold
    };
});
console.log(remainingStock)
// Output of remainingStock:
// [
//   { category: 'A', initialStock: 100, quantitySold: 30, remaining: 70 },
//   { category: 'B', initialStock: 150, quantitySold: 50, remaining: 100 },
//   { category: 'C', initialStock: 75, quantitySold: 75, remaining: 0 }
// ]


 const arr1={name:"muhammad anees" , password:1234}
 

 const arr2={name:"muhammad anees" , password:1234}
 
 

 const isEqule =(obj1,obj2)=>{
 
   const obje1key=Object.keys(obj1)
   const obje2keay = Object.keys(obj2)

   for(let key of obje1key){
    if(obj1[key] !== obj2[key]){
      return false
      
    }
   }
   return true
  

 }

 const validation =isEqule(arr1,arr2)
 console.log(validation)

 const arr11=[{name:"muhammad anees" , password:1234}]
 

 const arr22=[
  {name:"muhammad anees" , password:1234},
  {name:"muhammad anees" , password:12345},
  {name:"muhammad anees" , password:12346},

 

]

 const myfilterdarrey=arr22.filter((el)=>{
  return arr11.some((f)=>{
    return f.name === el.name && f.password === el.password
  })
 })
 console.log(myfilterdarrey.length)
 
 return(

  <>

  {summery.map(sumary=> <li>{sumary.category} <p>{sumary.totelamound}</p></li>)}
  </>
 )

}