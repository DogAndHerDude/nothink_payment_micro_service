/** Types generated for queries found in "src/subscriptions/queries/subscriptions.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

export type DateOrString = Date | string;

/** 'FindById' parameters type */
export interface IFindByIdParams {
  id?: number | null | void;
}

/** 'FindById' return type */
export interface IFindByIdResult {
  created_at: Date;
  id: number;
  length_days: number;
  renew_date: Date;
  status: string;
  subscription_type: string;
  user_id: number;
}

/** 'FindById' query type */
export interface IFindByIdQuery {
  params: IFindByIdParams;
  result: IFindByIdResult;
}

const findByIdIR: any = {"usedParamSet":{"id":true},"params":[{"name":"id","required":false,"transform":{"type":"scalar"},"locs":[{"a":113,"b":115}]}],"statement":"SELECT id, user_id, subscription_type, length_days, renew_date, status, created_at\nFROM subscriptions\nWHERE id = :id"};

/**
 * Query generated from SQL:
 * ```
 * SELECT id, user_id, subscription_type, length_days, renew_date, status, created_at
 * FROM subscriptions
 * WHERE id = :id
 * ```
 */
export const findById = new PreparedQuery<IFindByIdParams,IFindByIdResult>(findByIdIR);


/** 'Save' parameters type */
export interface ISaveParams {
  lengthDays?: number | null | void;
  renewDate?: DateOrString | null | void;
  status?: string | null | void;
  subscriptionType?: string | null | void;
  userId?: number | null | void;
}

/** 'Save' return type */
export interface ISaveResult {
  created_at: Date;
  id: number;
  length_days: number;
  renew_date: Date;
  status: string;
  subscription_type: string;
  user_id: number;
}

/** 'Save' query type */
export interface ISaveQuery {
  params: ISaveParams;
  result: ISaveResult;
}

const saveIR: any = {"usedParamSet":{"userId":true,"subscriptionType":true,"lengthDays":true,"renewDate":true,"status":true},"params":[{"name":"userId","required":false,"transform":{"type":"scalar"},"locs":[{"a":96,"b":102}]},{"name":"subscriptionType","required":false,"transform":{"type":"scalar"},"locs":[{"a":105,"b":121}]},{"name":"lengthDays","required":false,"transform":{"type":"scalar"},"locs":[{"a":124,"b":134}]},{"name":"renewDate","required":false,"transform":{"type":"scalar"},"locs":[{"a":137,"b":146}]},{"name":"status","required":false,"transform":{"type":"scalar"},"locs":[{"a":149,"b":155}]}],"statement":"INSERT INTO subscriptions (user_id, subscription_type, length_days, renew_date, status)\nVALUES (:userId, :subscriptionType, :lengthDays, :renewDate, :status)\nRETURNING id, user_id, subscription_type, length_days, renew_date, status, created_at"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO subscriptions (user_id, subscription_type, length_days, renew_date, status)
 * VALUES (:userId, :subscriptionType, :lengthDays, :renewDate, :status)
 * RETURNING id, user_id, subscription_type, length_days, renew_date, status, created_at
 * ```
 */
export const save = new PreparedQuery<ISaveParams,ISaveResult>(saveIR);


/** 'Update' parameters type */
export interface IUpdateParams {
  id?: number | null | void;
  lengthDays?: number | null | void;
  renewDate?: DateOrString | null | void;
  status?: string | null | void;
  subscriptionType?: string | null | void;
}

/** 'Update' return type */
export interface IUpdateResult {
  created_at: Date;
  id: number;
  length_days: number;
  renew_date: Date;
  status: string;
  subscription_type: string;
  user_id: number;
}

/** 'Update' query type */
export interface IUpdateQuery {
  params: IUpdateParams;
  result: IUpdateResult;
}

const updateIR: any = {"usedParamSet":{"subscriptionType":true,"lengthDays":true,"renewDate":true,"status":true,"id":true},"params":[{"name":"subscriptionType","required":false,"transform":{"type":"scalar"},"locs":[{"a":54,"b":70}]},{"name":"lengthDays","required":false,"transform":{"type":"scalar"},"locs":[{"a":126,"b":136}]},{"name":"renewDate","required":false,"transform":{"type":"scalar"},"locs":[{"a":186,"b":195}]},{"name":"status","required":false,"transform":{"type":"scalar"},"locs":[{"a":244,"b":250}]},{"name":"id","required":false,"transform":{"type":"scalar"},"locs":[{"a":272,"b":274}]}],"statement":"UPDATE subscriptions\nSET subscription_type = COALESCE(:subscriptionType, subscription_type),\n    length_days       = COALESCE(:lengthDays, length_days),\n    renew_date        = COALESCE(:renewDate, renew_date),\n    status            = COALESCE(:status, status)\nWHERE id = :id\nRETURNING id, user_id, subscription_type, length_days, renew_date, status, created_at"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE subscriptions
 * SET subscription_type = COALESCE(:subscriptionType, subscription_type),
 *     length_days       = COALESCE(:lengthDays, length_days),
 *     renew_date        = COALESCE(:renewDate, renew_date),
 *     status            = COALESCE(:status, status)
 * WHERE id = :id
 * RETURNING id, user_id, subscription_type, length_days, renew_date, status, created_at
 * ```
 */
export const update = new PreparedQuery<IUpdateParams,IUpdateResult>(updateIR);


