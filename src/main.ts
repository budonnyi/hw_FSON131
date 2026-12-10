import './style.css'
const age: number = 25;
console.log(`Age: ${age}`);
const numbers: number[] = [1, 2, 3, 4, 5];

// ✅ TypeScript підказує, що у масивів є властивість length
console.log('length=' + numbers.length); 

interface User {
  id: number;
  name: string;
}

const getUserNames = (users: User[]): string[] => {
  return users.map((user) => user.name);
};

const userList: User[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
];

const names = getUserNames(userList);
console.log(names);

type AddFunction = (a: number, b: number) => number;

const add: AddFunction = (x, y) => x + y;

console.log(add(2, 3));