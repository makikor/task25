import { Team } from "../task";

test('Проверка метода add', () => {
const team = new Team();
team.add('one');
  expect(team.members.has('one')).toBeTruthy();
});

test('Проверка метода add (попытка дублирования)', () => {
    const team = new Team();
    team.add('one')
    expect(() => {
        team.add('one')}).toThrow(new Error("Такой объект уже существует в команде"));
});

test('Проверка метода addAll)', () => {
    const result = new Set(['one', 'two', 'three'])
    const team = new Team();
    team.addAll('one', 'two', 'three');
    expect(team.members).toEqual(result);
});

test('Проверка метода toArray)', () => {
    const result = ['one', 'two', 'three']
    const team = new Team();
    team.addAll('one', 'two', 'three');
    const set = team.toArray(team.members)
    expect(set).toEqual(result);
});