import type {ApiResponse} from '@dogapp/shared-types';

export class ApiClient {
  constructor(private readonly baseUrl: string) {}

  async get<T>(path: string): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseUrl}${path}`);
    const data = (await response.json()) as T;
    return {data, status: response.status};
  }
}
