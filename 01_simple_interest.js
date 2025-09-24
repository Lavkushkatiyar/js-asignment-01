function findSimpleInterest(princeple , time, rate){
const simpleInterest = (princeple * time * rate)/100;
return simpleInterest;
}
function message (evaluatedResult, ogResult){
return evaluatedResult===ogResult ? "✅" : "❌";
}

function testCase(p , r ,t , ogResult){
const evaluated = findSimpleInterest(p,t,r);
console.log( message(evaluated , ogResult),'Simple Interest for ' , 'Princepal',p, 'time' , t , 'rate ' , r,' is' ,' =' ,evaluated);
}
testCase(0,1,2,0);
testCase(100,10,2,20);
testCase(1000,10,2,200);
testCase(500,10,2,100);
