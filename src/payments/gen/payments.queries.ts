/** Types generated for queries found in "src/payments/queries/payments.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

/** 'FindByKey' parameters type */
export interface IFindByKeyParams {
  idempotencyKey?: string | null | void;
  userId?: number | null | void;
}

/** 'FindByKey' return type */
export interface IFindByKeyResult {
  amount_cents: number;
  created_at: Date;
  currency: string;
  external_id: string;
  id: number;
  idempotency_key: string;
  provider: string;
  status: string;
  subscription_id: number | null;
  user_id: number;
}

/** 'FindByKey' query type */
export interface IFindByKeyQuery {
  params: IFindByKeyParams;
  result: IFindByKeyResult;
}

const findByKeyIR: any = {"usedParamSet":{"userId":true,"idempotencyKey":true},"params":[{"name":"userId","required":false,"transform":{"type":"scalar"},"locs":[{"a":150,"b":156}]},{"name":"idempotencyKey","required":false,"transform":{"type":"scalar"},"locs":[{"a":180,"b":194}]}],"statement":"SELECT id, user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status, created_at\nFROM payments\nWHERE user_id = :userId AND idempotency_key = :idempotencyKey"};

/**
 * Query generated from SQL:
 * ```
 * SELECT id, user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status, created_at
 * FROM payments
 * WHERE user_id = :userId AND idempotency_key = :idempotencyKey
 * ```
 */
export const findByKey = new PreparedQuery<IFindByKeyParams,IFindByKeyResult>(findByKeyIR);


/** 'FindByExternalId' parameters type */
export interface IFindByExternalIdParams {
  externalId?: string | null | void;
}

/** 'FindByExternalId' return type */
export interface IFindByExternalIdResult {
  amount_cents: number;
  created_at: Date;
  currency: string;
  external_id: string;
  id: number;
  idempotency_key: string;
  provider: string;
  status: string;
  subscription_id: number | null;
  user_id: number;
}

/** 'FindByExternalId' query type */
export interface IFindByExternalIdQuery {
  params: IFindByExternalIdParams;
  result: IFindByExternalIdResult;
}

const findByExternalIdIR: any = {"usedParamSet":{"externalId":true},"params":[{"name":"externalId","required":false,"transform":{"type":"scalar"},"locs":[{"a":154,"b":164}]}],"statement":"SELECT id, user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status, created_at\nFROM payments\nWHERE external_id = :externalId"};

/**
 * Query generated from SQL:
 * ```
 * SELECT id, user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status, created_at
 * FROM payments
 * WHERE external_id = :externalId
 * ```
 */
export const findByExternalId = new PreparedQuery<IFindByExternalIdParams,IFindByExternalIdResult>(findByExternalIdIR);


/** 'Save' parameters type */
export interface ISaveParams {
  amountCents?: number | null | void;
  currency?: string | null | void;
  externalId?: string | null | void;
  idempotencyKey?: string | null | void;
  provider?: string | null | void;
  status?: string | null | void;
  subscriptionId?: number | null | void;
  userId?: number | null | void;
}

/** 'Save' return type */
export interface ISaveResult {
  amount_cents: number;
  created_at: Date;
  currency: string;
  external_id: string;
  id: number;
  idempotency_key: string;
  provider: string;
  status: string;
  subscription_id: number | null;
  user_id: number;
}

/** 'Save' query type */
export interface ISaveQuery {
  params: ISaveParams;
  result: ISaveResult;
}

const saveIR: any = {"usedParamSet":{"userId":true,"subscriptionId":true,"idempotencyKey":true,"externalId":true,"amountCents":true,"currency":true,"provider":true,"status":true},"params":[{"name":"userId","required":false,"transform":{"type":"scalar"},"locs":[{"a":128,"b":134}]},{"name":"subscriptionId","required":false,"transform":{"type":"scalar"},"locs":[{"a":137,"b":151}]},{"name":"idempotencyKey","required":false,"transform":{"type":"scalar"},"locs":[{"a":154,"b":168}]},{"name":"externalId","required":false,"transform":{"type":"scalar"},"locs":[{"a":171,"b":181}]},{"name":"amountCents","required":false,"transform":{"type":"scalar"},"locs":[{"a":184,"b":195}]},{"name":"currency","required":false,"transform":{"type":"scalar"},"locs":[{"a":198,"b":206}]},{"name":"provider","required":false,"transform":{"type":"scalar"},"locs":[{"a":209,"b":217}]},{"name":"status","required":false,"transform":{"type":"scalar"},"locs":[{"a":220,"b":226}]}],"statement":"INSERT INTO payments (user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status)\nVALUES (:userId, :subscriptionId, :idempotencyKey, :externalId, :amountCents, :currency, :provider, :status)\nRETURNING id, user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status, created_at"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO payments (user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status)
 * VALUES (:userId, :subscriptionId, :idempotencyKey, :externalId, :amountCents, :currency, :provider, :status)
 * RETURNING id, user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status, created_at
 * ```
 */
export const save = new PreparedQuery<ISaveParams,ISaveResult>(saveIR);


/** 'Update' parameters type */
export interface IUpdateParams {
  externalId?: string | null | void;
  status?: string | null | void;
}

/** 'Update' return type */
export interface IUpdateResult {
  amount_cents: number;
  created_at: Date;
  currency: string;
  external_id: string;
  id: number;
  idempotency_key: string;
  provider: string;
  status: string;
  subscription_id: number | null;
  user_id: number;
}

/** 'Update' query type */
export interface IUpdateQuery {
  params: IUpdateParams;
  result: IUpdateResult;
}

const updateIR: any = {"usedParamSet":{"status":true,"externalId":true},"params":[{"name":"status","required":false,"transform":{"type":"scalar"},"locs":[{"a":38,"b":44}]},{"name":"externalId","required":false,"transform":{"type":"scalar"},"locs":[{"a":75,"b":85}]}],"statement":"UPDATE payments\nSET status = COALESCE(:status, status)\nWHERE external_id = :externalId\nRETURNING id, user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status, created_at"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE payments
 * SET status = COALESCE(:status, status)
 * WHERE external_id = :externalId
 * RETURNING id, user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status, created_at
 * ```
 */
export const update = new PreparedQuery<IUpdateParams,IUpdateResult>(updateIR);


