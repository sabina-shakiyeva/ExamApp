import { Task } from "@/types/task";

export type TasksStackParamList={
    TasksList: undefined;
  AddTask: undefined;
  TaskDetail: { task: Task };
}
export type RootDrawerParamList = {
  Tasks: undefined;
  Notes: undefined;
  Weather: undefined;
  News: undefined;

};

export type NewsStackParamList={
  NewsList:undefined;
  NewsDetail:{newsItem:{id:number;title:string;body:string}};
}
