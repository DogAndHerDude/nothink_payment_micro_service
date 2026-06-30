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
  external_id: string;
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

const findByIdIR: any = {"usedParamSet":{"id":true},"params":[{"name":"id","required":false,"transform":{"type":"scalar"},"locs":[{"a":126,"b":128}]}],"statement":"SELECT id, user_id, external_id, subscription_type, length_days, renew_date, status, created_at\nFROM subscriptions\nWHERE id = :id"};

/**
 * Query generated from SQL:
 * ```
 * SELECT id, user_id, external_id, subscription_type, length_days, renew_date, status, created_at
 * FROM subscriptions
 * WHERE id = :id
 * ```
 */
export const findById = new PreparedQuery<IFindByIdParams,IFindByIdResult>(findByIdIR);


/** 'FindByExternalId' parameters type */
export interface IFindByExternalIdParams {
  externalId?: string | null | void;
}

/** 'FindByExternalId' return type */
export interface IFindByExternalIdResult {
  created_at: Date;
  external_id: string;
  id: number;
  length_days: number;
  renew_date: Date;
  status: string;
  subscription_type: string;
  user_id: number;
}

/** 'FindByExternalId' query type */
export interface IFindByExternalIdQuery {
  params: IFindByExternalIdParams;
  result: IFindByExternalIdResult;
}

const findByExternalIdIR: any = {"usedParamSet":{"externalId":true},"params":[{"name":"externalId","required":false,"transform":{"type":"scalar"},"locs":[{"a":135,"b":145}]}],"statement":"SELECT id, user_id, external_id, subscription_type, length_days, renew_date, status, created_at\nFROM subscriptions\nWHERE external_id = :externalId"};

/**
 * Query generated from SQL:
 * ```
 * SELECT id, user_id, external_id, subscription_type, length_days, renew_date, status, created_at
 * FROM subscriptions
 * WHERE external_id = :externalId
 * ```
 */
export const findByExternalId = new PreparedQuery<IFindByExternalIdParams,IFindByExternalIdResult>(findByExternalIdIR);


/** 'Save' parameters type */
export interface ISaveParams {
  externalId?: string | null | void;
  lengthDays?: number | null | void;
  renewDate?: DateOrString | null | void;
  status?: string | null | void;
  subscriptionType?: string | null | void;
  userId?: number | null | void;
}

/** 'Save' return type */
export interface ISaveResult {
  created_at: Date;
  external_id: string;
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

const saveIR: any = {"usedParamSet":{"userId":true,"externalId":true,"subscriptionType":true,"lengthDays":true,"renewDate":true,"status":true},"params":[{"name":"userId","required":false,"transform":{"type":"scalar"},"locs":[{"a":109,"b":115}]},{"name":"externalId","required":false,"transform":{"type":"scalar"},"locs":[{"a":118,"b":128}]},{"name":"subscriptionType","required":false,"transform":{"type":"scalar"},"locs":[{"a":131,"b":147}]},{"name":"lengthDays","required":false,"transform":{"type":"scalar"},"locs":[{"a":150,"b":160}]},{"name":"renewDate","required":false,"transform":{"type":"scalar"},"locs":[{"a":163,"b":172}]},{"name":"status","required":false,"transform":{"type":"scalar"},"locs":[{"a":175,"b":181}]}],"statement":"INSERT INTO subscriptions (user_id, external_id, subscription_type, length_days, renew_date, status)\nVALUES (:userId, :externalId, :subscriptionType, :lengthDays, :renewDate, :status)\nRETURNING id, user_id, external_id, subscription_type, length_days, renew_date, status, created_at"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO subscriptions (user_id, external_id, subscription_type, length_days, renew_date, status)
 * VALUES (:userId, :externalId, :subscriptionType, :lengthDays, :renewDate, :status)
 * RETURNING id, user_id, external_id, subscription_type, length_days, renew_date, status, created_at
 * ```
 */
export const save = new PreparedQuery<ISaveParams,ISaveResult>(saveIR);


/** 'Update' parameters type */
export interface IUpdateParams {
  externalId?: string | null | void;
  lengthDays?: number | null | void;
  renewDate?: DateOrString | null | void;
  status?: string | null | void;
  subscriptionType?: string | null | void;
}

/** 'Update' return type */
export interface IUpdateResult {
  created_at: Date;
  external_id: string;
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

const updateIR: any = {"usedParamSet":{"subscriptionType":true,"lengthDays":true,"renewDate":true,"status":true,"externalId":true},"params":[{"name":"subscriptionType","required":false,"transform":{"type":"scalar"},"locs":[{"a":54,"b":70}]},{"name":"lengthDays","required":false,"transform":{"type":"scalar"},"locs":[{"a":126,"b":136}]},{"name":"renewDate","required":false,"transform":{"type":"scalar"},"locs":[{"a":186,"b":195}]},{"name":"status","required":false,"transform":{"type":"scalar"},"locs":[{"a":244,"b":250}]},{"name":"externalId","required":false,"transform":{"type":"scalar"},"locs":[{"a":281,"b":291}]}],"statement":"UPDATE subscriptions\nSET subscription_type = COALESCE(:subscriptionType, subscription_type),\n    length_days       = COALESCE(:lengthDays, length_days),\n    renew_date        = COALESCE(:renewDate, renew_date),\n    status            = COALESCE(:status, status)\nWHERE external_id = :externalId\nRETURNING id, user_id, external_id, subscription_type, length_days, renew_date, status, created_at"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE subscriptions
 * SET subscription_type = COALESCE(:subscriptionType, subscription_type),
 *     length_days       = COALESCE(:lengthDays, length_days),
 *     renew_date        = COALESCE(:renewDate, renew_date),
 *     status            = COALESCE(:status, status)
 * WHERE external_id = :externalId
 * RETURNING id, user_id, external_id, subscription_type, length_days, renew_date, status, created_at
 * ```
 */
export const update = new PreparedQuery<IUpdateParams,IUpdateResult>(updateIR);


