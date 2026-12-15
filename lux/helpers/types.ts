export type AnyObject          = Record<string, unknown>;
export type BottomObject       = Record<string, never>;
export type Nullish<T = never> = T | null | undefined;

export type PartialIn<
	T extends object,
	K extends keyof T,
> = Partial<Pick<T, K>> & Omit<T, K>;

export type PartialExcept<
	T extends object,
	K extends keyof T,
> = Partial<Omit<T, K>> & Pick<T, K>;

export type Undepartial<T extends object> = {
	[K in keyof T]?: T[K] | undefined;
};

export type UndepartialIn<
	T extends object,
	K extends keyof T,
> = Undepartial<Pick<T, K>> & Omit<T, K>;

export type UndepartialExcept<
	T extends object,
	K extends keyof T,
> = Undepartial<Omit<T, K>> & Pick<T, K>;

export type PartialRecord<K extends PropertyKey, V> = {
	[_ in K]?: V;
};

export type UndepartialRecord<
	K extends PropertyKey,
	V,
> = Undepartial<PartialRecord<K, V>>;

export type Values<T extends object> = T[keyof T];

export type GetWithFallback<T, K, F> = [K] extends [keyof T] ? T[K] : F;

export type OptionalKeys<T extends object> = Extract<Values<{
	[K in keyof T]: {} extends Pick<T, K> ? K : never;
}>, PropertyKey>;

export type RequiredKeys<T extends object> = Exclude<
	keyof T,
	OptionalKeys<T>
>;

export type Spread<T extends object, U extends object> = Id<{
	[K in keyof T]: K extends keyof U ? U[K] : T[K];
} & U>;

export type Add<
	T extends object,
	K extends PropertyKey,
	V,
> = Spread<T, Record<K, V>>;

export type AddOptional<
	T extends object,
	K extends PropertyKey,
	V,
> = Spread<T, PartialRecord<K, V>>;

export type Replace<
	T extends object,
	K extends keyof T,
	V,
> = Add<Omit<T, K>, K, V>;

export type ReplaceWithOptional<
	T extends object,
	K extends keyof T,
	V,
> = AddOptional<Omit<T, K>, K, V>;

export type ReplaceKey<
	T extends object,
	K extends keyof T,
	L extends PropertyKey,
> = Add<Omit<T, K>, L, T[K]>;

export type ReplaceKeys<
	T extends object,
	U extends Record<string, keyof T>,
> = Spread<Omit<T, Values<U>>, {
	[K in keyof U]: T[U[K]];
}>;

export type SomeKeysFrom<
	K extends PropertyKey,
	V = unknown,
> = PartialRecord<K, V>;

export type AllKeysFrom<
	K extends PropertyKey,
	V = unknown,
> = Record<K, V>;

export type SomeKeysOf<
	T extends object,
	V = unknown,
> = SomeKeysFrom<keyof T, V>;

export type AllKeysOf<
	T extends object,
	V = unknown,
>  = AllKeysFrom<keyof T, V>;

export type ExtractWhereKeyIs<
	K extends PropertyKey,
	V,
	T extends object,
> = Extract<T, Record<K, V>>;

export type ExcludeWhereKeyIs<
	K extends PropertyKey,
	V,
	T extends object,
> = Exclude<T, Record<K, V>>;

export type UnionDiscriminatedBy<
	K extends PropertyKey,
	R extends Record<string, object>,
> = {
	[L in keyof R]: Spread<Record<K, L>, R[L]>;
};

export type FunctionOf<T extends unknown[], U> = (...inputs: T) => U;
export type AnyFunction = FunctionOf<never[], unknown>;

export type Head<T extends unknown[]> = (
	T extends [infer U, ...unknown[]] ?
	U :
	never
);

export type Tail<T extends unknown[]> = (
	T extends [unknown, ...infer U] ?
	U :
	never
);

type CreateArrayOfLength<N, A extends unknown[] = []> = (
	A["length"] extends N ?
	A :
	CreateArrayOfLength<N, [void, ...A]>
);

type LengthOf<T extends unknown[]> = T["length"];

type MinusOne<N> = LengthOf<Tail<CreateArrayOfLength<N>>>;

export type ReplaceIndex<N, T, A extends unknown[]> = (
	N extends 0 ?
	[T, ...Tail<A>] :
	[Head<A>, ...ReplaceIndex<MinusOne<N>, T, Tail<A>>]
);

export type ReplaceParameter<
	N,
	T,
	F extends FunctionOf<never[], unknown>,
> = FunctionOf<
	ReplaceIndex<N, T, Parameters<F>>,
	ReturnType<F>
>;

export type Id<T> = {} & {
	[K in keyof T]: T[K];
};

export type Ignore<T, U> = (T & U) | U;

export type AssertExtends<T, U extends T> = U;


export function assertExtends<T, U extends T>(): T | U | unknown {
	return undefined;
}


export function unreachable<T extends never>(it: T): T {
	return it;
}
