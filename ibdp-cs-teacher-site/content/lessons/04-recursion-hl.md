---
title: "Recursion"
topic: "Algorithms and computational thinking"
syllabusRef: "ALG-HL-1"
level: "HL"
order: 4
summary: "Understand recursive solutions, base cases and recursive cases."
textbookLinks: "Add matching textbook chapter/page references here."
---

## Learning objectives

- Define recursion.
- Identify base cases and recursive cases.
- Trace recursive calls using a call stack diagram.

## Key knowledge

A recursive algorithm solves a problem by calling itself on a smaller version of the same problem.

Every recursive algorithm needs a base case. Without a base case, recursion may continue until a stack overflow occurs.

## Example

Factorial can be defined recursively:

factorial(1) = 1

factorial(n) = n × factorial(n - 1)

## Student task

Trace factorial(4) and show each call and return value.

## Exit ticket

What happens if a recursive algorithm has no reachable base case?
