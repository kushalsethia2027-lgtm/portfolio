export const lifePhotos = Array.from({length:15},(_,i)=>({
 src:'',alt:`Placeholder photo ${i+1}`,caption:`Caption goes here, ${String(i+1).padStart(2,'0')}`,
 rotation:[-6,4,-3,7,-5,3,-7,5,-2,6,-4,2,-8,4,-3][i],
 x:Math.floor(i/3),y:i%3,width:[280,300,270,310,290][i%5]
}));
