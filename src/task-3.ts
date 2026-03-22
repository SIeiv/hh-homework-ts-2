interface ITodo {
  id: TodoId;
  title: string;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
}

interface IUser {
  id: UserId;
  name: string;
  email: string;
}

interface Flavoring<FlavorT> {
  _type?: FlavorT;
}
type Flavor<T, FlavorT> = T & Flavoring<FlavorT>;

type TodoId = Flavor<string, "TodoId">;
type UserId = Flavor<string, "UserId">;

type ApiResultSuccess<T> = {
  type: "success";
  data: T;
};

type ApiResultError = {
  type: "error";
  message: string;
};

type ApiResult<T> = ApiResultSuccess<T> | ApiResultError;

function handleResult<T>(apiResult: ApiResult<T>) {
  switch (apiResult.type) {
    case "success":
      return apiResult.data;
    case "error":
      return apiResult.message;
    default:
      const _exhaustiveCheck: never = apiResult;
      return _exhaustiveCheck;
  }
}

const PRIORITIES = ["low", "medium", "high", "critical"] as const;

type Priority = (typeof PRIORITIES)[number];

type PriorityColors = {
  [key in Priority]: string;
};

const PRIORITY_COLORS: PriorityColors = {
  low: "#28a745",
  medium: "#ffc107",
  high: "#fd7e14",
  critical: "#dc3545",
};

type TodoPreview = Pick<ITodo, "id" | "title" | "completed">;
type TodoCreate = Omit<ITodo, "id" | "createdAt">;
type ReadonlyTodo = Readonly<ITodo>;

async function apiRequest<T>(url: string): Promise<ApiResult<T>> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return {
      type: "success",
      data: data as T,
    } satisfies ApiResult<T>;
  } catch (error) {
    return {
      type: "error",
      message: error instanceof Error ? error.message : String(error),
    } satisfies ApiResult<T>;
  }
}

//console.log(await apiRequest<{id: string, name: string, current: boolean}[]>("https://api.hh.ru/locales"));

async function getTodos(): Promise<ApiResult<TodoPreview[]>>;
async function getTodos(id: TodoId): Promise<ApiResult<ITodo>>;

async function getTodos(id?: TodoId) {
  if (id) {
    return await apiRequest<ITodo>(`https://api.hh.ru/locales?locale=${id}`);
  }
  return await apiRequest<TodoPreview[]>("https://api.hh.ru/locales");
}

// console.log(await getTodos());
// console.log(await getTodos("EN"));
