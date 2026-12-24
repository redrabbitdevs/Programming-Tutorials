export type Todo = {
    id: number;
    title: string;
    done: boolean;
};
export declare function addTodo(list: readonly Todo[], title: string): Todo[];
export declare function complete(list: readonly Todo[], id: number): Todo[];
export declare const VERSION = "1.0";
