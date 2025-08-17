import * as SQLite from 'expo-sqlite';
import { Task } from '@/types/task';

let db: SQLite.SQLiteDatabase | null = null;

export const initDatabase=async()=>{
    if(!db){
        db=await SQLite.openDatabaseAsync('tasks.db')

        await db.execAsync(`
            CREATE TABLE IF NOT EXISTS tasks(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            deadline TEXT NOT NULL,
            completed INTEGER DEFAULT 0
        );

            `);
    }
};

const getDb=()=>{
    if(!db) throw new  Error('Database not initialized');
    return db;
};

export const getTasksAsync = async (): Promise<Task[]> => {
    const db = getDb();
    const result = await db.getAllAsync<Task>('SELECT * FROM tasks ORDER BY deadline ASC');
    
    return result.map(t => ({
        ...t,
        completed: !!t.completed
    }));
};

export const insertTaskAsync=async (title:string,deadline:string)=>{
    const db=getDb();
    await db.runAsync(
        'INSERT INTO tasks (title,deadline) VALUES (?,?)',
        [title,deadline]

    );
};

export const updateTaskAsync=async(id:number,title:string,deadline:string)=>{
    const db=getDb();
    await db.runAsync(
        'UPDATE tasks SET title=?, deadline=? WHERE id=?',
        [title,deadline,id]
    );
};

export const toggleTaskCompleteAsync=async(id:number,completed:boolean)=>{
    const db=getDb();
    await db.runAsync(
        'UPDATE tasks SET completed=? WHERE id=?',
        [completed ? 1:0,id]
    )
}

export const deleteTaskAsync=async(id:number)=>{
    const db=getDb();
    await db.runAsync('DELETE FROM tasks WHERE id=?',[id]);
}