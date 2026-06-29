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

const findByKeyIR: any = {"usedParamSet":{"userId":true,"idempotencyKey":true},"params":[{"name":"userId","required":false,"transform":{"type":"scalar"},"locs":[{"a":137,"b":143}]},{"name":"idempotencyKey","required":false,"transform":{"type":"scalar"},"locs":[{"a":167,"b":181}]}],"statement":"SELECT id, user_id, subscription_id, idempotency_key, amount_cents, currency, provider, status, created_at\nFROM payments\nWHERE user_id = :userId AND idempotency_key = :idempotencyKey"};

/**
 * Query generated from SQL:
 * ```
 * SELECT id, user_id, subscription_id, idempotency_key, amount_cents, currency, provider, status, created_at
 * FROM payments
 * WHERE user_id = :userId AND idempotency_key = :idempotencyKey
 * ```
 */
export const findByKey = new PreparedQuery<IFindByKeyParams,IFindByKeyResult>(findByKeyIR);


/** 'Save' parameters type */
export interface ISaveParams {
  amountCents?: number | null | void;
  currency?: string | null | void;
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

const saveIR: any = {"usedParamSet":{"userId":true,"subscriptionId":true,"idempotencyKey":true,"amountCents":true,"currency":true,"provider":true,"status":true},"params":[{"name":"userId","required":false,"transform":{"type":"scalar"},"locs":[{"a":115,"b":121}]},{"name":"subscriptionId","required":false,"transform":{"type":"scalar"},"locs":[{"a":124,"b":138}]},{"name":"idempotencyKey","required":false,"transform":{"type":"scalar"},"locs":[{"a":141,"b":155}]},{"name":"amountCents","required":false,"transform":{"type":"scalar"},"locs":[{"a":158,"b":169}]},{"name":"currency","required":false,"transform":{"type":"scalar"},"locs":[{"a":172,"b":180}]},{"name":"provider","required":false,"transform":{"type":"scalar"},"locs":[{"a":183,"b":191}]},{"name":"status","required":false,"transform":{"type":"scalar"},"locs":[{"a":194,"b":200}]}],"statement":"INSERT INTO payments (user_id, subscription_id, idempotency_key, amount_cents, currency, provider, status)\nVALUES (:userId, :subscriptionId, :idempotencyKey, :amountCents, :currency, :provider, :status)\nRETURNING id, user_id, subscription_id, idempotency_key, amount_cents, currency, provider, status, created_at"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO payments (user_id, subscription_id, idempotency_key, amount_cents, currency, provider, status)
 * VALUES (:userId, :subscriptionId, :idempotencyKey, :amountCents, :currency, :provider, :status)
 * RETURNING id, user_id, subscription_id, idempotency_key, amount_cents, currency, provider, status, created_at
 * ```
 */
export const save = new PreparedQuery<ISaveParams,ISaveResult>(saveIR);


