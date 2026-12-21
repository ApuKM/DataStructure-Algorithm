1. 
var a = 10;
function test() {
  console.log(a);
  var a = 20;
  console.log(a);
}
// test();

2.
// for (var i = 0; i < 3; i++) {
//   setTimeout(() => console.log(i), 100);
// }

3.
const user = { name: 'Apu', address: { city: 'Rajshahi' } };
const copy = { ...user };
console.log(user === copy)
copy.address.city = 'Dhaka';
console.log(user.address.city);

4.
console.log('A');
async function test() {
  console.log('B');
  await Promise.resolve();
  console.log('C');
}
test();
console.log('D');

5.
console.log(1 + '2' + 3);
console.log(1 + 2 + '3');
console.log(typeof(1+ '2' + 3))

6.
console.log([] + []);
console.log([] + {});
console.log({} + []);