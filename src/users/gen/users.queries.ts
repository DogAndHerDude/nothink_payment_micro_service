/** Types generated for queries found in "src/users/queries/users.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

/** 'FindByEmail' parameters type */
export interface IFindByEmailParams {
  email?: string | null | void;
}

/** 'FindByEmail' return type */
export interface IFindByEmailResult {
  created_at: Date;
  email: string;
  id: number;
  name: string;
}

/** 'FindByEmail' query type */
export interface IFindByEmailQuery {
  params: IFindByEmailParams;
  result: IFindByEmailResult;
}

const findByEmailIR: any = {"usedParamSet":{"email":true},"params":[{"name":"email","required":false,"transform":{"type":"scalar"},"locs":[{"a":60,"b":65}]}],"statement":"SELECT id, email, name, created_at\nFROM users\nWHERE email = :email"};

/**
 * Query generated from SQL:
 * ```
 * SELECT id, email, name, created_at
 * FROM users
 * WHERE email = :email
 * ```
 */
export const findByEmail = new PreparedQuery<IFindByEmailParams,IFindByEmailResult>(findByEmailIR);


/** 'Save' parameters type */
export interface ISaveParams {
  email?: string | null | void;
  name?: string | null | void;
}

/** 'Save' return type */
export interface ISaveResult {
  created_at: Date;
  email: string;
  id: number;
  name: string;
}

/** 'Save' query type */
export interface ISaveQuery {
  params: ISaveParams;
  result: ISaveResult;
}

const saveIR: any = {"usedParamSet":{"email":true,"name":true},"params":[{"name":"email","required":false,"transform":{"type":"scalar"},"locs":[{"a":40,"b":45}]},{"name":"name","required":false,"transform":{"type":"scalar"},"locs":[{"a":48,"b":52}]}],"statement":"INSERT INTO users (email, name)\nVALUES (:email, :name)\nRETURNING id, email, name, created_at"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO users (email, name)
 * VALUES (:email, :name)
 * RETURNING id, email, name, created_at
 * ```
 */
export const save = new PreparedQuery<ISaveParams,ISaveResult>(saveIR);


