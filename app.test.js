const { add, greet } = require('./app');

test('should add two numbers', () => {
    expect(add(10, 20)).toBe(30);
});

test('should generate greeting', () => {
    expect(greet('Madhav')).toBe('Hello, Madhav!');
});