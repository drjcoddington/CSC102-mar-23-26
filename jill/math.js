/*
Name, date, assignment 
sa;idfaihge
*/

function avg(num1, num2)
{
    var result;
    var result2;
    result = num1+num2;
    result = result/2.0;
    result = (num1 + num2)/2.0;
    result2 = num1*num2;
    result2 = num1/num2;
    result2 = num1-num2;
    document.getElementById("result").innerHTML = "Average of 3 and 5 is " + result;
}

function play()
{
    var die1;

    var die2;
    var sum;

    die1 = Math.ceil(Math.random() *6); // 1-6
    die2 = Math.ceil(Math.random() *6); // 0-99

    sum = die1+die2;

    

    document.getElementById("die1").innerHTML = "Die 1 = " + die1 + "nice value";
    document.getElementById("die2").innerHTML = "Die 2 = " + die2;
    // || means OR
    
    if (sum ==7 ||  sum == 11)
    {
        document.getElementById("final").innerHTML = "CRAPS YOU LOSE";
    }
    // && means AND
    else if (die1 ==die2 && die1 %2 ==0)
    { 
         document.getElementById("final").innerHTML = "Doubles you WIN";
    }
    else
    {
        document.getElementById("final").innerHTML = "PUSH - no win/no loss";
    }

}

function luckyNum()
{
    var num1 = Math.ceil(Math.random() *50); // 1-50
    num1++;  // num1 = num1 + 1
    num1+=2;  // num1 = num1 + 2
    num1--;// num1 = num1-1
     document.getElementById("lucky").innerHTML = num1;
}