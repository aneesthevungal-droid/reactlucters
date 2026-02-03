const obj1=[
    {titel:"prodect1",price:10},
    {titel:"prodect2",price:10},

    

]

const obj2=[
    {titel:"prodect1",qun:30},
    {titel:"prodect2",qun:40},
]

const obj3=obj2.map((p)=>{
    let prodect =obj1.filter((o)=> )
    let newobject = {...prodect,qun:p.qun}
    return newobject

})
console.log(obj3)