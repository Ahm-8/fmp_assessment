# Prime Multiplication Table

A Node.js command line app that takes a number N and prints a multiplication table of the first N prime numbers.

```
$ node src/cli.js 5
|    |  2 |  3 |  5 |  7 |  11 |
|  2 |  4 |  6 | 10 | 14 |  22 |
|  3 |  6 |  9 | 15 | 21 |  33 |
|  5 | 10 | 15 | 25 | 35 |  55 |
|  7 | 14 | 21 | 35 | 49 |  77 |
| 11 | 22 | 33 | 55 | 77 | 121 |
```

## How to run it

You need Node.js 22 or later. There are no dependencies, so there is nothing to install.

```bash
node src/cli.js 10                  # table of the first 10 primes
node src/cli.js 10 trial-division   # use the other prime algorithm
npm start -- 10                     # the same, through npm
```

N must be a whole number from 1 to 1000. Anything else prints an error and exits with code 1:

```
$ node src/cli.js abc
Error: "abc" is not a whole number. Please enter a whole number from 1 to 1000.
```

### Running the tests

```bash
npm test                # run all tests
npm run test:coverage   # run all tests with a coverage report
```

The tests use Node's built-in test runner.

## How it works

Each file has one job:

| File | Job |
| --- | --- |
| `src/cli.js` | Reads N from the command line and prints the table |
| `src/parseN.js` | Checks that N is a whole number from 1 to 1000 |
| `src/primeTable.js` | Joins the steps together: primes, then table, then text |
| `src/primes/sieveOfEratosthenes.js` | Generates primes (the default algorithm) |
| `src/primes/trialDivision.js` | A second, simpler prime algorithm |
| `src/primes/index.js` | Looks up a prime algorithm by name |
| `src/table/buildMultiplicationTable.js` | Builds the table as rows of numbers |
| `src/table/formatTable.js` | Turns those rows into aligned text |

**Generating primes.** The Sieve of Eratosthenes lists the numbers from 2 up to a limit and crosses out the multiples of each prime it finds; whatever is left is prime. Because we want a number of primes rather than primes up to a limit, it starts with a limit of 16 and doubles it until it has found enough.

**Adding another algorithm.** Write a function that takes a count and returns that many primes, and add it to `PRIME_ALGORITHMS` in `src/primes/index.js`. It can then be chosen by name on the command line, and the shared tests in `test/primeAlgorithms.test.js` run against it automatically.

## What I'm pleased with

- **Small pieces with one job each.** Finding primes, building the table, formatting it and handling input are separate, so each can be read, tested and changed on its own. A web page could reuse `createPrimeTable` without any changes.
- **Pluggable algorithms.** Adding an algorithm is one new file and one line in the registry, and every algorithm runs through the same tests, which also check the two algorithms against each other.
- **Speed.** The sieve finds the first million primes in about a quarter of a second, and a test checks it stays under two seconds.
- **Readable output.** Each column is as wide as its widest number, so the table lines up for any N.
- **Clear errors.** Input like `abc`, `2.5`, `-1` or `1e3` gets a helpful message instead of a wrong answer.
- **Keeping it simple.** No dependencies, and no features the brief didn't ask for. Every line of code is covered by the tests.

## What I would do with more time

- **More output formats**, such as CSV or HTML. Because building the table and formatting it are separate, this means adding a new formatter without changing the rest.
- **Very large N.** The table has N × N cells, so above a few thousand it gets slow and too wide to read. I would print it one row at a time instead of building it all in memory, and raise the limit.
- **A friendlier command line**: ask for N if it isn't given, and add `--help`.
- **A web page** that shows the table, reusing `createPrimeTable`.
- **Linting and continuous integration**: ESLint and Prettier, with the tests run on every push using GitHub Actions.
