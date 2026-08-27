export interface TaskDto {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface TaskCollectionResponse {
  data: TaskDto[];
}

export interface TaskResourceResponse {
  data: TaskDto;
}
