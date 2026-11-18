# TypeScript plugin

## Why

Token functions take string keys, such as `palette('gray.450')`. The autocompletion menu lists the
keys but not their values, so developers must pick a key before they can see what it returns.
TypeScript cannot attach a value or docs to a string literal option. Only a language service plugin
can add them, through `labelDetails` on each completion entry.

## Why not now

TypeScript 7 does not load language service plugins, and its API plans do not include them
([#64709](https://github.com/microsoft/TypeScript/issues/64709)). Wait until TypeScript 7 supports
plugins, or something that can change completion results, before you start.

## TypeScript 6

A plugin for TypeScript 6 is possible: a separate `@cartoform/ts-plugin` package with
`typescript@^6` as a peer dependency. It is not ideal, because it does nothing for consumers on
TypeScript 7.
