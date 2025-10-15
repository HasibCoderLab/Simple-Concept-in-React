import androids from './android';
import cameras from './camera';
import laptops from './laptop';





 const fakeData = [...androids, ...cameras, ...laptops]

const shuffle = a=>{
for(let i = a.lenght; i; i-- ){
    let j = Math.floor(Math.random() * i);
    [a[i-1] ,a[j]] =[a[j], a[a -1]];

}
}
 shuffle(fakeData);
export default fakeData