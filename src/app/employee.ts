// employee.ts

export interface Employee {
  id: number;
  firstname: string;
  lastname: string;
  emailId: string;
}

export interface ApiResponse {
  data: Employee[];
  message: string;
  time: string;
}
