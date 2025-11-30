// TODO: write your code here
import sum from './basic';
import { Team } from './task'
console.log('worked');

console.log(sum([1, 2]));

const team = new Team();

team.add('one');
// team.add('one');

team.addAll(1,2,3,4);
console.log(team);

console.log(team.toArray());