//for

for(let i=0;i<=10;i++){
  console.log(i);
}

let arr = [1,2,3,4,5,6,7,8];

for(let i=0;i<arr.length;i++){
  console.log(arr[i]);
}

//nested loops 

for(let i=0;i<=5;i++){
  for(j=0;j<i;j++){
    process.stdout.write("*");//same as console.log() but dosn't add new line
  }
  console.log();
}

//break and continue

for(let i=0;i<=10;i++){
  if(i===4) continue;//skips this iteration hence dos't prints 4 to the console
  if(i===6) break;  // stops the code execution here and get out of the loop
  console.log(i)
}