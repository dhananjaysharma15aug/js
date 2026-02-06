

function dateAndTime(){
   const myDate = new Date();
   let hour = myDate.getHours(),minute = myDate.getMinutes(),seconds = myDate.getSeconds(),date = myDate.getDate(),day = myDate.getDay(),month = myDate.getMonth(),year = myDate.getFullYear();

   const clock = document.querySelector('#time');

   clock.innerHTML = `${hour} : ${minute} : ${seconds}`;

   const p = document.querySelector('#date');
   p.innerHTML = `${getDayName(day)}, ${date} ${getMonthName(month)} ${year}`;

}

setInterval(dateAndTime,1000);

function getDayName(day){
  switch(day){
   case 1:
      return 'Monday';
   case 2:
      return 'Tuesday';
   case 3:
      return 'Wednesday';
   case 4:
      return 'Thursday';
   case 5:
      return 'Fridayday';
   case 6:
      return 'Saturday';
   case 7:
      return 'Sunday';
  }
}

function getMonthName(month){
  switch(month){
   case 0:
      return 'January';
   case 1:
      return 'Febuary';
   case 2:
      return 'March';
   case 3:
      return 'April';
   case 4:
      return 'May';
   case 5:
      return 'June';
   case 6:
      return 'July';
   case 7:
      return 'August';
   case 8:
      return 'September';
   case 9:
      return 'October';
   case 10:
      return 'November';
   case 11:
      return 'December';
  }
}
