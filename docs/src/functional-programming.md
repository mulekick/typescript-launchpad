[**my-awesome-typescript-project**](../README.md)

***

[my-awesome-typescript-project](../README.md) / src/functional-programming

# src/functional-programming

Functional programming.

## Table of contents

* [1. Function type expressions for higher order functions](#1-function-type-expressions-for-higher-order-functions)
* [2. Typed higher order functions implementations](#2-typed-higher-order-functions-implementations)
* [3. Typed higher order functions usage](#3-typed-higher-order-functions-usage)

## 1. Function type expressions for higher order functions

### TypedFunction

```ts
type TypedFunction<R, T> = (...args) => T;
```

Defined in: [src/functional-programming.ts:20](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/functional-programming.ts#L20)

Generic function type

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-r"></a> `R` *extends* `unknown`\[] |
| <a id="type-parameter-t"></a> `T` |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| ...`args` | `R` |

#### Returns

`T`

***

### PromisifyFunction

```ts
type PromisifyFunction<T> = T extends TypedFunction<infer Z, infer X> ? (fn) => (...args) => Promise<Awaited<X>> : never;
```

Defined in: [src/functional-programming.ts:26](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/functional-programming.ts#L26)

Generic higher-order function type

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> `T` |

***

### TimeExecution

```ts
type TimeExecution<T> = T extends TypedFunction<infer Z, infer X> ? (fn) => (...args) => {
  duration: number;
  result: X;
} : never;
```

Defined in: [src/functional-programming.ts:32](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/functional-programming.ts#L32)

Another example

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-2"></a> `T` |

## 2. Typed higher order functions implementations

### promisifySyncFn

```ts
const promisifySyncFn: PromisifyFunction<(...args) => string>;
```

Defined in: [src/functional-programming.ts:41](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/functional-programming.ts#L41)

Promisify sync function

#### Remarks

* This pattern allows for static typing of [hook-like functions](https://en.wikipedia.org/wiki/Hooking).
* The try / catch clause, promise resolution and rejection as well as parameter function call can be moved in any desired callback.

***

### promisifyAsyncFn

```ts
const promisifyAsyncFn: PromisifyFunction<(...args) => Promise<number>>;
```

Defined in: [src/functional-programming.ts:56](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/functional-programming.ts#L56)

Promisify async function

#### Remarks

* Same as the above using an async function type + async / await.

***

### timeExecutionHook

```ts
const timeExecutionHook: TimeExecution<(...args) => number>;
```

Defined in: [src/functional-programming.ts:73](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/functional-programming.ts#L73)

Time function execution

#### Remarks

* Hook-like higher order function that accepts a function as a parameter
* It returns the return type of the function along with the execution duration

## 3. Typed higher order functions usage

### promisedString

```ts
const promisedString: ReturnType<typeof promisifySyncFn>;
```

Defined in: [src/functional-programming.ts:86](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/functional-programming.ts#L86)

Usage: pass a sync function to a hook

#### Remarks

* Use code narrowing in the param function to match wrapper declared type

***

### promisedPromise

```ts
const promisedPromise: ReturnType<typeof promisifyAsyncFn>;
```

Defined in: [src/functional-programming.ts:98](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/functional-programming.ts#L98)

Usage: pass an async function to a hook

#### Remarks

* Use code narrowing in the param function to match wrapper declared type

***

### timedCountAllChars

```ts
const timedCountAllChars: ReturnType<typeof timeExecutionHook>;
```

Defined in: [src/functional-programming.ts:112](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/functional-programming.ts#L112)

Usage: pass an async function to a hook

#### Remarks

* Use code narrowing in the param function to match wrapper declared type
