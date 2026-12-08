Only these line types are read. Any other line is ignored.

### Group heading

```text
{{group}}
```

Lists the group name and everyone who shares its expenses. Put it **before** its expenses.

### Group expense

```text
{{groupExpense}}
```

- Everyone in the heading shares the amount equally, **including the payer**.
- The name in parentheses **paid** the full amount.
- Names after the last dash (optional) have **already paid** their share. Everyone else in the heading still owes the payer one share.
- Every name must be in the group heading.

### Standalone expense

```text
{{standalone}}
```

An expense outside a group. It is **not split**: the name in parentheses paid, and the name after the dash **owes** them the full amount.

Only one person can owe per line. For several people, use _group expense_.

### Mark as paid

```text
{{standalonePaid}}
```

Put `paid` after the name once it's settled. These all work: `paid`, `(paid)`, `[paid]`, `has paid`, `already paid`. A negation such as `not paid`, `hasn't paid`, `never paid` or `unpaid` means it is still owed.

### Good to know

- Names ignore upper and lower case and extra spaces, so `rey` and `Rey` are the same person.
- After a name, only `paid` and its negations are understood. Any other note (like `Leo (cash)`) is read as part of the name.
