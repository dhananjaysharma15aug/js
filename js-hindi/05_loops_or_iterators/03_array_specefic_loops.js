//for of loop

const arr = [1,2,3,4,5]

for (let i of arr) {
      console.log(i);
}

const str = "hello how are you";

for (let i of str) {
        process.stdout.write(i);
      }

      console.log();

//Maps-dosn't stores dublicate keys like maps 

const map = new Map();
map.set('IN',"india");
map.set('USA',"united states of amarica");
map.set('FR',"france");
map.set('IN',"india");// already exists in map so didn't get stored
map.set('INN',"india");
console.log(map);

for (let i of map){
  console.log(i);
}

for(let [key,value] of map){
  console.log(key,' :- ',value);
}

const myObj = {
  'name1':"N1",
  'name2':"N2",
  'name3':"N3",
  'name4':"N4"
}

/*for (let i of myObj){
    console.log(i);
}

for(let [key,value] of myObj){  console.log(key,' :- ',value);
}

these gives error as for of loop is not suitable for objects*/