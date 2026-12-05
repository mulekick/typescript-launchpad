[**my-awesome-typescript-project**](../README.md)

***

[my-awesome-typescript-project](../README.md) / src/basic-types

# src/basic-types

Basic types.

## Table of contents

* [Remarks](#remarks)
* [1. Object shapes](#1-object-shapes)
* [2. Object implementations](#2-object-implementations)
* [3. Literal types](#3-literal-types)

## Remarks

* Linting error ignored on purpose, irrelevant here.

## 1. Object shapes

### objectShape

Defined in: [src/basic-types.ts:22](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L22)

Simple interface

#### Remarks

* Defines object shape: properties names, types, order, [optionality](https://www.typescriptlang.org/docs/handbook/2/objects.html#optional-properties).
* Interfaces can be [modified after creation](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#interfaces) but this should **_never_** be done.

#### Extended by

* [`extendedShape`](#extendedshape)

#### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="property-one"></a> `one` | `string` | [src/basic-types.ts:23](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L23) |
| <a id="property-two"></a> `two?` | `number` | [src/basic-types.ts:24](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L24) |
| <a id="property-three"></a> `three` | (`s`) => `number` | [src/basic-types.ts:25](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L25) |
| <a id="property-four"></a> `four` | (`s`) => `string` | [src/basic-types.ts:26](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L26) |

***

### extendedShape

Defined in: [src/basic-types.ts:38](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L38)

Extended interface

#### Remarks

* Shows how the `extend` clause is used declaratively in typescript.
* Properties accept a `readonly` modifier.
* A single interface can extend multiple interfaces (separated with commas).

#### Extends

* [`objectShape`](#objectshape)

#### Properties

| Property | Modifier | Type | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="property-one-1"></a> `one` | `public` | `string` | [`objectShape`](#objectshape).[`one`](#property-one) | [src/basic-types.ts:23](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L23) |
| <a id="property-two-1"></a> `two?` | `public` | `number` | [`objectShape`](#objectshape).[`two`](#property-two) | [src/basic-types.ts:24](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L24) |
| <a id="property-three-1"></a> `three` | `public` | (`s`) => `number` | [`objectShape`](#objectshape).[`three`](#property-three) | [src/basic-types.ts:25](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L25) |
| <a id="property-four-1"></a> `four` | `public` | (`s`) => `string` | [`objectShape`](#objectshape).[`four`](#property-four) | [src/basic-types.ts:26](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L26) |
| <a id="property-five"></a> `five` | `readonly` | `symbol` | - | [src/basic-types.ts:39](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L39) |

***

### extendedType

```ts
type extendedType = extendedType;
```

Defined in: [src/basic-types.ts:50](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L50)

Extended type

#### Remarks

* Equivalent of extending an interface, actually intersection type of both constituents.
* Reminder: a **_subtype_** always have more or more specific properties than its **_supertype_**.

***

### derivedShape

Defined in: [src/basic-types.ts:61](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L61)

Create interface from implementation

#### Remarks

* This pattern can be used to [extend built-in objects](https://cancerberosgx.github.io/javascript-documentation-examples/examples/typedoc-tutorial-basic/docs/docco/src/index.html?text=Methods%20and%20Functions#methods-and-functions) and override their methods.

#### Extends

* [`objectClass`](#objectclass)

#### Properties

| Property | Modifier | Type | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="property-five-1"></a> `five` | `readonly` | `symbol` | - | [src/basic-types.ts:62](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L62) |
| <a id="property-one-2"></a> `one` | `public` | `string` | [`objectClass`](#objectclass).[`one`](#property-one-3) | [src/basic-types.ts:105](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L105) |
| <a id="property-two-2"></a> `two` | `public` | `number` | [`objectClass`](#objectclass).[`two`](#property-two-3) | [src/basic-types.ts:106](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L106) |
| <a id="property-three-2"></a> `three` | `public` | (`s`) => `number` | [`objectClass`](#objectclass).[`three`](#property-three-3) | [src/basic-types.ts:107](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L107) |

#### Methods

##### four()

```ts
four(s): string;
```

Defined in: [src/basic-types.ts:114](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L114)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `s` | `string` |

###### Returns

`string`

###### Inherited from

[`objectClass`](#objectclass).[`four`](#four-1)

## 2. Object implementations

### objectLiteral

```ts
const objectLiteral: objectShape;
```

Defined in: [src/basic-types.ts:71](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L71)

Simple object literal

#### Remarks

* The object keys and values conform to the interface.

***

### derivedLiteral

```ts
const derivedLiteral: derivedShape;
```

Defined in: [src/basic-types.ts:84](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L84)

Derived object literal

#### Remarks

* Same as `export const derivedLiteral: objectShape & extendedShape`.

***

### objectClass

Defined in: [src/basic-types.ts:104](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L104)

Simple class

#### Remarks

* The class implements the interface.
* Important: interface properties define [public contracts only](https://stackoverflow.com/questions/37791947/how-to-define-a-private-property-when-implementing-an-interface-in-typescript).
* An alternative is to use the interface to declare getters and setters of private properties.
* Reminder: `public`, `private`, `protected` and `readonly` modifiers are typescript only and [not supported by native ECMA](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements).
* When in doubt, refer to the [list of ECMA reserved words for javascript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#reserved_words).
* Personal note : the [following interpretation](https://www.typescriptlang.org/docs/handbook/2/classes.html#this-at-runtime-in-classes) involuntarily makes a case for using functional programming over classes.

#### Extended by

* [`derivedShape`](#derivedshape)
* [`derivedClass`](#derivedclass)

#### Implements

* [`objectShape`](#objectshape)

#### Constructors

##### Constructor

```ts
new objectClass(): objectClass;
```

Defined in: [src/basic-types.ts:108](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L108)

###### Returns

[`objectClass`](#objectclass)

#### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="property-one-3"></a> `one` | `string` | [src/basic-types.ts:105](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L105) |
| <a id="property-two-3"></a> `two` | `number` | [src/basic-types.ts:106](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L106) |
| <a id="property-three-3"></a> `three` | (`s`) => `number` | [src/basic-types.ts:107](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L107) |

#### Methods

##### four()

```ts
four(s): string;
```

Defined in: [src/basic-types.ts:114](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L114)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `s` | `string` |

###### Returns

`string`

###### Implementation of

[`objectShape`](#objectshape).[`four`](#property-four)

***

### derivedClass

Defined in: [src/basic-types.ts:128](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L128)

Derived class

#### Remarks

* Illustrates ECMA `extends` vs typescript `implements`.
* Overridden methods have to be identified and cannot violate the superclass types.
* `super.someMethod()` can be used in overriden methods to access superclass method.

#### Extends

* [`objectClass`](#objectclass)

#### Implements

* [`extendedShape`](#extendedshape)

#### Constructors

##### Constructor

```ts
new derivedClass(): derivedClass;
```

Defined in: [src/basic-types.ts:130](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L130)

###### Returns

[`derivedClass`](#derivedclass)

###### Overrides

[`objectClass`](#objectclass).[`constructor`](#constructor)

#### Properties

| Property | Type | Inherited from | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="property-one-4"></a> `one` | `string` | [`extendedShape`](#extendedshape).[`one`](#property-one-1) [`objectClass`](#objectclass).[`one`](#property-one-3) | [src/basic-types.ts:105](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L105) |
| <a id="property-two-4"></a> `two` | `number` | [`extendedShape`](#extendedshape).[`two`](#property-two-1) [`objectClass`](#objectclass).[`two`](#property-two-3) | [src/basic-types.ts:106](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L106) |
| <a id="property-three-4"></a> `three` | (`s`) => `number` | [`extendedShape`](#extendedshape).[`three`](#property-three-1) [`objectClass`](#objectclass).[`three`](#property-three-3) | [src/basic-types.ts:107](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L107) |
| <a id="property-five-2"></a> `five` | `symbol` | - | [src/basic-types.ts:129](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L129) |

#### Methods

##### four()

```ts
four(s): string;
```

Defined in: [src/basic-types.ts:135](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L135)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `s` | `string` |

###### Returns

`string`

###### Implementation of

[`extendedShape`](#extendedshape).[`four`](#property-four-1)

###### Overrides

[`objectClass`](#objectclass).[`four`](#four-1)

## 3. Literal types

### literal

```ts
const literal: {
  a: 0;
  b: "union";
};
```

Defined in: [src/basic-types.ts:152](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L152)

Create literal type from implementation

#### Type Declaration

| Name | Type | Default value | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="property-a"></a> `a` | `0` | `0` | [src/basic-types.ts:152](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L152) |
| <a id="property-b"></a> `b` | `"union"` | - | [src/basic-types.ts:152](https://github.com/mulekick/typescript-launchpad/blob/9e3480c8f27296f2494c2d1164f346acfa40ae15/src/basic-types.ts#L152) |

#### Remarks

* Converting an object to a [literal type](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-inference) using `as const` makes all its properties read-only.
