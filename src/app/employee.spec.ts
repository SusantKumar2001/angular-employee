import { Employee } from './employee';

describe('Employee', () => {
  it('should create an object matching the interface', () => {
    const emp: Employee = {
      id: 1,
      firstname: 'John',
      lastname: 'Doe',
      emailId: 'john@example.com'
    };
    expect(emp).toBeTruthy();
  });
});
