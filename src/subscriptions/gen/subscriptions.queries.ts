/** Types generated for queries found in "src/subscriptions/queries/subscriptions.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

export type DateOrString = Date | string;

/** 'FindById' parameters type */
export interface IFindByIdParams {
  id?: number | null | void;
}

/** 'FindById' return type */
export interface IFindByIdResult {
  cancelled_at: Date | null;
  created_at: Date;
  end_date: Date;
  external_id: string;
  id: number;
  length_days: number;
  start_date: Date;
  status: string;
  subscription_type: string;
  user_id: number;
}

/** 'FindById' query type */
export interface IFindByIdQuery {
  params: IFindByIdParams;
  result: IFindByIdResult;
}

const findByIdIR: any = {"usedParamSet":{"id":true},"params":[{"name":"id","required":false,"transform":{"type":"scalar"},"locs":[{"a":150,"b":152}]}],"statement":"SELECT id, user_id, external_id, subscription_type, length_days, start_date, end_date, cancelled_at, status, created_at\nFROM subscriptions\nWHERE id = :id"};

/**
 * Query generated from SQL:
 * ```
 * SELECT id, user_id, external_id, subscription_type, length_days, start_date, end_date, cancelled_at, status, created_at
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
  cancelled_at: Date | null;
  created_at: Date;
  end_date: Date;
  external_id: string;
  id: number;
  length_days: number;
  start_date: Date;
  status: string;
  subscription_type: string;
  user_id: number;
}

/** 'FindByExternalId' query type */
export interface IFindByExternalIdQuery {
  params: IFindByExternalIdParams;
  result: IFindByExternalIdResult;
}

const findByExternalIdIR: any = {"usedParamSet":{"externalId":true},"params":[{"name":"externalId","required":false,"transform":{"type":"scalar"},"locs":[{"a":159,"b":169}]}],"statement":"SELECT id, user_id, external_id, subscription_type, length_days, start_date, end_date, cancelled_at, status, created_at\nFROM subscriptions\nWHERE external_id = :externalId"};

/**
 * Query generated from SQL:
 * ```
 * SELECT id, user_id, external_id, subscription_type, length_days, start_date, end_date, cancelled_at, status, created_at
 * FROM subscriptions
 * WHERE external_id = :externalId
 * ```
 */
export const findByExternalId = new PreparedQuery<IFindByExternalIdParams,IFindByExternalIdResult>(findByExternalIdIR);


/** 'Save' parameters type */
export interface ISaveParams {
  endDate?: DateOrString | null | void;
  externalId?: string | null | void;
  lengthDays?: number | null | void;
  startDate?: DateOrString | null | void;
  status?: string | null | void;
  subscriptionType?: string | null | void;
  userId?: number | null | void;
}

/** 'Save' return type */
export interface ISaveResult {
  cancelled_at: Date | null;
  created_at: Date;
  end_date: Date;
  external_id: string;
  id: number;
  length_days: number;
  start_date: Date;
  status: string;
  subscription_type: string;
  user_id: number;
}

/** 'Save' query type */
export interface ISaveQuery {
  params: ISaveParams;
  result: ISaveResult;
}

