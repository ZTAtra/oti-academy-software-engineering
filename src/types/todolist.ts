export interface Todo {
  id: string;
  title: string;
  description?: string | null; 
  completed: boolean;
  userId: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}


export interface CreateTodoInput {
  title: string;
  description?: string;
}


export interface UpdateTodoInput {
  title?: string;
  description?: string;
  completed?: boolean;
}

