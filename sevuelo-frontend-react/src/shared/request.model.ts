export interface IRequest {
  id?: number;
  passenger?: string;
  destination?: string;
  status?: string;
  comment?: string;
}

export const defaultValue: IRequest = {};