const saveIR: any = {"usedParamSet":{"userId":true,"externalId":true,"subscriptionType":true,"lengthDays":true,"startDate":true,"endDate":true,"status":true},"params":[{"name":"userId","required":false,"transform":{"type":"scalar"},"locs":[{"a":119,"b":125}]},{"name":"externalId","required":false,"transform":{"type":"scalar"},"locs":[{"a":128,"b":138}]},{"name":"subscriptionType","required":false,"transform":{"type":"scalar"},"locs":[{"a":141,"b":157}]},{"name":"lengthDays","required":false,"transform":{"type":"scalar"},"locs":[{"a":160,"b":170}]},{"name":"startDate","required":false,"transform":{"type":"scalar"},"locs":[{"a":173,"b":182}]},{"name":"endDate","required":false,"transform":{"type":"scalar"},"locs":[{"a":185,"b":192}]},{"name":"status","required":false,"transform":{"type":"scalar"},"locs":[{"a":195,"b":201}]}],"statement":"INSERT INTO subscriptions (user_id, external_id, subscription_type, length_days, start_date, end_date, status)\nVALUES (:userId, :externalId, :subscriptionType, :lengthDays, :startDate, :endDate, :status)\nRETURNING id, user_id, external_id, subscription_type, length_days, start_date, end_date, cancelled_at, status, created_at"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO subscriptions (user_id, external_id, subscription_type, length_days, start_date, end_date, status)
 * VALUES (:userId, :externalId, :subscriptionType, :lengthDays, :startDate, :endDate, :status)
 * RETURNING id, user_id, external_id, subscription_type, length_days, start_date, end_date, cancelled_at, status, created_at
 * ```
 */
export const save = new PreparedQuery<ISaveParams,ISaveResult>(saveIR);


/** 'Update' parameters type */
export interface IUpdateParams {
  cancelledAt?: DateOrString | null | void;
  endDate?: DateOrString | null | void;
  externalId?: string | null | void;
  lengthDays?: number | null | void;
  startDate?: DateOrString | null | void;
  status?: string | null | void;
  subscriptionType?: string | null | void;
}

/** 'Update' return type */
export interface IUpdateResult {
  cancelled_at: Date | null;
  created_at: Date;
  end_date: Date;
  external_id: string;
  id: number;
  length_days: number;
  start_date: Date;
  status: string;
  subscription_type: string;
  user_id: number;
}

/** 'Update' query type */
export interface IUpdateQuery {
  params: IUpdateParams;
  result: IUpdateResult;
}

const updateIR: any = {"usedParamSet":{"subscriptionType":true,"lengthDays":true,"startDate":true,"endDate":true,"cancelledAt":true,"status":true,"externalId":true},"params":[{"name":"subscriptionType","required":false,"transform":{"type":"scalar"},"locs":[{"a":54,"b":70}]},{"name":"lengthDays","required":false,"transform":{"type":"scalar"},"locs":[{"a":126,"b":136}]},{"name":"startDate","required":false,"transform":{"type":"scalar"},"locs":[{"a":186,"b":195}]},{"name":"endDate","required":false,"transform":{"type":"scalar"},"locs":[{"a":244,"b":251}]},{"name":"cancelledAt","required":false,"transform":{"type":"scalar"},"locs":[{"a":298,"b":309}]},{"name":"status","required":false,"transform":{"type":"scalar"},"locs":[{"a":360,"b":366}]},{"name":"externalId","required":false,"transform":{"type":"scalar"},"locs":[{"a":397,"b":407}]}],"statement":"UPDATE subscriptions\nSET subscription_type = COALESCE(:subscriptionType, subscription_type),\n    length_days       = COALESCE(:lengthDays, length_days),\n    start_date        = COALESCE(:startDate, start_date),\n    end_date          = COALESCE(:endDate, end_date),\n    cancelled_at      = COALESCE(:cancelledAt, cancelled_at),\n    status            = COALESCE(:status, status)\nWHERE external_id = :externalId\nRETURNING id, user_id, external_id, subscription_type, length_days, start_date, end_date, cancelled_at, status, created_at"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE subscriptions
 * SET subscription_type = COALESCE(:subscriptionType, subscription_type),
 *     length_days       = COALESCE(:lengthDays, length_days),
 *     start_date        = COALESCE(:startDate, start_date),
 *     end_date          = COALESCE(:endDate, end_date),
 *     cancelled_at      = COALESCE(:cancelledAt, cancelled_at),
 *     status            = COALESCE(:status, status)
 * WHERE external_id = :externalId
 * RETURNING id, user_id, external_id, subscription_type, length_days, start_date, end_date, cancelled_at, status, created_at
 * ```
 */
export const update = new PreparedQuery<IUpdateParams,IUpdateResult>(updateIR);


