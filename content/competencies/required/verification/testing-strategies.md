---
title: "Testing strategies"
weight: 1
description: "Identify a component of your project that you were responsible for testing."
---

<!-- ============================================================
     Answer each question below in your own words, on the blank lines
     under the question. Markdown works: **bold**, lists, `code`,
     [links](https://...), and images: ![alt text](/images/name.png)
     (put image files in assets/images/).
     ============================================================ -->

## According to code coverage tools, what aspects of this component are covered with tests? {#q1 .sqrl-question}

My 35 unit tests cover 47% of the script (`sqrl_db.py`) and the e2e steps on GitHub Actions workflow runs brings the coverage up to 81%. 



## What kinds of tests are they? {#q2 .sqrl-question}

The tests are unit/integration tests and an e2e smoke test in CI. The 35 python tests are the unit tests which build a fresh, in-memory SQLite database before checking what is allowed and what has to be rejected. The e2e smoke tests are the GitHub Actions which build a full development database, simulates live stats, and then runs the integrity check.  


## For code that is not covered by tests, why did you not cover them? {#q3 .sqrl-question}

My testing focused on the schema constraints, server-selection rules, and development simulator. This left some error handling branches without dedicated tests. Two of these were the minimum SQLite version check (not needed because of the plans to phase out SQLite anyways), and the transaction rollback mechanism (ended up deciding against a paid interface so this test remained unnecessary). The version check stops if the SQLite version was too old: 
`MIN_SQLITE = (3, 37, 0)  # STRICT tables
def require_sqlite() -> None:
    if sqlite3.sqlite_version_info < MIN_SQLITE:
        want = ".".join(map(str, MIN_SQLITE))
        raise SystemExit(
            f"SQLite {want}+ required "
            f"(this Python links {sqlite3.sqlite_version})."
        )
`
SQLite 3.37 or later is required because of the use of `STRICT` tables. Running a supported version does not run the rejection branch which I could test by temporarily replacing my SQLite version with an older one, but it seemed unnecessary and arduous for the return.

The statistics simulator simulator code is another example: 
`@contextlib.contextmanager
def transaction(conn: sqlite3.Connection):
    conn.execute("BEGIN IMMEDIATE")
    try:
        yield
    except BaseException:
        conn.execute("ROLLBACK")
        raise
    else:
        conn.execute("COMMIT")`
If one of the operations inside the transactions fails, this would roll back the changes and pass the exception back to the caller. Otherwise, the changes are committed. The test exercises the successful updates, but does not cause a failure partway through the transaction. This was mainly because, as mentioned prior, we were unsure if a pay wall was even going to be introduced and focusing the tests on data seemed more useful. 
